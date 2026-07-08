<script setup>
defineProps({
 type: { type: [String, Number], default: undefined },
 text: { type: String, required: true }
 })
</script>
<template>
  <el-tag :type="type" size="small">{{ text }}</el-tag>
</template>
<style scoped>
.el-tag { font-weight: 500; }
</style>
