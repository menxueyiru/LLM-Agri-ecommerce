<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { formatPrice, formatDate, orderStatusMap } from '@/utils'
const router = useRouter()

const activeStatus = ref('all')
const orders = ref([])
const loading = ref(false)

const statusTabs = [
 { key: 'all', label: '全部' },
 { key: 'pending_pay', label: '待付款' },
 { key: 'pending_ship', label: '待发货' },
 { key: 'pending_receive', label: '待收货' },
 { key: 'completed', label: '已完成' },
]

onMounted(() => {
 loadOrders()
})

function loadOrders() {
 loading.value = true
 setTimeout(() => {
 orders.value = Array.from({ length: 5 }, (_, i) => ({
 id: i + 1,
 orderNo: `ORD2026${String(i + 1).padStart(6, '0')}`,
 status: ['pending_pay', 'pending_ship', 'pending_receive', 'completed', 'cancelled'][i % 5],
 items: [
 {
 productId: i + 1,
 productName: `农产品 ${i + 1}`,
 productImage: '',
 price: 19.9 + i * 10,
 quantity: i + 1,
 spec: ''
 }
 ],
 totalAmount: (19.9 + i * 10) * (i + 1),
 actualAmount: (19.9 + i * 10) * (i + 1),
 freight: 0,
 address: { id: 1, name: '张三', phone: '138****8888', province: '四川', city: '成都', district: '武侯区', detail: '天府大道1号', isDefault: true },
 express: '',
 remark: '',
 createdAt: `2026-06-${10 + i}T10:00:00`,
 paidAt: '',
 shippedAt: '',
 receivedAt: '',
 }))
 loading.value = false
 }, 300)
}
</script>
<template>
  <div class="order-list-page">
    <h2>我的订单</h2>
    <el-tabs v-model="activeStatus">
      <el-tab-pane v-for="tab in statusTabs" :key="tab.key" :label="tab.label" :name="tab.key" />
    </el-tabs>
    <div v-if="loading" class="loading"><el-icon class="is-loading"><Loading /></el-icon></div>
    <div v-for="order in orders" :key="order.id" class="order-card" @click="router.push('/order/' + order.id)">
      <div class="order-header">
        <span>订单号：{{ order.orderNo }}</span>
        <el-tag :type="order.status === 'completed' ? 'success' : order.status === 'cancelled' ? 'danger' : 'warning'">{{ orderStatusMap[order.status] || order.status }}</el-tag>
      </div>
      <div v-for="item in order.items" :key="item.productId" class="order-item">
        <span>{{ item.productName }} x {{ item.quantity }}</span>
        <span>￥{{ formatPrice(item.price) }}</span>
      </div>
      <div class="order-footer">
        <span>合计：￥{{ formatPrice(order.actualAmount) }}</span>
        <span>{{ formatDate(order.createdAt) }}</span>
      </div>
    </div>
  </div>
</template>
<style scoped>
.order-list-page { max-width: 800px; margin: 0 auto; padding: 16px; }
.order-list-page h2 { font-size: 20px; margin-bottom: 16px; }
.loading { text-align: center; padding: 40px; font-size: 24px; }
.order-card { background: var(--bg-white); border-radius: var(--radius-base); padding: 16px; margin-bottom: 12px; cursor: pointer; box-shadow: var(--shadow-sm); }
.order-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.order-item { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; border-bottom: 1px solid var(--border-light); }
.order-footer { display: flex; justify-content: space-between; margin-top: 12px; font-size: 14px; color: var(--text-secondary); }
</style>
