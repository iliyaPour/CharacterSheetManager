<template>
    <div
        v-show="visible"
        class="fixed inset-0 pointer-events-none z-50 transition-opacity duration-300"
        :class="fadingOut ? 'opacity-0' : 'opacity-100'"
        aria-hidden="true"
    >
        <div ref="stageRef" class="w-full h-full"></div>
    </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import * as THREE from 'three';

const props = defineProps({
    rollEvent: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits(['landed', 'finished']);

const stageRef = ref(null);
const visible = ref(false);
const fadingOut = ref(false);

let renderer = null;
let scene = null;
let camera = null;
let keyLight = null;
let accentLight = null;
let activeDice = [];
let rafId = null;
let fadeTimer = null;
let hideTimer = null;
let hasEmittedLanded = false;
let webglUnavailable = false;
let currentRollId = null;
let isMounted = false;

// Cache CanvasTextures so repeated rolls reuse GPU textures efficiently
const textureCache = new Map();

const disposeMeshList = (list) => {
    for (const entry of list) {
        if (!entry?.mesh) continue;
        scene?.remove(entry.mesh);
        entry.mesh.traverse((obj) => {
            if (obj.geometry) {
                obj.geometry.dispose();
            }
            if (obj.material) {
                if (Array.isArray(obj.material)) {
                    obj.material.forEach((m) => m.dispose());
                } else {
                    obj.material.dispose();
                }
            }
        });
    }
};

const clearTimers = () => {
    if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
    }
    if (fadeTimer) {
        clearTimeout(fadeTimer);
        fadeTimer = null;
    }
    if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
    }
};

