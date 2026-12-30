import { createRouter, createWebHistory } from 'vue-router';
import AuthView from './views/AuthView.vue';
import DashboardView from './views/DashboardView.vue';
import CampaignView from './views/CampaignView.vue';
import SheetView from './views/SheetView.vue';
import JoinView from './views/JoinView.vue';
import AdminView from './views/AdminView.vue';
import api from './api';

const routes = [
    { path: '/login', name: 'auth', component: AuthView },
    { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
    { path: '/admin', name: 'admin', component: AdminView, meta: { requiresAuth: true, requiresAdmin: true } },
    { path: '/join/:code', name: 'join', component: JoinView, meta: { requiresAuth: true } },
    { path: '/campaigns/:id', name: 'campaign', component: CampaignView, meta: { requiresAuth: true } },
    { path: '/sheets/create', name: 'sheet-create', component: SheetView, meta: { requiresAuth: true } },
    { path: '/sheets/:id', name: 'sheet-detail', component: SheetView, meta: { requiresAuth: true } },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach(async (to, from, next) => {
    const token = localStorage.getItem('dnd_token');

    if (to.meta.requiresAuth && !token) {
        if (to.name === 'join') {
            localStorage.setItem('pending_invite_code', to.params.code);
        }
        return next({ name: 'auth' });
    }

    if (to.name === 'auth' && token) {
        return next({ name: 'dashboard' });
    }

    if (to.meta.requiresAdmin && token) {
        try {
            const { data } = await api.get('/me');
            if (!data?.is_admin) {
                return next({ name: 'dashboard' });
            }
        } catch (err) {
            if (err?.response?.status === 401) {
                localStorage.removeItem('dnd_token');
                return next({ name: 'auth' });
            }
            return next({ name: 'dashboard' });
        }
    }

    next();
});

export default router;