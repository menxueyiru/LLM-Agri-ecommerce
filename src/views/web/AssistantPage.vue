<script setup>
import { ref, nextTick, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useChatStore } from '@/stores/chat'
import { uid } from '@/utils'
import ChatMessageComp from '@/components/business/ChatMessage.vue'
const router = useRouter()
const chatStore = useChatStore()

const inputText = ref('')
const messagesEnd = ref(null)
const showSidebar = ref(false)
const showHistory = ref(false)

// 当前会话的消息
const messages = computed(() => chatStore.messages)

onMounted(() => {
 scrollToBottom()
})

function scrollToBottom() {
 nextTick(() => {
 messagesEnd.value?.scrollIntoView({ behavior: 'smooth' })
 })
}

function sendMessage() {
 const text = inputText.value.trim()
 if (!text) return

 // 添加用户消息
 const userMsg = {
 id: uid(),
 role: 'user',
 content: text,
 timestamp: Date.now()
 }
 chatStore.addMessage(chatStore.currentSessionId, userMsg)
 inputText.value = ''
 scrollToBottom()

 // 模拟 AI 回复
 chatStore.isLoading = true
 setTimeout(() => {
 const aiMsg = {
 id: uid(),
 role: 'assistant',
 content: `您好！关于"${text}"，我为您推荐以下优质农产品。这些商品都是产地直发，品质有保障。`,
 recommendProducts: generateMockProducts(2),
 timestamp: Date.now()
 }
 chatStore.addMessage(chatStore.currentSessionId, aiMsg)
 chatStore.isLoading = false
 scrollToBottom()
 }, 1000 + Math.random() * 1000)
}

function generateMockProducts(count) {
 return Array.from({ length: count }, (_, i) => ({
 id: 100 + i,
 name: `推荐农产品 ${i + 1} 号`,
 subtitle: '',
 images: [],
 price: 39.9 + i * 10,
 originalPrice: 49.9 + i * 10,
 sales: 600 - i * 50,
 stock: 200,
 categoryId: 1,
 categoryName: '',
 tags: [],
 specs: [],
 detail: '',
 farmerId: 1,
 farmerName: '',
 origin: '产地直供',
 traceInfo: { batchNo: '', origin: '', farmer: '', plantingDate: '', harvestDate: '', certifications: [], timeline: [] },
 status: { isOnSale: true, isAuditing: false },
 rating: 4.5,
 reviewCount: 80 + i * 10,
 isNew: i === 0,
 isHot: i === 0,
 createdAt: ''
 }))
}

function handleQuickQuestion(q) {
 inputText.value = q
 sendMessage()
}

function newSession() {
 chatStore.createSession()
}

function handleKeydown(e) {
 if (e.key === 'Enter' && !e.shiftKey) {
 e.preventDefault()
 sendMessage()
 }
}
</script>
<template>
  <div class="assistant-page">
    <div class="sidebar" v-if="showSidebar">
      <div class="sidebar-header">
        <el-button type="primary" @click="newSession">新建会话</el-button>
      </div>
    </div>
    <div class="chat-area">
      <div class="messages" ref="messagesEnd">
        <div v-if="messages.length === 0" class="welcome">
          <h2>智能助手</h2>
          <p>您好！我是专业的农产品导购助手，请问有什么可以帮您？</p>
          <div class="quick-questions">
            <el-tag v-for="q in ['有什么新鲜水果？', '推荐几款礼盒', '今天有什么促销？']" :key="q" @click="handleQuickQuestion(q)">{{ q }}</el-tag>
          </div>
        </div>
        <ChatMessageComp v-for="msg in messages" :key="msg.id" :message="msg" />
      </div>
      <div class="input-area">
        <el-input
          v-model="inputText"
          type="textarea"
          :rows="3"
          placeholder="输入您的问题..."
          @keydown="handleKeydown"
        />
        <el-button type="primary" @click="sendMessage">发送</el-button>
      </div>
    </div>
  </div>
</template>
<style scoped>
.assistant-page { display: flex; height: calc(100vh - 60px); }
.chat-area { flex: 1; display: flex; flex-direction: column; }
.messages { flex: 1; overflow-y: auto; padding: 16px; }
.welcome { text-align: center; padding: 80px 16px; }
.welcome h2 { font-size: 28px; color: var(--text-color); margin-bottom: 8px; }
.welcome p { color: var(--text-secondary); }
.quick-questions { display: flex; gap: 8px; justify-content: center; margin-top: 16px; flex-wrap: wrap; }
.input-area { padding: 16px; border-top: 1px solid var(--border-color); display: flex; gap: 12px; align-items: flex-start; }
.input-area .el-textarea { flex: 1; }
</style>
