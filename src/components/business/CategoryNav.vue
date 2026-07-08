<script setup>
import { useRouter } from 'vue-router'
defineProps({
 categories: { type: Array, required: true }
 })

const router = useRouter()

function goCategory(id) {
 router.push(`/category/${id}`)
}
</script>
<template>
  <div class="category-nav">
    <div v-for="cat in categories" :key="cat.id" class="category-item" @click="goCategory(cat.id)">
      <el-icon v-if="cat.icon"><component :is="cat.icon" /></el-icon>
      <span>{{ cat.name }}</span>
    </div>
  </div>
</template>
<style scoped>
.category-nav { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 12px; }
.category-item { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 12px; background: var(--gradient-card); border-radius: var(--radius-base); cursor: pointer; transition: all 0.3s; border: 1px solid var(--border-light); }
.category-item:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(34,197,94,0.12); border-color: var(--primary-light); }
.category-item .el-icon { font-size: 28px; }
.category-item span { font-size: 13px; color: var(--text-secondary); font-weight: 500; }
</style>