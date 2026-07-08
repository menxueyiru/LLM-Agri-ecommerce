<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { ElMessage } from 'element-plus'
import { formatPrice, formatDate } from '@/utils'
import TraceTimeline from '@/components/business/TraceTimeline.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref(null)
const reviews = ref([])
const quantity = ref(1)
const selectedSpec = ref('')
const loading = ref(true)
const activeImage = ref(0)

onMounted(async () => {
 // 模拟数据
 loading.value = true
 setTimeout(() => {
 product.value = {
 id: Number(route.params.id),
 name: '\u6709\u673a\u9ad8\u5c71\u7eff\u8336 2026 \u5e74\u6625\u8336',
 subtitle: '产地直发 · 无农�· 手工采摘',
 images: [],
 price: 128,
 originalPrice: 168,
 sales: 2560,
 stock: 500,
 categoryId: 1,
 categoryName: '茶叶',
 tags: ['有机', '春茶', '高山'],
 specs: [{ name: '\u89c4\u683c', values: ['250g \u888b', '500g \u888b', '1000g \u888b'] }],
 detail: '<p>产自四川峨眉山海�1200 米高山茶园，坚持传统手工采摘，无农药残留�/p>',
 farmerId: 1,
 farmerName: '\u5f20\u5927\u7239',
 origin: '四川·峨眉�',
 traceInfo: {
 batchNo: 'TR2026001',
 origin: '四川省峨眉山市黄湾乡',
 farmer: '张大�',
 plantingDate: '2025-03-15',
 harvestDate: '2026-04-02',
 certifications: ['有机认证', '绿色食品'],
 timeline: [
 { date: '2025-03-15', title: '播种', description: '选用有机种子进行播种', images: [] },
 { date: '2025-06-20', title: '施肥', description: '施加有机农家�', images: [] },
 { date: '2026-04-02', title: '采摘', description: '手工采摘一芽一�', images: [] },
 ]
 },
 status: { isOnSale: true, isAuditing: false },
 rating: 4.8,
 reviewCount: 328,
 isNew: true,
 isHot: true,
 createdAt: ''
 }
 reviews.value = [
 { id: 1, productId: product.value.id, userId: 1, userName: '�**', userAvatar: '', rating: 5, content: '茶叶清香扑鼻，口感很好，已经第二次购买了�', images: [], reply: '', createdAt: '2026-06-15' },
 { id: 2, productId: product.value.id, userId: 2, userName: '�**', userAvatar: '', rating: 4, content: '包装很好，送人也合�', images: [], reply: '感谢您的支持�', createdAt: '2026-06-10' },
 ]
 loading.value = false
 }, 300)
})

function addToCart() {
 if (!product.value) return
 cartStore.addItem({
 id: Date.now(),
 productId: product.value.id,
 productName: product.value.name,
 productImage: product.value.images[0] || '',
 price: product.value.price,
 quantity: quantity.value,
 spec: selectedSpec.value,
 stock: product.value.stock,
 checked: true
 })
 ElMessage.success('已加入购物车')
}

function buyNow() {
 addToCart()
 router.push('/order/confirm')
}
</script>
<template>
  <div class="product-detail-page">
    <div class="product-images">
      <el-image :src="product.images?.[activeImage] || ''" fit="contain" />
      <div class="thumbnails">
        <img v-for="(img, idx) in product.images" :key="idx" :src="img" @click="activeImage = idx" :class="{ active: idx === activeImage }" />
      </div>
    </div>
    <div class="product-info">
      <h2>{{ product.name }}</h2>
      <p class="price">￥{{ formatPrice(product.price) }}</p>
      <p class="meta">已售 {{ product.sales }} �| 库存 {{ product.stock }}</p>
      <TraceTimeline v-if="product.traceInfo?.timeline" :events="product.traceInfo.timeline" />
      <el-button type="primary" @click="buyNow">立即购买</el-button>
      <el-button @click="addToCart">加入购物车</el-button>
    </div>
  </div>
</template>
<style scoped>
.product-detail-page { max-width: 1000px; margin: 0 auto; padding: 16px; display: flex; gap: 32px; }
.product-images { flex: 1; }
.product-images .el-image { width: 100%; border-radius: var(--radius-base); }
.thumbnails { display: flex; gap: 8px; margin-top: 12px; }
.thumbnails img { width: 64px; height: 64px; object-fit: cover; border-radius: var(--radius-sm); cursor: pointer; border: 2px solid transparent; }
.thumbnails img.active { border-color: var(--primary-color); }
.product-info { flex: 1; }
.product-info h2 { font-size: 24px; margin: 0 0 12px; }
.product-info .price { font-size: 28px; font-weight: 700; color: var(--danger-color); }
.product-info .meta { font-size: 14px; color: var(--text-secondary); margin: 8px 0 16px; }
@media (max-width: 768px) { .product-detail-page { flex-direction: column; } }
</style>
