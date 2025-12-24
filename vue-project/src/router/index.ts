import { createRouter, createWebHashHistory, routerKey } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import News from '../pages/News.vue'
import Detail from '@/pages/Detail.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      redirect: '/home'
    },
  {         
    name: "zhuye",
    path: '/home',
    component: Home
  },
  {
    name: "guanyu",
    path: '/about',
    component: About
  },
  {
    name: "xinwen",
    path: '/news',
    component: News,
    children: [
      {
        name: "xiangqing",
        path: 'detail/:id/:title/:content',
        component: Detail,
        // props: true,
        props(route){
          return {
            id: route.params.id,
            title: route.params.title,
            content: route.params.content
          }
        }
      }
    ]
  }

]
})


export default router
