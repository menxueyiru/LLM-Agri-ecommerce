<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '@/components/business/ProductCard.vue'

const route = useRoute()
const router = useRouter()

const keyword = ref('')
const products = ref([])
const sortBy = ref('default')
const priceRange = ref('')

function handleSearch() {
  // mock search
  products.value = []
}
</script>

<template>
  <div class="search-page">
    <div class="search-bar">
      <el-input v-model="keyword" placeholder="搜索商品" @keydown.enter="handleSearch">
        <template #append>
          <el-button @click="handleSearch">搜索</el-button>
        </template>
      </el-input>
    </div>
    <div class="filters">
      <el-select v-model="sortBy" placeholder="排序">
        <el-option label="综合" value="default" />
        <el-option label="销量" value="sales" />
        <el-option label="价格从低到高" value="price_asc" />
        <el-option label="价格从高到低" value="price_desc" />
      </el-select>
    </div>
    <div class="product-list">
      <ProductCard v-for="p in products" :key="p.id" :product="p" size="md" />
    </div>
  </div>
</template>

<style scoped>
.search-page { max-width: 1200px; margin: 0 auto; padding: 16px; }
.search-bar { margin-bottom: 16px; }
.filters { display: flex; gap: 12px; margin-bottom: 16px; align-items: center; }
.product-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
</style>
