<template>
    <Teleport to="body">
        <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
        >
            <div
                v-if="open && src"
                class="fixed inset-0 z-[90] flex flex-col items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                :aria-label="title || t('media.lightboxClose')"
                @click.self="close"
            >
                <!-- Header Bar (Name/Title ONLY — zero stats/HP/AC leaked) -->
                <div class="w-full max-w-5xl flex flex-wrap items-center justify-between gap-2.5 mb-3">
                    <p class="font-display text-sm sm:text-base font-bold text-white truncate flex-1 min-w-0 text-start">
                        {{ title }}
                    </p>

                    <div class="flex items-center gap-2 shrink-0">
                        <div
                            dir="ltr"
                            class="inline-flex items-center rounded-xl bg-slate-900/90 border border-slate-700 overflow-hidden"
                        >
                            <button
                                type="button"
                                @click="adjustZoom(-0.25)"
                                :disabled="zoomScale <= 1"
                                class="w-9 h-9 inline-flex items-center justify-center text-slate-200 hover:bg-slate-800 transition cursor-pointer disabled:opacity-40"
                                :aria-label="t('media.zoomOut')"
                                :title="t('media.zoomOut')"
                            >
                                <AppIcon name="minus" icon-class="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                @click="resetView"
                                class="px-2.5 h-9 text-[11px] font-mono font-bold text-amber-300 hover:bg-slate-800 transition cursor-pointer tabular-nums"
                                :title="t('media.zoomReset')"
                            >
                                {{ Math.round(zoomScale * 100) }}%
                            </button>
                            <button
                                type="button"
                                @click="adjustZoom(0.25)"
                                :disabled="zoomScale >= 3"
                                class="w-9 h-9 inline-flex items-center justify-center text-slate-200 hover:bg-slate-800 transition cursor-pointer disabled:opacity-40"
                                :aria-label="t('media.zoomIn')"
                                :title="t('media.zoomIn')"
                            >
                                <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <button
                            type="button"
                            @click="close"
                            class="w-9 h-9 inline-flex items-center justify-center rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white transition cursor-pointer"
                            :aria-label="t('media.lightboxClose')"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <!-- Zoom/Pan Stage -->
                <div
                    class="w-full max-w-5xl max-h-[82dvh] overflow-hidden rounded-2xl border border-slate-800/80 bg-black/60 flex items-center justify-center touch-none"
                    :class="zoomScale > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'"
                    @wheel.prevent="onWheel"
                    @dblclick="toggleDoubleClickZoom"
                    @pointerdown="onPointerDown"
                    @pointermove="onPointerMove"
                    @pointerup="onPointerUp"
                    @pointercancel="onPointerUp"
                    @click.self="close"
                >
                    <img
                        :src="src"
                        :alt="title || 'Portrait preview'"
                        draggable="false"
                        :style="{
                            transform: `translate(${panX}px, ${panY}px) scale(${zoomScale})`,
                            transformOrigin: 'center center',
                        }"
                        class="max-h-[80dvh] max-w-full rounded-xl shadow-2xl object-contain select-none"
                        :class="dragging ? '' : 'transition-transform duration-150'"
                    />
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

const props = defineProps({
    open: { type: Boolean, default: false },
    src: { type: String, default: '' },
    title: { type: String, default: '' },
});

const emit = defineEmits(['close']);

const zoomScale = ref(1);
const panX = ref(0);
const panY = ref(0);
const dragging = ref(false);
const activePointers = new Map();
let lastPanPoint = null;
let lastPinchDist = null;

const resetView = () => {
    zoomScale.value = 1;
    panX.value = 0;
    panY.value = 0;
    dragging.value = false;
    activePointers.clear();
    lastPanPoint = null;
    lastPinchDist = null;
};

watch(
    () => [props.open, props.src],
    ([isOpen]) => {
        if (isOpen) resetView();
    }
);

const adjustZoom = (delta) => {
    const next = Math.max(1, Math.min(3, Number((zoomScale.value + delta).toFixed(2))));
    zoomScale.value = next;
    if (next === 1) {
        panX.value = 0;
        panY.value = 0;
    }
};

const onWheel = (e) => {
    const step = e.deltaY < 0 ? 0.25 : -0.25;
    adjustZoom(step);
};

const toggleDoubleClickZoom = () => {
    if (zoomScale.value > 1) {
        resetView();
    } else {
        zoomScale.value = 2;
    }
};

const onPointerDown = (e) => {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 1 && zoomScale.value > 1) {
        dragging.value = true;
        lastPanPoint = { x: e.clientX, y: e.clientY };
    } else if (activePointers.size === 2) {
        dragging.value = false;
        const pts = [...activePointers.values()];
        lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }
};

const onPointerMove = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2) {
        const pts = [...activePointers.values()];
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (lastPinchDist && lastPinchDist > 0) {
            const ratio = dist / lastPinchDist;
            const next = Math.max(1, Math.min(3, zoomScale.value * ratio));
            zoomScale.value = Number(next.toFixed(2));
            if (zoomScale.value === 1) {
                panX.value = 0;
                panY.value = 0;
            }
        }
        lastPinchDist = dist;
        return;
    }

    if (dragging.value && lastPanPoint && zoomScale.value > 1) {
        panX.value += e.clientX - lastPanPoint.x;
        panY.value += e.clientY - lastPanPoint.y;
        lastPanPoint = { x: e.clientX, y: e.clientY };
    }
};

const onPointerUp = (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) lastPinchDist = null;
    if (activePointers.size === 0) {
        dragging.value = false;
        lastPanPoint = null;
    }
};

const close = () => {
    emit('close');
};

const onKeydown = (e) => {
    if (e.key === 'Escape' && props.open) close();
};

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>
