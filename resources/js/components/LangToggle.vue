<template>
    <div
        dir="ltr"
        role="group"
        :aria-label="t('app.langSwitchAria')"
        class="inline-flex items-center rounded-xl bg-slate-900/95 border border-slate-800 p-0.5 text-xs font-bold shadow-inner shrink-0"
    >
        <button
            type="button"
            @click="setLang('en')"
            :aria-pressed="lang === 'en'"
            class="px-2.5 py-1 rounded-lg transition cursor-pointer"
            :class="
                lang === 'en'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
            "
        >
            EN
        </button>
        <button
            type="button"
            @click="setLang('fa')"
            :aria-pressed="lang === 'fa'"
            class="px-2.5 py-1 rounded-lg transition cursor-pointer"
            :class="
                lang === 'fa'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
            "
        >
            فا
        </button>
    </div>
</template>

<script setup>
import { useI18n } from '../composables/useI18n';

const { lang, setLang, t } = useI18n();
</script>
