import { createRouter, createWebHistory } from 'vue-router'
import  CategoryProductsPage from "../views/CategoryProducts.vue"
import MainLayout from '../layouts//MainLayout.vue';
import AdminLayout from '@/layouts/AdminLayout.vue';
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
  
  routes: [
    {
      path: '/',
      name: 'Homepage',
      meta: { layout: MainLayout },
      component: () => import('@/views/Homepage.vue'),
    },
    {
      path: '/checkout',
      name: 'Checkout',
      meta: { layout: MainLayout },
      component: () => import('@/views/Checkout.vue'),
    },
    {
      path: '/getorder',
      name: 'Getorder',
      meta: { layout: MainLayout },
      component: () => import('@/views/Getorder.vue'),
    },
    {
      path: '/category',
      name: 'Category',
      meta: { layout: MainLayout },
      component: () => import('@/views/Category.vue'),
    },
    {
      path: '/shopping-cart',
      name: 'ShoppingCart',
      meta: { layout: MainLayout },
      component: () => import('@/views/ShoppingCart.vue'),
    },
    {
      path: '/search',
      name: 'SearchPage',
      meta: { layout: MainLayout },
      component: () => import('@/views/SearchPage.vue'),
    },
    {
      path: '/favorites',
      name: 'Favorites',
      meta: { layout: MainLayout },
      component: () => import('@/views/Favorites.vue')
    },
     {
      path: '/product/:id',
      name: 'product-details',
      meta: { layout: MainLayout },
      component: () => import('@/views/ProductDetail.vue') 
    },
    {
      path: '/profil',
      name: 'profil',
      meta: { layout: MainLayout },
      component: () => import('@/views/Profil.vue') 
    },
    {
      path: '/filtered',
      name: 'FilteredProducts',
      meta: { layout: MainLayout },
      component: () => import('../views/FilteredProducts.vue')
    },
    {
      path: '/category/:categoryId',
      name: 'category-products',
      meta: { layout: MainLayout },
      component: CategoryProductsPage,
      props: true
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true, roles: ['admin'] },
      children: [
        {
          path: 'category',
          name: 'AdminCategory',
          component: () => import('@/views/admin/AdminCategory.vue')
        },
        {
          path: 'products',
          name: 'AdminProducts',
          component: () => import('@/views/admin/AdminProducts.vue')
        },
        {
          path: 'orders',
          name: 'AdminOrders',
          component: () => import('@/views/admin/AdminOrders.vue')
        },
        {
          path: 'users',
          name: 'AdminUsers',
          component: () => import('@/views/admin/AdminUsers.vue')
        }
      ]
    }, 
  ],
})


export default router
