import {createRouter, createWebHistory} from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: "Home", component: () => import('./Views/Home.vue') },
        { path: '/post/:id', name: "BlogDetails", component: () => import('./Views/BlogDetails.vue') },
        { path: '/:pathMatch(.*)*', name: "NotFound", component: () => import('./Views/NotFound.vue') }
    ]
})

export default router;