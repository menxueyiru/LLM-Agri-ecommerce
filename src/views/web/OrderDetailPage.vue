<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { formatPrice, formatDate, orderStatusMap } from '@/utils'
import OrderSteps from '@/components/business/OrderSteps.vue'

const route = useRoute()
const router = useRouter()

const order = ref(null)
const loading = ref(false)
const traces = ref([])

onMounted(() => {
 loading.value = true
 setTimeout(() => {
 order.value = {
 id: Number(route.params.id),
 orderNo: `ORD202600000${route.params.id}`,
 status: 'pending_ship',
 items: [
 { productId: 1, productName: '\u6709\u673a\u9ad8\u5c71\u7eff\u8336', productImage: '', price: 128, quantity: 2, spec: '500g \u888b' },
 ],
 totalAmount: 256,
 actualAmount: 256,
 freight: 0,
 address: { id: 1, name: '张三', phone: '138****8888', province: '四川�', city: '成都�', district: '武侯�', detail: '天府大道1�', isDefault: true },
 express: '',
 remark: '请轻拿轻�',
 createdAt: '2026-06-15T10:30:00',
 paidAt: '2026-06-15T10:32:00',
 shippedAt: '',
 receivedAt: ''
 }
 traces.value = [
 { time: '2026-06-15 10:32', desc: '支付成功' },
 { time: '2026-06-15 10:30', desc: '订单已提�' },
 ]
 loading.value = false
 }, 300)
})
</script>
<template>
  <div class="order-detail-page">
    <h2>订单详情</h2>
    <OrderSteps v-if="order" :status="order.status" />
    <div v-if="order" class="order-info">
      <p>订单号：{{ order.orderNo }}</p>
      <p>订单状态：{{ orderStatusMap[order.status] || order.status }}</p>
      <p>创建时间：{{ formatDate(order.createdAt) }}</p>
      <p>实际支付：￥{{ formatPrice(order.actualAmount) }}</p>
    </div>
    <div v-if="order" class="order-items">
      <div v-for="item in order.items" :key="item.productId" class="item-row">
        <span>{{ item.productName }} x {{ item.quantity }}</span>
        <span>￥{{ formatPrice(item.price) }}</span>
      </div>
    </div>
    <div class="actions">
      <el-button @click="router.push('/orders')">返回订单列表</el-button>
    </div>
  </div>
</template>
<style scoped>
.order-detail-page { max-width: 800px; margin: 0 auto; padding: 16px; }
.order-detail-page h2 { font-size: 20px; margin-bottom: 16px; }
.order-info { background: var(--bg-white); border-radius: var(--radius-base); padding: 16px; margin: 16px 0; }
.order-info p { margin: 4px 0; font-size: 14px; color: var(--text-regular); }
.order-items { background: var(--bg-white); border-radius: var(--radius-base); padding: 16px; }
.item-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; border-bottom: 1px solid var(--border-light); }
.actions { margin-top: 16px; }
</style>
