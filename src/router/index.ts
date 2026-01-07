import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
    path: '/',
      component: () => import('../pages/Home.vue'),
    },
    {
    path: '/products',
      component: () => import('../pages/Products.vue'),
    },
    {
    path: '/products/:id',
      component: () => import('../pages/ProductDetail.vue'),
    },
    {
      path: '/cart',
      component: () => import('../pages/Cart.vue')
    }
  ],
});

export default router;