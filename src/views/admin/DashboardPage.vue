<script setup>
import { ref, onMounted } from 'vue'
import { formatPrice } from '@/utils'

const loading = ref(true)
const stats = ref({
  todayOrderCount: 128,
  todaySales: 28560,
  totalUsers: 36800,
  totalProducts: 1250,
  weeklySales: [28500, 31200, 29800, 35600, 33400, 38900, 36500],
  topProducts: [
    { name: '有机高山绿茶', sales: 568, amount: 56800 },
    { name: '农家土鸡蛋 30枚', sales: 432, amount: 21600 },
    { name: '四川丑苹果 5斤', sales: 398, amount: 15920 },
    { name: '手工红薯粉条', sales: 356, amount: 10680 },
    { name: '野生松茸干货', sales: 289, amount: 28900 },
  ]
})

onMounted(() => {
  // 模拟加载
  setTimeout(() => { loading.value = false }, 300)
})
</script>

<template>
  <div v-loading="loading" class="dashboard-page">
    <!-- 统计卡片 -->
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background: #fef3c7">
          <el-icon :size="24" color="#f59e0b"><List /></el-icon>
        </div>
        <div class="stat-info">
          <p>今日订单</p>
          <h3>{{ stats.todayOrderCount }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #d1fae5">
          <el-icon :size="24" color="#22c55e"><Coin /></el-icon>
        </div>
        <div class="stat-info">
          <p>今日销售额</p>
          <h3>{{ formatPrice(stats.todaySales) }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #dbeafe">
          <el-icon :size="24" color="#3b82f6"><User /></el-icon>
        </div>
        <div class="stat-info">
          <p>用户总数</p>
          <h3>{{ stats.totalUsers.toLocaleString() }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #fce7f3">
          <el-icon :size="24" color="#ec4899"><Goods /></el-icon>
        </div>
        <div class="stat-info">
          <p>商品总数</p>
          <h3>{{ stats.totalProducts.toLocaleString() }}</h3>
        </div>
      </div>
    </div>

    <div class="dashboard-grid">
      <!-- 销售趋势 -->
      <div class="chart-card">
        <h3>本周销售趋势</h3>
        <div class="chart-placeholder">
          <div
            v-for="(sale, i) in stats.weeklySales"
            :key="i"
            class="bar-item"
          >
            <div
              class="bar"
              :style="{ height: (sale / Math.max(...stats.weeklySales)) * 200 + 'px' }"
            />
            <span class="bar-label">周{{ ['一','二','三','四','五','六','日'][i] }}</span>
          </div>
        </div>
      </div>

      <!-- 热门商品排行 -->
      <div class="chart-card">
        <h3>热门商品排行</h3>
        <div class="rank-list">
          <div v-for="(p, i) in stats.topProducts" :key="i" class="rank-item">
            <span class="rank-num" :class="{ top: i < 3 }">{{ i + 1 }}</span>
            <span class="rank-name text-ellipsis">{{ p.name }}</span>
            <span class="rank-sales">{{ p.sales }} 单</span>
            <span class="rank-amount">{{ formatPrice(p.amount) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dashboard-page {
  h2 { margin: 0 0 20px; font-size: 20px; }
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { grid-template-columns: 1fr; }
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: var(--bg-white);
  border-radius: var(--radius-md);
  padding: 20px;

  .stat-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .stat-info {
    p { margin: 0; color: var(--text-secondary); font-size: 13px; }
    h3 { margin: 4px 0 0; font-size: 24px; color: var(--text-color); }
  }
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 1024px) { grid-template-columns: 1fr; }
}

.chart-card {
  background: var(--bg-white);
  border-radius: var(--radius-md);
  padding: 20px;

  h3 { margin: 0 0 16px; font-size: 16px; }
}

.chart-placeholder {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 240px;
  padding-top: 20px;

  .bar-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .bar {
    width: 32px;
    background: linear-gradient(to top, #22c55e, #86efac);
    border-radius: 4px 4px 0 0;
    transition: height 0.5s;
    min-height: 4px;
  }

  .bar-label {
    font-size: 12px;
    color: var(--text-secondary);
  }
}

.rank-list {
  .rank-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--border-light);

    &:last-child { border-bottom: none; }
  }

  .rank-num {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 13px;
    font-weight: 600;
    background: var(--bg-color);

    &.top {
      background: var(--primary-color);
      color: #fff;
    }
  }

  .rank-name { flex: 1; font-size: 14px; }
  .rank-sales { color: var(--text-secondary); font-size: 13px; min-width: 60px; }
  .rank-amount { color: var(--danger-color); font-weight: 600; font-size: 14px; min-width: 80px; text-align: right; }
}
</style>
