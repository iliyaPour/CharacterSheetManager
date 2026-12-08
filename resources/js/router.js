import { createRouter, createWebHistory } from 'vue-router';
import AuthView from './views/AuthView.vue';
import DashboardView from './views/DashboardView.vue';
import CampaignView from './views/CampaignView.vue';
import SheetView from './views/SheetView.vue';
import JoinView from './views/JoinView.vue';

const routes = [
    { path: '/login', name: 'auth', component: AuthView },
    { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
    { path: '/join/:code', name: 'join', component: JoinView, meta: { requiresAuth: true } },
    { path: '/campaigns/:id', name: 'campaign', component: CampaignView, meta: { requiresAuth: true } },
    { path: '/sheets/create', name: 'sheet-create', component: SheetView, meta: { requiresAuth: true } },
    { path: '/sheets/:id', name: 'sheet-detail', component: SheetView, meta: { requiresAuth: true } },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, from, next) => {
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

    next();
});

export default router;