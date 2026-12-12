import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DiscoverView from '../views/DiscoverView.vue'
import BurnlistView from '../views/BurnlistView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path: '/discover',
            name: 'discover',
            component: DiscoverView
        },
        {
            path: '/burnlist',
            name: 'burnlist',
            component: BurnlistView
        }
    ],
})

export default router
