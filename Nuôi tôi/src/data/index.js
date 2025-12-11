import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Profile from '../../Profile/Profile.vue'
import AboutMe from '../../About-me/AboutMe.vue'
import Cash from '../../Cash/Cash.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile
  },
  {
    path: '/about-me',
    name: 'AboutMe',
    component: AboutMe
  },
  {
    path: '/cash',
    name: 'Cash',
    component: Cash
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

