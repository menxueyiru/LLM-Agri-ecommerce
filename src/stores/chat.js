import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { uid } from '@/utils'

export const useChatStore = defineStore('chat', () => {
  const sessions = ref([])
  const currentSessionId = ref('')
  const isLoading = ref(false)
  const quickQuestions = ref([
    '有哪些适合送人的农产品？',
    '给我推荐一些有机认证的商品',
    '最近有什么新品上架？',
    '哪些商品是产地直发的？'
  ])

  const currentSession = computed(function() {
    return sessions.value.find(function(s) { return s.id === currentSessionId.value })
  })
  const messages = computed(function() {
    return (currentSession.value && currentSession.value.messages) || []
  })
  const sessionList = computed(function() {
    return sessions.value.slice().sort(function(a, b) { return b.updatedAt - a.updatedAt })
  })

  function createSession() {
    const session = {
      id: uid(),
      title: '新对话',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    sessions.value.push(session)
    currentSessionId.value = session.id
    saveToStorage()
    return session
  }

  function selectSession(id) {
    currentSessionId.value = id
  }

  function addMessage(sessionId, msg) {
    const session = sessions.value.find(function(s) { return s.id === sessionId })
    if (session) {
      if (msg.role === 'user' && session.messages.filter(function(m) { return m.role === 'user' }).length === 0) {
        session.title = msg.content.slice(0, 20) + (msg.content.length > 20 ? '...' : '')
      }
      session.messages.push(msg)
      session.updatedAt = Date.now()
      saveToStorage()
    }
  }

  function deleteSession(id) {
    sessions.value = sessions.value.filter(function(s) { return s.id !== id })
    if (currentSessionId.value === id) {
      currentSessionId.value = (sessions.value[0] && sessions.value[0].id) || ''
    }
    saveToStorage()
  }

  function clearAllSessions() {
    sessions.value = []
    currentSessionId.value = ''
    saveToStorage()
  }

  function addRecommendedProducts(sessionId, products) {
    const msg = {
      id: uid(),
      role: 'assistant',
      content: '为您推荐以下商品：',
      recommendProducts: products,
      timestamp: Date.now()
    }
    addMessage(sessionId, msg)
  }

  function saveToStorage() {
    localStorage.setItem('chatSessions', JSON.stringify(sessions.value))
    localStorage.setItem('chatCurrentId', currentSessionId.value)
  }

  function loadFromStorage() {
    const saved = localStorage.getItem('chatSessions')
    if (saved) {
      try { sessions.value = JSON.parse(saved) } catch (e) {}
    }
    const currentId = localStorage.getItem('chatCurrentId')
    if (currentId && sessions.value.some(function(s) { return s.id === currentId })) {
      currentSessionId.value = currentId
    } else if (sessions.value.length > 0) {
      currentSessionId.value = sessions.value[0].id
    }
  }

  loadFromStorage()
  if (sessions.value.length === 0) {
    createSession()
  }

  return {
    sessions, currentSessionId, currentSession, messages, sessionList,
    isLoading, quickQuestions, createSession, selectSession,
    addMessage, deleteSession, clearAllSessions, addRecommendedProducts
  }
})