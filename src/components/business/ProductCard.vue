<script setup>
import { useRouter } from 'vue-router'
import { formatPrice } from '@/utils'
const props = defineProps({
 product: { type: null, required: true },
 size: { type: null, default: undefined }
 })

const router = useRouter()

function goDetail() {
 router.push(`/product/${props.product.id}`)
}
</script>
<template>
  <div class="product-card" :class="size" @click="goDetail">
    <div class="image-wrap">
      <el-image :src="product.images?.[0] || ''" fit="cover" />
    </div>
    <div class="info">
      <h4 class="name">{{ product.name }}</h4>
      <p class="price">
        <span class="current">￥{{ formatPrice(product.price) }}</span>
        <span v-if="product.originalPrice" class="original">￥{{ formatPrice(product.originalPrice) }}</span>
      </p>
    </div>
  </div>
</template>
<style scoped>
.product-card { background: var(--gradient-card); border-radius: var(--radius-md); overflow: hidden; cursor: pointer; transition: all 0.3s; border: 1px solid var(--border-light); }
.product-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.1); border-color: var(--primary-light); }
.product-card .image-wrap { width: 100%; aspect-ratio: 1; overflow: hidden; background: var(--bg-page); }
.product-card .image-wrap .el-image { width: 100%; height: 100%; transition: transform 0.5s; }
.product-card:hover .image-wrap .el-image { transform: scale(1.1); }
.product-card .info { padding: 14px; }
.product-card .name { font-size: 14px; font-weight: 600; color: var(--text-color); margin: 0 0 10px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.product-card .price { margin: 0; display: flex; align-items: center; gap: 8px; }
.product-card .current { font-size: 20px; font-weight: 700; color: var(--danger-color); }
.product-card .original { font-size: 12px; color: var(--text-placeholder); text-decoration: line-through; }
.product-card.sm .info { padding: 10px; }
.product-card.sm .name { font-size: 12px; }
.product-card.sm .current { font-size: 16px; }
.product-card.lg .info { padding: 18px; }
.product-card.lg .name { font-size: 16px; }
.product-card.lg .current { font-size: 24px; }
</style>