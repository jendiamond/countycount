import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './HomePage.vue';
import MonthPage from './MonthPage.vue';
import { MONTHS } from './time.js';

// One page per month: /january, /february and so on.
const monthRoutes = MONTHS.map((name, index) => ({
  path: `/${name.toLowerCase()}`,
  component: MonthPage,
  props: { month: index + 1 },
  meta: { title: `${name} | countycount` },
}));

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage },
    ...monthRoutes,
    { path: '/:unknown(.*)*', redirect: '/' },
  ],
});

router.afterEach((to) => {
  document.title = to.meta.title ?? 'countycount';
});
