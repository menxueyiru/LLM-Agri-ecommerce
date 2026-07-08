<script setup>
import { useRouter } from 'vue-router'
import { formatPrice, formatDate } from '@/utils'
const props = defineProps({
 message: { type: null, required: true }
 })

const router = useRouter()

function goProduct(id) {
 router.push(`/product/${id}`)
}
</script>
<template>
  <div class="chat-message" :class="message.role">
    <div class="avatar">
      <el-avatar v-if="message.role === 'assistant'" :size="36" icon="UserFilled" />
      <el-avatar v-else :size="36">用户</el-avatar>
    </div>
    <div class="bubble">
      <div class="content">{{ message.content }}</div>
      <div v-if="message.recommendProducts" class="recommend-products">
        <ProductCard v-for="p in message.recommendProducts" :key="p.id" :product="p" size="sm" />
      </div>
      <div class="time">{{ formatDate(message.timestamp) }}</div>
    </div>
  </div>
</template>
