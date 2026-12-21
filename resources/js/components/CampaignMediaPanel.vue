<template>
    <section
        v-if="!viewerOnly || media.length > 0"
        :class="
            embedded
                ? 'space-y-4 text-start'
                : 'fantasy-card rounded-2xl border border-slate-800/90 overflow-hidden'
        "
    >
        <!-- Header (standalone / viewerOnly card) -->
        <div
            v-if="!embedded"
            class="px-4 sm:px-5 py-3.5 border-b border-slate-800/80 bg-slate-900/60 flex flex-wrap items-center justify-between gap-3"
        >
            <div class="flex items-center gap-2.5 text-start min-w-0">
                <span class="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                    <AppIcon name="image" icon-class="w-4 h-4" />
                </span>
                <div class="min-w-0">
                    <h2 class="font-display text-base sm:text-lg font-bold text-white truncate">
                        {{ t('media.panelTitle') }}
                    </h2>
                    <p class="text-[11px] text-slate-400">
                        {{ t('media.panelSubtitle') }}
                    </p>
                </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <span class="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                    {{ t('media.ephemeralNote') }}
                </span>
                <button
                    v-if="isDm && !viewerOnly && media.length > 0"
                    type="button"
                    :disabled="clearing"
                    @click="clearAllMedia"
                    class="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                >
                    <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                    <span>{{ clearing ? t('media.clearingBtn') : t('media.clearAllBtn') }}</span>
                </button>
            </div>
        </div>

        <!-- Embedded Toolbar (inside DM Settings Modal) -->
        <div
            v-else-if="isDm"
            class="flex flex-wrap items-center justify-between gap-2.5"
        >
            <span class="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                {{ t('media.ephemeralNote') }}
            </span>
            <button
                v-if="media.length > 0"
                type="button"
                :disabled="clearing"
                @click="clearAllMedia"
                class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-bold transition cursor-pointer disabled:opacity-50"
            >
                <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                <span>{{ clearing ? t('media.clearingBtn') : t('media.clearAllBtn') }}</span>
            </button>
        </div>

        <div :class="embedded ? 'space-y-4 text-start' : 'p-4 sm:p-5 space-y-5 text-start'">
            <!-- DM Upload Box -->
            <div
                v-if="isDm && !viewerOnly"
                class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-3.5 sm:p-4 space-y-3"
            >
                <div class="flex flex-wrap gap-1.5">
                    <button
                        v-for="tab in uploadModes"
                        :key="tab.key"
                        type="button"
                        @click="uploadMode = tab.key"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                        :class="
                            uploadMode === tab.key
                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                        "
                    >
                        <AppIcon :name="tab.icon" icon-class="w-3.5 h-3.5" />
                        <span>{{ tab.label }}</span>
                    </button>
                </div>

                <form @submit.prevent="submitUpload" class="grid sm:grid-cols-12 gap-2.5 items-center">
                    <div class="sm:col-span-4">
                        <input
                            v-model.trim="title"
                            type="text"
                            dir="auto"
                            :placeholder="t('media.titlePlaceholder')"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-xs sm:text-sm"
                        />
                    </div>

                    <div v-if="uploadMode === 'image'" class="sm:col-span-5">
                        <label class="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-amber-500/40 text-xs text-slate-300 cursor-pointer transition truncate">
                            <AppIcon name="upload" icon-class="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span class="truncate">{{ selectedFile ? selectedFile.name : t('media.chooseImageBtn') }}</span>
                            <input
                                ref="imageInputRef"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                class="hidden"
                                @change="onFilePicked"
                            />
                        </label>
                    </div>

                    <div v-else-if="uploadMode === 'audioFile'" class="sm:col-span-5">
                        <label class="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-amber-500/40 text-xs text-slate-300 cursor-pointer transition truncate">
                            <AppIcon name="music" icon-class="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span class="truncate">{{ selectedFile ? selectedFile.name : t('media.chooseAudioBtn') }}</span>
                            <input
                                ref="audioInputRef"
                                type="file"
                                accept="audio/mpeg,audio/ogg,audio/wav,.mp3,.ogg,.wav"
                                class="hidden"
                                @change="onFilePicked"
                            />
                        </label>
                    </div>

                    <div v-else class="sm:col-span-5">
                        <input
                            v-model.trim="externalUrl"
                            type="url"
                            dir="ltr"
                            required
                            :placeholder="t('media.audioUrlPlaceholder')"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-xs font-mono text-start"
                        />
                    </div>

                    <div class="sm:col-span-3">
                        <button
                            type="submit"
                            :disabled="uploading || (uploadMode !== 'audioUrl' && !selectedFile)"
                            class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                        >
                            <AppIcon name="upload" icon-class="w-3.5 h-3.5" />
                            <span>{{ uploading ? t('media.uploadingBtn') : t('media.uploadBtn') }}</span>
                        </button>
                    </div>
                </form>
            </div>

            <!-- Empty State -->
            <div
                v-if="media.length === 0"
                class="rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-6 text-center text-xs text-slate-400"
            >
                {{ t('media.empty') }}
            </div>

            <!-- Handout Images Grid -->
            <div v-if="images.length > 0" class="space-y-2.5">
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <AppIcon name="image" icon-class="w-3.5 h-3.5 text-amber-400" />
                    <span>{{ t('media.handoutsLabel') }}</span>
                </h3>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    <div
                        v-for="img in images"
                        :key="img.id"
                        class="group relative rounded-xl bg-slate-950 border border-slate-800 overflow-hidden hover:border-amber-500/50 transition"
                    >
                        <button
                            type="button"
                            @click="lightboxItem = img"
                            class="block w-full aspect-video bg-slate-900 overflow-hidden cursor-pointer"
                        >
                            <img
                                :src="img.url"
                                :alt="img.title || 'Session handout'"
                                class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                        </button>
                        <div class="p-2.5 flex items-center justify-between gap-2">
                            <div class="min-w-0">
                                <p class="text-xs font-semibold text-slate-200 truncate">
                                    {{ img.title || t('media.handoutsLabel') }}
                                </p>
                                <p class="text-[10px] text-slate-500">
                                    {{ formatExpiry(img.expires_at) }}
                                </p>
                            </div>
                            <div class="flex items-center gap-0.5 shrink-0">
                                <button
                                    type="button"
                                    @click="downloadMedia(img)"
                                    :disabled="downloadingId === img.id"
                                    class="p-2 sm:p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 transition cursor-pointer shrink-0 disabled:opacity-45"
                                    :title="t('media.downloadBtn')"
                                    :aria-label="t('media.downloadBtn')"
                                >
                                    <AppIcon name="download" icon-class="w-3.5 h-3.5" />
                                </button>
                                <button
                                    v-if="isDm && !viewerOnly"
                                    type="button"
                                    @click="deleteMedia(img)"
                                    class="p-2 sm:p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer shrink-0"
                                    :aria-label="t('common.delete')"
                                >
                                    <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Ambience Audio List -->
            <div v-if="audioTracks.length > 0" class="space-y-2.5">
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <AppIcon name="music" icon-class="w-3.5 h-3.5 text-emerald-400" />
                    <span>{{ t('media.ambienceLabel') }}</span>
                </h3>
                <div class="grid sm:grid-cols-2 gap-3">
                    <div
                        v-for="track in audioTracks"
                        :key="track.id"
                        class="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-2"
                    >
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2 min-w-0">
                                <AppIcon name="music" icon-class="w-4 h-4 text-emerald-400 shrink-0" />
                                <span class="text-xs font-bold text-slate-100 truncate">
                                    {{ track.title || t('media.ambienceLabel') }}
                                </span>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                                <span class="text-[10px] text-slate-500">{{ formatExpiry(track.expires_at) }}</span>
                                <button
                                    type="button"
                                    @click="downloadMedia(track)"
                                    :disabled="downloadingId === track.id"
                                    class="p-2 sm:p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 transition cursor-pointer shrink-0 disabled:opacity-45"
                                    :title="t('media.downloadBtn')"
                                    :aria-label="t('media.downloadBtn')"
                                >
                                    <AppIcon name="download" icon-class="w-3.5 h-3.5" />
                                </button>
                                <button
                                    v-if="isDm && !viewerOnly"
                                    type="button"
                                    @click="deleteMedia(track)"
                                    class="p-2 sm:p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                                    :aria-label="t('common.delete')"
                                >
                                    <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        <audio
                            controls
                            preload="none"
                            :src="track.url"
                            class="w-full h-9"
                        ></audio>
                    </div>
                </div>
            </div>
        </div>

        <!-- Full-Screen Handout Lightbox Preview -->
        <Teleport to="body">
            <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0"
                enter-to-class="opacity-100"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="opacity-100"
                leave-to-class="opacity-0"
            >
                <div
                    v-if="lightboxItem"
                    data-media-lightbox="true"
                    class="fixed inset-0 z-[65] flex flex-col items-center justify-center p-3 sm:p-4 bg-black/92 backdrop-blur-md"
                    @click.self="closeLightbox"
                >
                    <div class="w-full max-w-6xl flex flex-wrap items-center justify-between gap-2.5 mb-3 text-white">
                        <span class="font-display text-sm sm:text-base font-bold truncate min-w-0">
                            {{ lightboxItem.title || t('media.handoutsLabel') }}
                        </span>

                        <div class="flex items-center gap-1.5 shrink-0">
                            <div dir="ltr" class="inline-flex items-center rounded-xl bg-slate-900/90 border border-slate-700 overflow-hidden">
                                <button
                                    type="button"
                                    @click="adjustZoom(-0.25)"
                                    :disabled="zoomScale <= 1"
                                    class="w-9 h-9 inline-flex items-center justify-center text-slate-200 hover:bg-slate-800 transition cursor-pointer disabled:opacity-40"
                                    :title="t('media.zoomOut')"
                                    :aria-label="t('media.zoomOut')"
                                >
                                    <AppIcon name="minus" icon-class="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    @click="zoomScale = 1"
                                    class="px-2.5 h-9 text-xs font-mono font-bold tabular-nums text-amber-300 hover:bg-slate-800 transition cursor-pointer"
                                    :title="t('media.zoomReset')"
                                >
                                    {{ Math.round(zoomScale * 100) }}%
                                </button>
                                <button
                                    type="button"
                                    @click="adjustZoom(0.25)"
                                    :disabled="zoomScale >= 3"
                                    class="w-9 h-9 inline-flex items-center justify-center text-slate-200 hover:bg-slate-800 transition cursor-pointer disabled:opacity-40"
                                    :title="t('media.zoomIn')"
                                    :aria-label="t('media.zoomIn')"
                                >
                                    <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <button
                                type="button"
                                @click="downloadMedia(lightboxItem)"
                                :disabled="downloadingId === lightboxItem.id"
                                class="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500 border border-amber-400/50 text-amber-200 hover:text-slate-950 text-xs font-bold transition cursor-pointer shrink-0 disabled:opacity-45"
                                :title="t('media.downloadBtn')"
                            >
                                <AppIcon name="download" icon-class="w-3.5 h-3.5" />
                                <span class="hidden sm:inline">{{ t('media.downloadBtn') }}</span>
                            </button>

                            <button
                                type="button"
                                @click="closeLightbox"
                                class="w-9 h-9 inline-flex items-center justify-center rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white transition cursor-pointer shrink-0"
                                :aria-label="t('media.lightboxClose')"
                            >
                                <AppIcon name="x" icon-class="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div
                        class="w-full max-w-6xl max-h-[82dvh] overflow-auto rounded-2xl border border-slate-800/80 bg-black/50 flex"
                        :class="zoomScale > 1 ? 'items-start justify-start p-2 cursor-grab' : 'items-center justify-center'"
                        @wheel.prevent="onLightboxWheel"
                        @click.self="closeLightbox"
                    >
                        <img
                            :src="lightboxItem.url"
                            :alt="lightboxItem.title || 'Session handout preview'"
                            :style="{
                                transform: `scale(${zoomScale})`,
                                transformOrigin: zoomScale > 1 ? 'top left' : 'center center',
                            }"
                            class="max-h-[80dvh] max-w-full rounded-xl shadow-2xl object-contain transition-transform duration-150 select-none"
                        />
                    </div>
                </div>
            </Transition>
        </Teleport>
    </section>
