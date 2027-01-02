import { createRouter, createWebHistory } from 'vue-router';
import CountdownPage from './CountdownPage.vue';
import DayPage from './DayPage.vue';
import HomePage from './HomePage.vue';
import MonthLogPage from './MonthLogPage.vue';
import MonthPage from './MonthPage.vue';
import { describeDay, isRealDay, MONTHS } from './time.js';

// One page per month: /january, /february and so on.
const monthRoutes = MONTHS.map((name, index) => ({
  path: `/${name.toLowerCase()}`,
  component: MonthPage,
  props: { month: index + 1 },
  meta: { title: `${name} | countycount`, month: index + 1 },
}));

// One page per day: /january/01/2027. Years start at 2000.
const dayOf = (params, month) => ({ year: Number(params.year), month, day: Number(params.day) });
const dayRoutes = MONTHS.map((name, index) => ({
  path: `/${name.toLowerCase()}/:day(\\d{2})/:year(2\\d{3})`,
  component: DayPage,
  props: (route) => dayOf(route.params, index + 1),
  meta: { month: index + 1 },
}));

// One page to look back at each month: /january/2027.
const monthLogRoutes = MONTHS.map((name, index) => ({
  path: `/${name.toLowerCase()}/:year(2\\d{3})`,
  component: MonthLogPage,
  props: (route) => ({ year: Number(route.params.year), month: index + 1 }),
  meta: { title: `${name} | countycount`, month: index + 1 },
}));

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/countdown', component: CountdownPage, meta: { title: 'Countdown | countycount', noHeading: true } },
    ...monthRoutes,
    ...dayRoutes,
    ...monthLogRoutes,
    { path: '/:unknown(.*)*', redirect: '/' },
  ],
});

// A day that doesn't exist, such as February 30, goes to the front page.
router.beforeEach((to) => {
  if (to.params.day && !isRealDay(dayOf(to.params, to.meta.month))) return '/';
});

router.afterEach((to) => {
  if (to.params.day) {
    const { ordinal, monthName } = describeDay(dayOf(to.params, to.meta.month));
    document.title = `${ordinal} Day of ${monthName} | countycount`;
  } else {
    document.title = to.meta.title ?? 'countycount';
  }
});
