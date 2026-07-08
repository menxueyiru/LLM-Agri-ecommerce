<script setup>
defineProps({
 title: { type: String, default: undefined },
 showBack: { type: String, default: undefined }
 })

const emit = defineEmits([])
</script>
<template>
  <div class="page-container">
    <div v-if="title || showBack" class="page-header">
      <el-button v-if="showBack" text @click="emit('back')">
        <el-icon><ArrowLeft /></el-icon>
      </el-button>
      <h3 v-if="title">{{ title }}</h3>
    </div>
    <div class="page-content">
      <slot />
    </div>
  </div>
</template>
<style scoped>
.page-container { padding: 16px; }
.page-header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.page-header h3 { font-size: 18px; font-weight: 700; color: var(--text-color); margin: 0; }
.page-content { min-height: 200px; }
</style>
