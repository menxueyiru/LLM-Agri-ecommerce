import { createRouter, createWebHistory } from 'vue-router'
// 前台路由
const webRoutes = [
  {
    path: '/',
    component: () => import('@/layouts/WebLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/web/HomePage.vue'),
        meta: { title: '首页', keepAlive: true }
      },
      {
        path: 'category/:id',
        name: 'Category',
        component: () => import('@/views/web/CategoryPage.vue'),
        meta: { title: '商品分类' }
      },
      {
        path: 'search',
        name: 'Search',
        component: () => import('@/views/web/SearchPage.vue'),
        meta: { title: '搜索商品' }
      },
      {
        path: 'assistant',
        name: 'Assistant',
        component: () => import('@/views/web/AssistantPage.vue'),
        meta: { title: '智能导购' }
      },
      {
        path: 'product/:id',
        name: 'ProductDetail',
        component: () => import('@/views/web/ProductDetailPage.vue'),
        meta: { title: '商品详情' }
      },
      {
        path: 'cart',
        name: 'Cart',
        component: () => import('@/views/web/CartPage.vue'),
        meta: { title: '购物车', requiresAuth: true }
      },
      {
        path: 'order/confirm',
        name: 'OrderConfirm',
        component: () => import('@/views/web/OrderConfirmPage.vue'),
        meta: { title: '确认订单', requiresAuth: true }
      },
      {
        path: 'order/list',
        name: 'OrderList',
        component: () => import('@/views/web/OrderListPage.vue'),
        meta: { title: '我的订单', requiresAuth: true, keepAlive: true }
      },
      {
        path: 'order/:id',
        name: 'OrderDetail',
        component: () => import('@/views/web/OrderDetailPage.vue'),
        meta: { title: '订单详情', requiresAuth: true }
      },
      {
        path: 'user',
        name: 'UserCenter',
        component: () => import('@/views/web/UserCenterPage.vue'),
        meta: { title: '个人中心', requiresAuth: true }
      },
      {
        path: 'user/address',
        name: 'Address',
        component: () => import('@/views/web/AddressPage.vue'),
        meta: { title: '收货地址', requiresAuth: true }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/web/LoginPage.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/web/RegisterPage.vue'),
    meta: { title: '注册' }
  }
]

// 后台路由
const adminRoutes = [
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/admin/AdminLoginPage.vue'),
    meta: { title: '管理员登录' }
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    redirect: '/admin/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('@/views/admin/DashboardPage.vue'),
        meta: { title: '仪表盘', roles: ['admin'] }
      },
      {
        path: 'product',
        name: 'AdminProduct',
        component: () => import('@/views/admin/ProductManagePage.vue'),
        meta: { title: '商品管理', roles: ['admin'] }
      },
      {
        path: 'order',
        name: 'AdminOrder',
        component: () => import('@/views/admin/OrderManagePage.vue'),
        meta: { title: '订单管理', roles: ['admin'] }
      },
      {
        path: 'user',
        name: 'AdminUser',
        component: () => import('@/views/admin/UserManagePage.vue'),
        meta: { title: '用户管理', roles: ['admin'] }
      },
      {
        path: 'farmer',
        name: 'AdminFarmer',
        component: () => import('@/views/admin/FarmerManagePage.vue'),
        meta: { title: '农户管理', roles: ['admin'] }
      },
      {
        path: 'category',
        name: 'AdminCategory',
        component: () => import('@/views/admin/CategoryManagePage.vue'),
        meta: { title: '分类管理', roles: ['admin'] }
      },
      {
        path: 'review',
        name: 'AdminReview',
        component: () => import('@/views/admin/ReviewManagePage.vue'),
        meta: { title: '评价管理', roles: ['admin'] }
      },
      {
        path: 'banner',
        name: 'AdminBanner',
        component: () => import('@/views/admin/BannerManagePage.vue'),
        meta: { title: '轮播图管理', roles: ['admin'] }
      },
      {
        path: 'llm',
        name: 'AdminLLM',
        component: () => import('@/views/admin/LLMConfigPage.vue'),
        meta: { title: 'LLM 导购配置', roles: ['admin'] }
      },
      {
        path: 'trace',
        name: 'AdminTrace',
        component: () => import('@/views/admin/TraceManagePage.vue'),
        meta: { title: '溯源管理', roles: ['admin'] }
      },
      {
        path: 'settings',
        name: 'AdminSettings',
        component: () => import('@/views/admin/SystemSettingsPage.vue'),
        meta: { title: '系统设置', roles: ['admin'] }
      }
    ]
  }
]

const routes = [
  ...webRoutes,
  ...adminRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundPage.vue'),
    meta: { title: '404' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// ----- 路由守卫 -----
router.beforeEach((to, _from, next) => {
  // 设置页面标题
  document.title = `${to.meta.title || ''} — 乡村振兴助农商城`

  // 登录鉴权
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next({ path: '/login', query: { redirect: to.fullPath } })
    return
  }

  // 角色权限校验
  const roles = to.meta.roles
  if (roles && roles.length > 0) {
    const userInfo = localStorage.getItem('userInfo')
    if (!userInfo) {
      next('/admin/login')
      return
    }
    const role = JSON.parse(userInfo).role
    if (!roles.includes(role)) {
      next('/admin/login')
      return
    }
  }

  next()
})

router.afterEach((_to) => {
  // 全局后置钩子（可埋点等）
})

export default router
