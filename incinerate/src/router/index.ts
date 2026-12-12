import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DiscoverView from '../views/DiscoverView.vue'
import DiaryView from '../views/DiaryView.vue'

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
            path: '/diary',
            name: 'diary',
            component: DiaryView
        }
    ],
})

export default router