</template>

<script setup>
import { ref, computed, watch, inject, onMounted, onUnmounted } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { compressImageForUpload } from '../utils/imageCompress';

const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const { t, translateApiMessage } = useI18n();

const props = defineProps({
    campaignId: {
        type: [Number, String],
        required: true,
    },
    isDm: {
        type: Boolean,
        default: false,
    },
    media: {
        type: Array,
        default: () => [],
    },
    embedded: {
        type: Boolean,
        default: false,
    },
    viewerOnly: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(['refresh']);

const uploadMode = ref('image');
const title = ref('');
const selectedFile = ref(null);
const externalUrl = ref('');
const uploading = ref(false);
const clearing = ref(false);
const lightboxItem = ref(null);
const zoomScale = ref(1);
const downloadingId = ref(null);
const imageInputRef = ref(null);
const audioInputRef = ref(null);

watch(lightboxItem, () => {
    zoomScale.value = 1;
});

const closeLightbox = () => {
    lightboxItem.value = null;
    zoomScale.value = 1;
};

const adjustZoom = (delta) => {
    const next = Math.round((zoomScale.value + delta) * 100) / 100;
    zoomScale.value = Math.max(1, Math.min(3, next));
};

const onLightboxWheel = (e) => {
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    adjustZoom(delta);
};

const downloadMedia = async (item) => {
    if (!item) return;
    if (item.external_url) {
        window.open(item.external_url, '_blank', 'noopener,noreferrer');
        return;
    }
    if (downloadingId.value === item.id) return;
    downloadingId.value = item.id;
    try {
        const res = await api.get(
            `/campaigns/${props.campaignId}/media/${item.id}/download`,
            { responseType: 'blob' }
        );
        const contentDisp = res.headers?.['content-disposition'] || '';
        const match = contentDisp.match(/filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i);
        const extFromUrl = String(item.file_path || item.url || '').split('.').pop()?.split('?')[0] || '';
        const fallbackBase = (item.title || `${item.media_type}-${item.id}`).replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g, '-');
        const filename = match ? decodeURIComponent(match[1]) : (extFromUrl ? `${fallbackBase}.${extFromUrl}` : fallbackBase);

        const blobUrl = URL.createObjectURL(res.data);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'media.downloadError'));
    } finally {
        downloadingId.value = null;
    }
};

