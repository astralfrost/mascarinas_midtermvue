import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import FormPage from '../pages/FormPage.vue';
import ApiPage from '../pages/ApiPage.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/form', component: FormPage },
  { path: '/api', component: ApiPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;