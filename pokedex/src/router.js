import { createMemoryHistory, createRouter } from 'vue-router'

//import HomeView from './HomeView.vue'
//import AboutView from './AboutView.vue'


//const routes = [
//  { path: '/', component: HomeView },
//  { path: '/about', component: AboutView },
//]

import AboutView from './App.vue'
const routes = [
  { path: '/', component: AboutView }
  
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router