const uploadModes = computed(() => [
    { key: 'image', label: t('media.imageTab'), icon: 'image' },
    { key: 'audioFile', label: t('media.audioFileTab'), icon: 'music' },
    { key: 'audioUrl', label: t('media.audioUrlTab'), icon: 'sparkles' },
]);

const images = computed(() =>
    (props.media || []).filter((item) => item.media_type === 'image')
);

const audioTracks = computed(() =>
    (props.media || []).filter((item) => item.media_type === 'audio')
);

watch(uploadMode, () => {
    selectedFile.value = null;
    externalUrl.value = '';
    if (imageInputRef.value) imageInputRef.value.value = '';
    if (audioInputRef.value) audioInputRef.value.value = '';
});

const onFilePicked = (e) => {
    const file = e.target?.files?.[0] || null;
    selectedFile.value = file;
};

const formatExpiry = (iso) => {
    if (!iso) return '';
    const diffHours = Math.round((new Date(iso).getTime() - Date.now()) / 3600000);
    if (diffHours <= 1) return t('media.expiresSoon');
    return t('media.expiresInHours', { hours: diffHours });
};

const submitUpload = async () => {
    uploading.value = true;
    try {
        if (uploadMode.value === 'audioUrl') {
            await api.post(`/campaigns/${props.campaignId}/media`, {
                media_type: 'audio',
                title: title.value || null,
                external_url: externalUrl.value,
            });
        } else if (selectedFile.value) {
            const fd = new FormData();
            const isImg = uploadMode.value === 'image';
            fd.append('media_type', isImg ? 'image' : 'audio');
            if (title.value) fd.append('title', title.value);

            const payloadFile = isImg
                ? await compressImageForUpload(selectedFile.value)
                : selectedFile.value;

            fd.append('file', payloadFile, payloadFile.name);
            await api.post(`/campaigns/${props.campaignId}/media`, fd, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
        }

        title.value = '';
        selectedFile.value = null;
        externalUrl.value = '';
        if (imageInputRef.value) imageInputRef.value.value = '';
        if (audioInputRef.value) audioInputRef.value.value = '';
        toast?.success(t('media.uploadedToast'));
        emit('refresh');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'media.uploadError'));
    } finally {
        uploading.value = false;
    }
};

const deleteMedia = async (item) => {
    try {
        await api.delete(`/campaigns/${props.campaignId}/media/${item.id}`);
        toast?.success(t('media.deletedToast'));
        emit('refresh');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'media.deleteError'));
    }
};

const clearAllMedia = async () => {
    const confirmed = askConfirm
        ? await askConfirm({
              title: t('media.clearConfirmTitle'),
              message: t('media.clearConfirmMsg'),
              confirmLabel: t('media.clearAllBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    clearing.value = true;
    try {
        await api.delete(`/campaigns/${props.campaignId}/media`);
        toast?.success(t('media.clearedToast'));
        emit('refresh');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'media.deleteError'));
    } finally {
        clearing.value = false;
    }
};

const onEsc = (e) => {
    if (e.key === 'Escape' && lightboxItem.value) closeLightbox();
};

onMounted(() => window.addEventListener('keydown', onEsc));
onUnmounted(() => window.removeEventListener('keydown', onEsc));
</script>
