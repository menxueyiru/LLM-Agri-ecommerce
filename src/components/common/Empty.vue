<script setup>
defineProps({
 description: { type: String, default: undefined },
 image: { type: String, default: undefined }
 })
</script>
<template>
  <div class="empty-state">
    <el-empty :description="description" :image="image || undefined" />
  </div>
</template>
<style scoped>
.empty-state { padding: 48px 0; display: flex; justify-content: center; }
</style>
