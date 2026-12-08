
<template>
    <div class="max-w-md mx-auto mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
        <div class="text-center mb-6">
            <span class="text-4xl">🐉</span>
            <h1 class="text-2xl font-bold text-amber-400 mt-2">
                {{ isRegister ? 'Create Adventurer Account' : 'Welcome Back, Adventurer' }}
            </h1>
            <p class="text-sm text-slate-400 mt-1">
                Manage your D&D 5e characters and campaigns online
            </p>
        </div>

        <div v-if="error" class="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
            {{ error }}
        </div>

        <form @submit.prevent="submit" class="space-y-4">
            <div v-if="isRegister">
                <label class="block text-sm text-slate-300 mb-1">Display Name</label>
                <input
                    v-model="form.name"
                    type="text"
                    required
                    placeholder="e.g. Aragorn / DM Iliya"
                    class="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
            </div>

            <div>
                <label class="block text-sm text-slate-300 mb-1">Email</label>
                <input
                    v-model="form.email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    class="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
            </div>

            <div>
                <label class="block text-sm text-slate-300 mb-1">Password</label>
                <input
                    v-model="form.password"
                    type="password"
                    required
                    minlength="6"
                    class="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
            </div>

            <div v-if="isRegister">
                <label class="block text-sm text-slate-300 mb-1">Confirm Password</label>
                <input
                    v-model="form.password_confirmation"
                    type="password"
                    required
                    minlength="6"
                    class="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
            </div>

            <button
                type="submit"
                :disabled="loading"
                class="w-full py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition disabled:opacity-50 cursor-pointer"
            >
                {{ loading ? 'Please wait...' : (isRegister ? 'Register' : 'Login') }}
            </button>
        </form>

        <div class="mt-6 text-center text-sm text-slate-400">
            <button @click="isRegister = !isRegister; error = ''" class="text-amber-400 hover:underline cursor-pointer">
                {{ isRegister ? 'Already have an account? Login' : "Don't have an account? Register" }}
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();
const isRegister = ref(false);
const loading = ref(false);
const error = ref('');

const form = reactive({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
});

const submit = async () => {
    loading.value = true;
    error.value = '';

    try {
        const endpoint = isRegister.value ? '/register' : '/login';
        const { data } = await api.post(endpoint, form);

        localStorage.setItem('dnd_token', data.token);

        const pendingCode = localStorage.getItem('pending_invite_code');
        if (pendingCode) {
            localStorage.removeItem('pending_invite_code');
            router.push({ name: 'join', params: { code: pendingCode } });
        } else {
            router.push({ name: 'dashboard' });
        }
    } catch (err) {
        error.value = err.response?.data?.message || 'Authentication failed.';
    } finally {
        loading.value = false;
    }
};
</script>