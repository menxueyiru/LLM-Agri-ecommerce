<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { ElMessage } from 'element-plus'
import { formatPrice } from '@/utils'
import AddressSelector from '@/components/business/AddressSelector.vue'

const router = useRouter()
const cartStore = useCartStore()

const selectedAddressId = ref(null)
const remark = ref('')

const addresses = ref([
 { id: 1, name: '张三', phone: '138****8888', province: '四川省', city: '成都市', district: '武侯区', detail: '天府大道中段 1 号', isDefault: true },
 { id: 2, name: '李四', phone: '139****9999', province: '四川省', city: '绵阳市', district: '涪城区', detail: '科创园区 88 号', isDefault: false }
])

function submitOrder() {
 if (!selectedAddressId.value) {
 ElMessage.warning('请选择收货地址')
 return
 }
 ElMessage.success('订单提交成功！')
 cartStore.clearChecked()
 router.push('/order/list')
}
</script>
<template>
  <div class="order-confirm-page">
    <h2>确认订单</h2>
    <section class="section">
      <h3>收货地址</h3>
      <AddressSelector :addresses="addresses" v-model="selectedAddressId" @add="showAddressEditor = true" />
    </section>
    <section class="section">
      <h3>商品列表</h3>
      <div v-for="item in cartStore.items" :key="item.productId" class="order-item">
        <span>{{ item.productName }} x {{ item.quantity }}</span>
        <span>￥{{ formatPrice(item.price * item.quantity) }}</span>
      </div>
    </section>
    <section class="section">
      <h3>备注</h3>
      <el-input v-model="remark" placeholder="备注信息" />
    </section>
    <div class="total-bar">
      <span>合计：￥{{ formatPrice(cartStore.totalAmount) }}</span>
      <el-button type="primary" @click="submitOrder">提交订单</el-button>
    </div>
  </div>
</template>
<style scoped>
.order-confirm-page { max-width: 800px; margin: 0 auto; padding: 16px; }
.order-confirm-page h2 { font-size: 20px; margin-bottom: 16px; }
.section { margin-bottom: 24px; }
.section h3 { font-size: 16px; margin-bottom: 12px; color: var(--text-color); }
.order-item { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; }
.total-bar { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-top: 1px solid var(--border-color); font-size: 18px; font-weight: 600; }
</style>
