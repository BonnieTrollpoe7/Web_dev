import { createRouter, createWebHashHistory, routerKey } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import News from '../pages/News.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
  {         
    path: '/home',
    component: Home
  },
  {
    path: '/about',
    component: About
  },
  {
    path: '/news',
    component: News
  }
]
})


export default router
