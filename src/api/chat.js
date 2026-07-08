import { http } from '@/utils/http'

export const chatApi = {
  sendMessage(sessionId, content) {
    return http.post('/chat/send', { sessionId, content })
  },
  getStreamUrl(sessionId, content) {
    const base = (import.meta.env.VITE_API_BASE_URL || '') + '/api'
    return base + '/chat/stream?sessionId=' + sessionId + '&content=' + encodeURIComponent(content)
  },
  getHistory(sessionId) {
    return http.get('/chat/history/' + sessionId)
  },
  getSessions() {
    return http.get('/chat/sessions')
  },
  deleteSession(sessionId) {
    return http.delete('/chat/session/' + sessionId)
  },
  clearAll() {
    return http.delete('/chat/clear')
  },
  getQuickQuestions() {
    return http.get('/chat/quick-questions')
  }
}

export const llmAdminApi = {
  getConfig() {
    return http.get('/admin/llm/config')
  },
  updateConfig(data) {
    return http.put('/admin/llm/config', data)
  },
  getKnowledgeBase() {
    return http.get('/admin/llm/knowledge')
  },
  addKnowledge(data) {
    return http.post('/admin/llm/knowledge', data)
  },
  deleteKnowledge(id) {
    return http.delete('/admin/llm/knowledge/' + id)
  }
}