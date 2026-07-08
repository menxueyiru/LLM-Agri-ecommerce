<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '@/components/business/ProductCard.vue'
import { formatPrice } from '@/utils'

const route = useRoute()
const router = useRouter()

const categories = ref([])
const currentCategory = ref(null)
const products = ref([])
const loading = ref(false)
const sortBy = ref('sales')

onMounted(async () => {
 categories.value = [
 { id: 1, name: '新鲜水果', icon: '🍎', parentId: null, children: [], sort: 1, productCount: 0 },
 { id: 2, name: '有机蔬菜', icon: '🥬', parentId: null, children: [], sort: 2, productCount: 0 },
 { id: 3, name: '五谷杂粮', icon: '🌾', parentId: null, children: [], sort: 3, productCount: 0 },
 ]
 loadProducts()
})

function loadProducts() {
 const id = Number(route.params.id)
 currentCategory.value = categories.value.find((c) => c.id === id) || null
 loading.value = true
 // 模拟数据
 setTimeout(() => {
 products.value = Array.from({ length: 12 }, (_, i) => ({
 id: i + 1,
 name: `${currentCategory.value?.name || '商品'} ${i + 1}`,
 subtitle: '',
 images: [],
 price: 19.9 + i * 5,
 originalPrice: 29.9 + i * 5,
 sales: 500 - i * 20,
 stock: 200,
 categoryId: id,
 categoryName: currentCategory.value?.name || '',
 tags: [],
 specs: [],
 detail: '',
 farmerId: 1,
 farmerName: '',
 origin: '四川·成都',
 traceInfo: { batchNo: '', origin: '', farmer: '', plantingDate: '', harvestDate: '', certifications: [], timeline: [] },
 status: { isOnSale: true, isAuditing: false },
 rating: 4.5,
 reviewCount: 100 - i * 5,
 isNew: i < 3,
 isHot: i < 5,
 createdAt: ''
 }))
 loading.value = false
 }, 300)
}
</script>
<template>
  <div class="category-page">
    <div class="sidebar">
      <div v-for="cat in categories" :key="cat.id" class="category-item" :class="{ active: cat.id === currentCat }" @click="currentCat = cat.id">
        <span>{{ cat.name }}</span>
      </div>
    </div>
    <div class="product-list">
      <ProductCard v-for="p in products" :key="p.id" :product="p" size="md" />
    </div>
  </div>
</template>
<style scoped>
.category-page { display: flex; gap: 16px; padding: 16px; max-width: 1200px; margin: 0 auto; }
.category-page .sidebar { width: 180px; flex-shrink: 0; }
.category-item { padding: 12px 16px; cursor: pointer; border-radius: var(--radius-base); transition: all 0.2s; margin-bottom: 4px; }
.category-item:hover { background: var(--primary-bg); }
.category-item.active { background: var(--primary-color); color: #fff; font-weight: 600; }
.product-list { flex: 1; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
</style>
