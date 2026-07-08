<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useAppStore } from '@/stores/app'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const appStore = useAppStore()
const { isDark, toggle: toggleTheme } = useTheme()

const menuList = [
  { path: '/admin/dashboard', icon: 'DataLine', label: '仪表盘' },
  { path: '/admin/product', icon: 'Goods', label: '商品管理' },
  { path: '/admin/order', icon: 'List', label: '订单管理' },
  { path: '/admin/user', icon: 'User', label: '用户管理' },
  { path: '/admin/farmer', icon: 'UserFilled', label: '农户管理' },
  { path: '/admin/category', icon: 'Menu', label: '分类管理' },
  { path: '/admin/review', icon: 'ChatDotSquare', label: '评价管理' },
  { path: '/admin/banner', icon: 'Picture', label: '轮播图管理' },
  { path: '/admin/llm', icon: 'MagicStick', label: 'LLM 配置' },
  { path: '/admin/trace', icon: 'Connection', label: '溯源管理' },
  { path: '/admin/settings', icon: 'Setting', label: '系统设置' }
]

function logout() {
  userStore.logout()
  router.push('/admin/login')
}
</script>

<template>
  <el-container class="admin-layout">
    <!-- 侧边栏 -->
    <el-aside
      :width="appStore.sidebarCollapsed ? '64px' : '220px'"
      class="admin-sidebar"
    >
      <div class="sidebar-header" @click="router.push('/admin/dashboard')">
        <span class="logo-icon">🌾</span>
        <span v-show="!appStore.sidebarCollapsed" class="logo-text">助农后台</span>
      </div>

      <el-menu
        :default-active="route.path"
        :collapse="appStore.sidebarCollapsed"
        :router="true"
        class="sidebar-menu"
      >
        <el-menu-item
          v-for="item in menuList"
          :key="item.path"
          :index="item.path"
        >
          <el-icon><component :is="item.icon" /></el-icon>
          <template #title>{{ item.label }}</template>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <!-- 顶部栏 -->
      <el-header class="admin-header">
        <div class="header-left">
          <el-button
            text
            :icon="appStore.sidebarCollapsed ? 'Expand' : 'Fold'"
            @click="appStore.toggleSidebar()"
          />
          <el-breadcrumb>
            <el-breadcrumb-item :to="{ path: '/admin/dashboard' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>{{ route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="header-right">
          <el-button text :icon="isDark ? 'Sunny' : 'Moon'" @click="toggleTheme" />
          <el-dropdown trigger="click">
            <span class="user-trigger">
              <el-avatar :size="28" :src="userStore.avatar">
                {{ userStore.nickname?.charAt(0) || 'A' }}
              </el-avatar>
              <span class="username">{{ userStore.nickname || '管理员' }}</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="router.push('/')">返回前台</el-dropdown-item>
                <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主体区域 -->
      <el-main class="admin-main">
        <router-view v-slot="{ Component }">
          <keep-alive>
            <component :is="Component" />
          </keep-alive>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.admin-layout {
  height: 100vh;
}

.admin-sidebar {
  background: var(--bg-white);
  border-right: 1px solid var(--border-color);
  transition: width 0.3s;
  overflow: hidden;

  .sidebar-header {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    border-bottom: 1px solid var(--border-color);

    .logo-icon { font-size: 28px; }
    .logo-text {
      font-size: 18px;
      font-weight: 700;
      color: var(--primary-dark);
      white-space: nowrap;
    }
  }

  .sidebar-menu {
    border-right: none;
  }
}

.admin-header {
  height: 60px;
  background: var(--bg-white);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .user-trigger {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  .username {
    font-size: 14px;
    color: var(--text-color);
  }
}

.admin-main {
  background: var(--bg-page);
  padding: 20px;
  overflow-y: auto;
}
</style>