const createFaceTexture = (label, variant = 'normal', isHighlight = false) => {
    const key = `${label}|${variant}|${isHighlight ? 1 : 0}`;
    if (textureCache.has(key)) {
        return textureCache.get(key);
    }

    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Deep obsidian / metallic royal-slate background gradient
    const grad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size * 0.68);
    if (variant === 'crit' && isHighlight) {
        grad.addColorStop(0, '#164e3f');
        grad.addColorStop(0.65, '#0b2220');
        grad.addColorStop(1, '#060d0c');
    } else if (variant === 'fumble' && isHighlight) {
        grad.addColorStop(0, '#4c1121');
        grad.addColorStop(0.65, '#1f0910');
        grad.addColorStop(1, '#090507');
    } else if (variant === 'dim') {
        grad.addColorStop(0, '#131824');
        grad.addColorStop(1, '#07090e');
    } else {
        grad.addColorStop(0, '#1e293b');
        grad.addColorStop(0.68, '#0f172a');
        grad.addColorStop(1, '#070a11');
    }

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle inner frame accent
    ctx.strokeStyle =
        variant === 'crit' && isHighlight
            ? 'rgba(52, 211, 153, 0.5)'
            : variant === 'fumble' && isHighlight
              ? 'rgba(244, 63, 94, 0.5)'
              : 'rgba(245, 158, 11, 0.25)';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, size - 20, size - 20);

    // Number styling
    const text = String(label);
    const fontSize = text.length >= 3 ? 60 : text.length === 2 ? 70 : 86;
    ctx.font = `800 ${fontSize}px "Cinzel", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Crisp dark shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.fillText(text, size / 2 + 2, size / 2 + 4);

    // Gold / crit / fumble text fill
    if (variant === 'crit' && isHighlight) {
        ctx.fillStyle = '#6ee7b7';
        ctx.shadowColor = 'rgba(52, 211, 153, 0.75)';
        ctx.shadowBlur = 14;
    } else if (variant === 'fumble' && isHighlight) {
        ctx.fillStyle = '#fda4af';
        ctx.shadowColor = 'rgba(244, 63, 94, 0.75)';
        ctx.shadowBlur = 14;
    } else if (variant === 'dim') {
        ctx.fillStyle = '#94a3b8';
    } else {
        ctx.fillStyle = isHighlight ? '#fde68a' : '#f59e0b';
        if (isHighlight) {
            ctx.shadowColor = 'rgba(251, 191, 36, 0.65)';
            ctx.shadowBlur = 12;
        }
    }

    ctx.fillText(text, size / 2, size / 2 + 2);
    ctx.shadowBlur = 0;

    // Underline 6 and 9 for unmistakable orientation
    if (text === '6' || text === '9') {
        ctx.fillRect(size / 2 - 22, size / 2 + 46, 44, 6);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;

    textureCache.set(key, texture);
    return texture;
};

const computeBasisFromFace = (centroid, normal, refPoint) => {
    const n = normal.clone().normalize();
    if (n.dot(centroid) < 0) n.negate();

    const up = refPoint.clone().sub(centroid);
    up.addScaledVector(n, -up.dot(n));
    if (up.lengthSq() < 1e-6) {
        up.set(0, 1, 0);
        up.addScaledVector(n, -up.dot(n));
        if (up.lengthSq() < 1e-6) {
            up.set(0, 0, -1);
            up.addScaledVector(n, -up.dot(n));
        }
    }
    up.normalize();

    const right = new THREE.Vector3().crossVectors(up, n).normalize();
    return { normal: n, up, right };
};

const getTargetQuaternion = (faceBasis) => {
    // Maps faceBasis (right, up, normal) -> world (+X, +Y, +Z) facing camera
    const mat = new THREE.Matrix4().makeBasis(faceBasis.right, faceBasis.up, faceBasis.normal);
    mat.transpose();
    return new THREE.Quaternion().setFromRotationMatrix(mat);
};

const buildD10Geometry = (radius = 1.04) => {
    const H = radius * 1.05;
    const R = radius;
    const cos36 = Math.cos(Math.PI / 5);
    const yOff = H * ((1 - cos36) / (1 + cos36));

    const topApex = new THREE.Vector3(0, H, 0);
    const botApex = new THREE.Vector3(0, -H, 0);
    const belt = [];
    for (let k = 0; k < 10; k++) {
        const a = (k * Math.PI) / 5;
        const y = k % 2 === 0 ? yOff : -yOff;
        belt.push(new THREE.Vector3(R * Math.cos(a), y, R * Math.sin(a)));
    }

    const positions = [];
    const normals = [];
    const uvs = [];
    const faceBases = [];

    const pushKite = (apex, vA, vMid, vB, faceIndex) => {
        const centroid = new THREE.Vector3()
            .add(apex)
            .add(vA)
            .add(vMid)
            .add(vB)
            .multiplyScalar(0.25);

        const e1 = new THREE.Vector3().subVectors(vB, apex);
        const e2 = new THREE.Vector3().subVectors(vA, apex);
        const rawN = new THREE.Vector3().crossVectors(e1, e2).normalize();
        const basis = computeBasisFromFace(centroid, rawN, apex);
        faceBases.push(basis);

        const kiteVerts = [apex, vA, vMid, vB];
        let maxDist = 0.001;
        for (const v of kiteVerts) {
            const d = v.distanceTo(centroid);
            if (d > maxDist) maxDist = d;
        }
        const scale = 0.42 / maxDist;

        const addTri = (a, b, c) => {
            const triN = new THREE.Vector3()
                .crossVectors(
                    new THREE.Vector3().subVectors(b, a),
                    new THREE.Vector3().subVectors(c, a)
                )
                .normalize();
            const ordered = triN.dot(basis.normal) < 0 ? [a, c, b] : [a, b, c];
            for (const v of ordered) {
                positions.push(v.x, v.y, v.z);
                normals.push(basis.normal.x, basis.normal.y, basis.normal.z);
                const rel = new THREE.Vector3().subVectors(v, centroid);
                uvs.push(0.5 + rel.dot(basis.right) * scale, 0.5 + rel.dot(basis.up) * scale);
            }
        };

        addTri(apex, vA, vMid);
        addTri(apex, vMid, vB);

        return faceIndex;
    };

    const geometry = new THREE.BufferGeometry();
    let groupIdx = 0;

    // 5 upper kites + 5 lower kites (alternating around die)
    for (let i = 0; i < 5; i++) {
        const u0 = belt[(2 * i) % 10];
        const l0 = belt[(2 * i + 1) % 10];
        const u1 = belt[(2 * i + 2) % 10];
        pushKite(topApex, u0, l0, u1, groupIdx);
        geometry.addGroup(groupIdx * 6, 6, groupIdx);
        groupIdx++;

        const l1 = belt[(2 * i + 3) % 10];
        pushKite(botApex, l1, u1, l0, groupIdx);
        geometry.addGroup(groupIdx * 6, 6, groupIdx);
        groupIdx++;
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));

    return { geometry, faceBases };
};

const buildRegularPolyhedron = (baseGeom, vertsPerFace, uvScale = 0.44) => {
    const geom = baseGeom.index ? baseGeom.toNonIndexed() : baseGeom;
    geom.computeVertexNormals();
    geom.clearGroups();

    const pos = geom.getAttribute('position');
    const faceCount = Math.floor(pos.count / vertsPerFace);
    const uvArray = new Float32Array(pos.count * 2);
    const faceBases = [];

    for (let f = 0; f < faceCount; f++) {
        const start = f * vertsPerFace;
        const verts = [];
        for (let k = 0; k < vertsPerFace; k++) {
            verts.push(new THREE.Vector3(pos.getX(start + k), pos.getY(start + k), pos.getZ(start + k)));
        }

        // Deduplicate vertices for accurate centroid (e.g. Dodecahedron pentagon fan)
        const unique = [];
        for (const v of verts) {
            if (!unique.some((u) => u.distanceToSquared(v) < 1e-6)) {
                unique.push(v);
            }
        }

        const centroid = new THREE.Vector3();
        for (const v of unique) centroid.add(v);
        centroid.divideScalar(unique.length || 1);

        const rawNormal = new THREE.Vector3().crossVectors(
            new THREE.Vector3().subVectors(verts[1], verts[0]),
            new THREE.Vector3().subVectors(verts[2], verts[0])
        );

        const basis = computeBasisFromFace(centroid, rawNormal, unique[0]);
        faceBases.push(basis);

        let maxDist = 0.001;
        for (const v of unique) {
            const d = v.distanceTo(centroid);
            if (d > maxDist) maxDist = d;
        }
        const scale = uvScale / maxDist;

        for (let k = 0; k < vertsPerFace; k++) {
            const rel = new THREE.Vector3().subVectors(verts[k], centroid);
            uvArray[(start + k) * 2] = 0.5 + rel.dot(basis.right) * scale;
            uvArray[(start + k) * 2 + 1] = 0.5 + rel.dot(basis.up) * scale;
        }

        geom.addGroup(start, vertsPerFace, f);
    }

    geom.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2));
    return { geometry: geom, faceBases };
};

const buildD6Data = () => {
    const geometry = new THREE.BoxGeometry(1.38, 1.38, 1.38);
    // BoxGeometry material groups: +X, -X, +Y, -Y, +Z, -Z
    const faceBases = [
        { normal: new THREE.Vector3(1, 0, 0), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(0, 0, -1) },
        { normal: new THREE.Vector3(-1, 0, 0), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(0, 0, 1) },
        { normal: new THREE.Vector3(0, 1, 0), up: new THREE.Vector3(0, 0, -1), right: new THREE.Vector3(1, 0, 0) },
        { normal: new THREE.Vector3(0, -1, 0), up: new THREE.Vector3(0, 0, 1), right: new THREE.Vector3(1, 0, 0) },
        { normal: new THREE.Vector3(0, 0, 1), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(1, 0, 0) },
        { normal: new THREE.Vector3(0, 0, -1), up: new THREE.Vector3(0, 1, 0), right: new THREE.Vector3(-1, 0, 0) },
    ];
    return { geometry, faceBases };
};

const buildDieMesh = ({ sides, targetLabel, labels, variant }) => {
    let geometry;
    let faceBases;

    if (sides === 4) {
        ({ geometry, faceBases } = buildRegularPolyhedron(new THREE.TetrahedronGeometry(1.25, 0), 3, 0.38));
    } else if (sides === 6) {
        ({ geometry, faceBases } = buildD6Data());
    } else if (sides === 8) {
        ({ geometry, faceBases } = buildRegularPolyhedron(new THREE.OctahedronGeometry(1.12, 0), 3, 0.39));
    } else if (sides === 10) {
        ({ geometry, faceBases } = buildD10Geometry(1.06));
    } else if (sides === 12) {
        ({ geometry, faceBases } = buildRegularPolyhedron(new THREE.DodecahedronGeometry(1.05, 0), 9, 0.43));
    } else {
        ({ geometry, faceBases } = buildRegularPolyhedron(new THREE.IcosahedronGeometry(1.1, 0), 3, 0.39));
    }

    const targetStr = String(targetLabel);
    let targetFaceIndex = labels.findIndex((l) => String(l) === targetStr);
    if (targetFaceIndex === -1) targetFaceIndex = 0;

    const materials = labels.map((label, idx) => {
        const isLandingFace = idx === targetFaceIndex;
        const tex = createFaceTexture(label, variant, isLandingFace);
        return new THREE.MeshStandardMaterial({
            map: tex,
            roughness: variant === 'dim' ? 0.65 : 0.32,
            metalness: variant === 'dim' ? 0.35 : 0.62,
            emissive:
                variant === 'crit' && isLandingFace
                    ? new THREE.Color(0x065f46)
                    : variant === 'fumble' && isLandingFace
                      ? new THREE.Color(0x881337)
                      : new THREE.Color(0x000000),
            emissiveIntensity: variant === 'crit' || variant === 'fumble' ? 0.5 : 0,
        });
    });

    const mesh = new THREE.Mesh(geometry, materials);

    // Crisp antique-gold facet edge outline
    const edges = new THREE.EdgesGeometry(geometry, 12);
    const edgeColor =
        variant === 'crit'
            ? 0x34d399
            : variant === 'fumble'
              ? 0xf43f5e
              : variant === 'dim'
                ? 0x475569
                : 0xf59e0b;
    const lineMat = new THREE.LineBasicMaterial({
        color: edgeColor,
        transparent: true,
        opacity: variant === 'dim' ? 0.55 : 0.85,
    });
    const wireframe = new THREE.LineSegments(edges, lineMat);
    wireframe.scale.setScalar(1.003);
    mesh.add(wireframe);

    const targetQuat = getTargetQuaternion(faceBases[targetFaceIndex]);

    return { mesh, targetQuat };
};

const getLabelsForDie = (sides, isTensDie = false) => {
    if (sides === 6) return ['3', '4', '2', '5', '1', '6'];
    if (sides === 10 && isTensDie) {
        return ['00', '10', '20', '30', '40', '50', '60', '70', '80', '90'];
    }
    if (sides === 10) {
        return ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
    }
    return Array.from({ length: sides }, (_, idx) => String(idx + 1));
};

const buildDiceDescriptors = (event) => {
    const sides = Number(event.sides) || 20;
    const rolls = Array.isArray(event.rolls) && event.rolls.length ? event.rolls : [1];
    const advMode = event.advantageMode || 'normal';
    const isAdvOrDis = sides === 20 && rolls.length > 1 && (advMode === 'advantage' || advMode === 'disadvantage');

    if (sides === 100) {
        const val = Math.max(1, Math.min(100, Number(rolls[0]) || 100));
        const tens = val === 100 ? '00' : String(Math.floor(val / 10) * 10).padStart(2, '0');
        const units = String(val % 10);
        return [
            { sides: 10, targetLabel: tens, labels: getLabelsForDie(10, true), variant: 'normal' },
            { sides: 10, targetLabel: units, labels: getLabelsForDie(10, false), variant: 'normal' },
        ];
    }

    // Cap visual dice to 6 for extreme damage pools (e.g. 8d6) while always rendering 1-6 dice cleanly
    const visibleRolls = rolls.slice(0, 6);

    return visibleRolls.map((val, idx) => {
        let variant = 'normal';
        if (isAdvOrDis) {
            const isChosen = idx === event.chosenIndex;
            if (!isChosen) {
                variant = 'dim';
            } else if (event.isCrit) {
                variant = 'crit';
            } else if (event.isFumble) {
                variant = 'fumble';
            }
        } else if (
            sides === 20 &&
            !['weapon_damage', 'spell_damage', 'spell_heal', 'hit_die'].includes(event.kind)
        ) {
            if (event.isCrit) variant = 'crit';
            else if (event.isFumble) variant = 'fumble';
        }

        const supportedSides = [4, 6, 8, 10, 12, 20].includes(sides) ? sides : 20;
        return {
            sides: supportedSides,
            targetLabel: String(val),
            labels: getLabelsForDie(supportedSides),
            variant,
        };
    });
};

const ensureRenderer = () => {
    if (renderer || webglUnavailable || !stageRef.value) return !!renderer;

    try {
        const width = window.innerWidth || 800;
        const height = window.innerHeight || 600;

        renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        stageRef.value.innerHTML = '';
        stageRef.value.appendChild(renderer.domElement);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
        camera.position.set(0, 0, 14);
        camera.lookAt(0, 0, 0);

        const ambient = new THREE.AmbientLight(0xdbeafe, 1.35);
        scene.add(ambient);

        keyLight = new THREE.DirectionalLight(0xfffbeb, 2.35);
        keyLight.position.set(5, 8, 10);
        scene.add(keyLight);

        const rimGold = new THREE.DirectionalLight(0xf59e0b, 1.7);
        rimGold.position.set(-7, -5, 6);
        scene.add(rimGold);

        const fillCool = new THREE.DirectionalLight(0x38bdf8, 0.85);
        fillCool.position.set(-5, 7, -3);
        scene.add(fillCool);

        accentLight = new THREE.PointLight(0xf59e0b, 2.5, 18);
        accentLight.position.set(0, 0, 5);
        scene.add(accentLight);

        return true;
    } catch (_) {
        webglUnavailable = true;
        return false;
    }
};

const handleResize = () => {
    if (!renderer || !camera) return;
    const width = window.innerWidth || 800;
    const height = window.innerHeight || 600;
    const aspect = width / height;
    camera.aspect = aspect;
    // Pull camera back dynamically on narrow portrait viewports so multi-die rolls stay in frame
    camera.position.z = aspect < 1 ? Math.min(25, Math.max(14, (14 / Math.max(aspect, 0.45)) * 0.72)) : 14;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
};

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const smoothStep = (t) => {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
};

const launchRollAnimation = (event) => {
    if (!event || event.id === currentRollId) return;
    currentRollId = event.id;

    clearTimers();
    disposeMeshList(activeDice);
    activeDice = [];

    if (!ensureRenderer()) {
        // Headless / WebGL-less fallback: emit landed immediately so tray never hangs
        emit('landed', event.id);
        emit('finished', event.id);
        return;
    }

    handleResize();
    visible.value = true;
    fadingOut.value = false;
    hasEmittedLanded = false;

    if (accentLight) {
        if (event.isCrit) accentLight.color.setHex(0x34d399);
        else if (event.isFumble) accentLight.color.setHex(0xf43f5e);
        else accentLight.color.setHex(0xf59e0b);
    }

    const descriptors = buildDiceDescriptors(event);
    const count = descriptors.length;
    const compactWidth = window.innerWidth < 640;
    const cols = count > 3 ? (compactWidth ? 2 : 3) : count;
    const spacing = count > 3 ? (compactWidth ? 1.9 : 2.35) : (compactWidth ? 2.15 : 2.9);

    activeDice = descriptors.map((desc, idx) => {
        const { mesh, targetQuat } = buildDieMesh(desc);
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        const rowCount = Math.ceil(count / cols);
        const rowItems = row === rowCount - 1 ? count - row * cols : cols;

        const targetX = (col - (rowItems - 1) / 2) * spacing;
        const targetY = ((rowCount - 1) / 2 - row) * (compactWidth ? 2.1 : 2.5);
        const startX = targetX * 1.45 + (Math.random() - 0.5) * 2.2;
        const startY = -3.4 - Math.random() * 1.4;
        const startZ = -4.2 - Math.random() * 1.5;

        const spinQuat = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6)
        );
        const spinAxis = new THREE.Vector3(
            Math.random() - 0.5,
            Math.random() - 0.5,
            Math.random() - 0.5
        ).normalize();

        mesh.position.set(startX, startY, startZ);
        mesh.quaternion.copy(spinQuat);
        const baseScale = count > 3 ? 0.78 : compactWidth ? 0.85 : 1;
        mesh.scale.setScalar(baseScale);

        scene.add(mesh);

        return {
            mesh,
            targetQuat,
            spinQuat,
            spinAxis,
            spinSpeed: 13 + Math.random() * 6,
            startX,
            startY,
            startZ,
            targetX,
            targetY,
            baseScale,
        };
    });

    const durationMs = 900;
    const startTime = performance.now();
    let lastTime = startTime;

    const tick = (now) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const posEase = easeOutCubic(progress);

        for (const die of activeDice) {
            // Arc & bounce trajectory
            const bounce = Math.abs(Math.sin(progress * Math.PI * 2.35)) * Math.pow(1 - progress, 1.35) * 1.15;
            const x = THREE.MathUtils.lerp(die.startX, die.targetX, posEase);
            const y = THREE.MathUtils.lerp(die.startY, die.targetY, posEase) + bounce;
            const z = THREE.MathUtils.lerp(die.startZ, 0, posEase) + Math.sin(progress * Math.PI) * 1.4;
            die.mesh.position.set(x, y, z);

            // Multi-axis spin smoothly slerping into target face quaternion
            const spinDecay = Math.pow(1 - progress, 1.4);
            const stepQuat = new THREE.Quaternion().setFromAxisAngle(
                die.spinAxis,
                die.spinSpeed * spinDecay * dt
            );
            die.spinQuat.premultiply(stepQuat);

            const alignBlend = progress < 0.42 ? 0 : smoothStep((progress - 0.42) / 0.48);
            const finalQuat = die.spinQuat.clone().slerp(die.targetQuat, alignBlend);
            die.mesh.quaternion.copy(finalQuat);

            // Subtle landing pop
            const pop = progress > 0.86 ? 1 + Math.sin(((progress - 0.86) / 0.14) * Math.PI) * 0.08 : 1;
            die.mesh.scale.setScalar(die.baseScale * pop);
        }

        renderer.render(scene, camera);

        if (progress < 1) {
            rafId = requestAnimationFrame(tick);
        } else {
            rafId = null;
            if (!hasEmittedLanded) {
                hasEmittedLanded = true;
                emit('landed', event.id);
            }

            fadeTimer = setTimeout(() => {
                fadingOut.value = true;
                hideTimer = setTimeout(() => {
                    visible.value = false;
                    disposeMeshList(activeDice);
                    activeDice = [];
                    emit('finished', event.id);
                }, 320);
            }, 1350);
        }
    };

    rafId = requestAnimationFrame(tick);
};

watch(
    () => props.rollEvent,
    (next) => {
        if (isMounted && next) {
            launchRollAnimation(next);
        }
    }
);

const dismissOverlay = () => {
    clearTimers();
    visible.value = false;
    fadingOut.value = false;
    disposeMeshList(activeDice);
    activeDice = [];
    if (!hasEmittedLanded && currentRollId !== null) {
        hasEmittedLanded = true;
        emit('landed', currentRollId);
    }
    emit('finished', currentRollId);
};

const handleKeydown = (e) => {
    if (e.key === 'Escape' && visible.value) {
        dismissOverlay();
    }
};

onMounted(() => {
    isMounted = true;
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeydown);
    if (props.rollEvent) {
        launchRollAnimation(props.rollEvent);
    }
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('keydown', handleKeydown);
    clearTimers();
    disposeMeshList(activeDice);
    activeDice = [];

    for (const tex of textureCache.values()) {
        tex.dispose();
    }
    textureCache.clear();

    if (renderer) {
        renderer.dispose();
        renderer = null;
    }
    scene = null;
    camera = null;
});
</script>
