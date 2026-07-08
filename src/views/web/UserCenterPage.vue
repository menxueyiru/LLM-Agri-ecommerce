<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { formatDate } from '@/utils'

const router = useRouter()
const userStore = useUserStore()

const menuItems = [
  { icon: 'List', label: '我的订单', path: '/order/list', desc: '查看全部订单' },
  { icon: 'Star', label: '我的收藏', path: '#', desc: '收藏的商品' },
  { icon: 'Clock', label: '浏览足迹', path: '#', desc: '最近浏览' },
  { icon: 'Location', label: '收货地址', path: '/user/address', desc: '管理地址' },
  { icon: 'Setting', label: '账号设置', path: '#', desc: '个人信息' },
]
</script>

<template>
  <div class="user-center-page">
    <div class="page-container">
      <!-- 用户信息卡片 -->
      <div class="user-card">
        <el-avatar :size="72" :src="userStore.avatar">
          {{ userStore.nickname?.charAt(0) || 'U' }}
        </el-avatar>
        <div class="user-detail">
          <h2>{{ userStore.nickname || '用户' }}</h2>
          <p class="user-phone" v-if="userStore.userInfo?.phone">{{ userStore.userInfo.phone }}</p>
        </div>
        <el-button text @click="userStore.logout()">退出登录</el-button>
      </div>

      <!-- 订单快捷入口 -->
      <div class="order-quick">
        <div
          v-for="(tab, i) in ['待付款', '待发货', '待收货', '已完成']"
          :key="i"
          class="quick-item"
          @click="router.push('/order/list')"
        >
          <el-icon :size="24" :color="['#f59e0b', '#3b82f6', '#22c55e', '#6b7280'][i]"><List /></el-icon>
          <span>{{ tab }}</span>
        </div>
      </div>

      <!-- 功能菜单 -->
      <div class="menu-list">
        <div
          v-for="item in menuItems"
          :key="item.label"
          class="menu-item"
          @click="item.path.startsWith('/') ? router.push(item.path) : null"
        >
          <div class="menu-left">
            <el-icon :size="20"><component :is="item.icon" /></el-icon>
            <div>
              <span class="menu-label">{{ item.label }}</span>
              <span class="menu-desc">{{ item.desc }}</span>
            </div>
          </div>
          <el-icon><ArrowRight /></el-icon>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.user-center-page {
  padding-top: 24px;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
  border-radius: var(--radius-md);
  padding: 24px;
  color: #fff;
  margin-bottom: 16px;

  .user-detail {
    flex: 1;
    h2 { margin: 0; font-size: 20px; }
    .user-phone { margin: 4px 0 0; font-size: 14px; opacity: 0.9; }
  }
}

.order-quick {
  display: flex;
  justify-content: space-around;
  background: var(--bg-white);
  border-radius: var(--radius-md);
  padding: 16px;
  margin-bottom: 16px;

  .quick-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    font-size: 13px;
    color: var(--text-color);
  }
}

.menu-list {
  background: var(--bg-white);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  cursor: pointer;
  border-bottom: 1px solid var(--border-light);
  transition: background 0.2s;

  &:hover { background: var(--bg-color); }
  &:last-child { border-bottom: none; }

  .menu-left {
    display: flex;
    align-items: center;
    gap: 12px;

    .menu-label { display: block; font-size: 14px; color: var(--text-color); }
    .menu-desc { display: block; font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
  }
}
</style>
