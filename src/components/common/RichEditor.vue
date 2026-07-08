<script setup>
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
 modelValue: { type: String, default: undefined }
 })

const emit = defineEmits(["update:modelValue"])

const editorRef = ref()
const editorId = `editor-${Math.random().toString(36).slice(2)}`

// 采用动态导入避免初始化问题
import('@wangeditor/editor-for-vue').then((mod) => {
 editorRef.value = mod
})

const content = ref(props.modelValue || '')

watch(content, (val) => {
 emit('update:modelValue', val)
})
</script>
<template>
  <div class="rich-editor">
    <div :id="editorId" ref="editorRef"></div>
  </div>
</template>
