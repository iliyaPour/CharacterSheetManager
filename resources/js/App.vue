<template>
    <div class="min-h-screen flex flex-col bg-slate-950 text-slate-100">
        <header v-if="isAuthenticated" class="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-30">
            <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <router-link to="/" class="flex items-center gap-2 font-bold text-lg text-amber-400 tracking-wide">
                    <span>🐉</span>
                    <span>D&D Sheet Manager</span>
                </router-link>

                <div class="flex items-center gap-4">
                    <router-link to="/" class="text-sm text-slate-300 hover:text-white transition">
                        Dashboard
                    </router-link>
                    <router-link
                        to="/sheets/create"
                        class="text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-3 py-1.5 rounded-lg transition"
                    >
                        + New Sheet
                    </router-link>
                    <button
                        @click="logout"
                        class="text-sm text-slate-400 hover:text-rose-400 transition cursor-pointer"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>

        <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
            <router-view />
        </main>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import api from './api';

const router = useRouter();
const route = useRoute();

const isAuthenticated = computed(() => {
    route.fullPath; // واکنش‌گرا کردن نسبت به تغییر مسیر
    return !!localStorage.getItem('dnd_token');
});

const logout = async () => {
    try {
        await api.post('/logout');
    } catch (_) {
        // نادیده گرفتن خطا در صورت انقضای توکن
    } finally {
        localStorage.removeItem('dnd_token');
        router.push({ name: 'auth' });
    }
};
</script>