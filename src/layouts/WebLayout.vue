<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { useAppStore } from '@/stores/app'
import { useTheme } from '@/composables/useTheme'
import { useResponsive } from '@/composables/usePage'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const cartStore = useCartStore()
const appStore = useAppStore()
const { isDark, toggle: toggleTheme } = useTheme()
const { isMobile } = useResponsive()

const searchKeyword = ref('')
const drawerVisible = ref(false)

function handleSearch() {
  if (searchKeyword.value.trim()) {
    router.push({ name: 'Search', query: { keyword: searchKeyword.value } })
  }
}

function goCart() {
  if (userStore.isLoggedIn) {
    router.push('/cart')
  } else {
    router.push('/login?redirect=/cart')
  }
}

function goLogin() {
  router.push('/login')
}

function logout() {
  userStore.logout()
  router.push('/')
}

const isHome = ref(route.path === '/')
watch(
  () => route.path,
  (path) => {
    isHome.value = path === '/'
  }
)
</script>


<template>
  <div class="web-layout">
    <header class="web-header" :class="{ 'header-transparent': isHome }">
      <div class="header-inner">
        <div class="logo" @click="router.push('/')">
          <span class="logo-icon">🌵</span>
          <span class="logo-text">助农商城</span>
        </div>
        <div class="search-bar" v-if="!isMobile">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索农产品…"
            clearable
            @keyup.enter="handleSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
        </div>
        <div class="header-actions">
          <el-button text :icon="isDark ? 'Sunny' : 'Moon'" @click="toggleTheme" />
          <el-badge :value="cartStore.totalCount" :hidden="cartStore.totalCount === 0">
            <el-button text icon="ShoppingCart" @click="goCart" />
          </el-badge>
          <template v-if="userStore.isLoggedIn">
            <el-dropdown trigger="click">
              <span class="user-info">
                <el-avatar :size="32" :src="userStore.avatar">
                  {{ userStore.nickname?.charAt(0) }}
                </el-avatar>
                <span class="nickname hide-mobile">{{ userStore.nickname }}</span>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="router.push('/user')">个人中心</el-dropdown-item>
                  <el-dropdown-item @click="router.push('/order/list')">我的订单</el-dropdown-item>
                  <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <template v-else>
            <el-button text @click="goLogin">登录</el-button>
            <el-button type="primary" @click="router.push('/register')">注册</el-button>
          </template>
          <el-button class="show-mobile" text icon="Menu" @click="drawerVisible = true" />
        </div>
      </div>
    </header>
    <div class="mobile-search show-mobile" v-if="isMobile">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索农产品…"
        clearable
        @keyup.enter="handleSearch"
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
    </div>
    <main class="web-main">
      <router-view v-slot="{ Component, route: r }">
        <keep-alive :include="['Home', 'OrderList']">
          <component :is="Component" :key="r.path" />
        </keep-alive>
      </router-view>
    </main>
    <footer class="web-footer">
      <div class="footer-inner">
        <div class="footer-links">
          <a href="#">关于我们</a>
          <a href="#">联系客服</a>
          <a href="#">隐私政策</a>
          <a href="#">帮助中心</a>
        </div>
        <p class="footer-copyright">© 2026 乡村振兴助农商城 · 连接城乡，助力三农</p>
      </div>
    </footer>
    <el-drawer v-model="drawerVisible" direction="ltr" size="75%" title="🌵 助农商城">
      <el-menu
        :default-active="route.path"
        @select="(index) => { router.push(index); drawerVisible = false }"
      >
        <el-menu-item index="/">首页</el-menu-item>
        <el-menu-item index="/assistant">智能导购</el-menu-item>
        <el-menu-item index="/cart">购物车</el-menu-item>
        <el-menu-item index="/order/list">我的订单</el-menu-item>
        <el-menu-item index="/user">个人中心</el-menu-item>
      </el-menu>
    </el-drawer>
  </div>
</template>
<style lang="scss" scoped>
.web-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.web-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-white);
  border-bottom: 1px solid var(--border-light);
  transition: all 0.3s;

  &.header-transparent {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    background: transparent;
    border-bottom: none;

    .logo-text { color: #fff; }
    :deep(.el-button--text) { color: #fff; }
    :deep(.el-input__wrapper) {
      background: rgba(255,255,255,0.9);
    }
  }
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 24px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  flex-shrink: 0;

  .logo-icon { font-size: 28px; }
  .logo-text {
    font-size: 20px;
    font-weight: 700;
    color: var(--primary-dark);
  }
}

.search-bar {
  flex: 1;
  max-width: 500px;
  display: flex;
  gap: 8px;

  :deep(.el-input) { flex: 1; }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.mobile-search {
  padding: 8px 16px;
  background: var(--bg-white);
}

.web-main {
  flex: 1;
}

.web-footer {
  background: var(--bg-page);
  padding: 32px 0;
  margin-top: 48px;

  .footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    text-align: center;
    padding: 0 16px;
  }

  .footer-links {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-bottom: 12px;

    a {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 14px;

      &:hover { color: var(--primary-color); }
    }
  }

  .footer-copyright {
    color: var(--text-placeholder);
    font-size: 13px;
  }
}
</style>

