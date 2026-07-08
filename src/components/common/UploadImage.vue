<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { http } from '@/utils/http'

const props = defineProps({
 modelValue: { type: Array, default: () => [] },
 limit: { type: String, default: undefined },
 maxSize: { type: String, default: undefined }
 })

const emit = defineEmits(["update:modelValue"])

const list = ref([...props.modelValue])
const uploading = ref(false)

async function handleSuccess(res) {
 const url = res.data || (res)
 if (list.value.length < props.limit) {
 list.value.push(url)
 emit('update:modelValue', [...list.value])
 }
}

function handleRemove(index) {
 list.value.splice(index, 1)
 emit('update:modelValue', [...list.value])
}

async function handleUpload(rawFile) {
 const isImage = rawFile.type.startsWith('image/')
 const isLimit = rawFile.size / 1024 / 1024 < props.maxSize

 if (!isImage) {
 ElMessage.error('只能上传图片文件')
 return false
 }
 if (!isLimit) {
 ElMessage.error(`上传图片大小不能超过 ${props.maxSize}MB`)
 return false
 }

 uploading.value = true
 try {
 const formData = new FormData()
 formData.append('file', rawFile)
 const res = await http.upload('/upload/image', formData)
 handleSuccess(res)
 } catch {
 ElMessage.error('上传失败')
 } finally {
 uploading.value = false
 }
 return false
}
</script>
<template>
  <div class="upload-images">
    <div class="image-list">
      <div v-for="(url, idx) in list" :key="idx" class="image-item">
        <el-image :src="url" fit="cover" />
        <el-button class="remove-btn" circle size="small" type="danger" @click="handleRemove(idx)">
          <el-icon><Close /></el-icon>
        </el-button>
      </div>
      <el-upload
        v-if="list.length < limit"
        :auto-upload="false"
        :show-file-list="false"
        :on-change="handleUpload"
        accept="image/*"
        list-type="picture-card"
      >
        <el-icon><Plus /></el-icon>
      </el-upload>
    </div>
  </div>
</template>
<style scoped>
.image-list { display: flex; gap: 8px; flex-wrap: wrap; }
.image-item { position: relative; width: 100px; height: 100px; border-radius: var(--radius-sm); overflow: hidden; }
.image-item .el-image { width: 100%; height: 100%; }
.image-item .remove-btn { position: absolute; top: -6px; right: -6px; }
</style>
