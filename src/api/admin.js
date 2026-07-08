import { http } from '@/utils/http'

export const adminApi = {
  getDashboard() {
    return http.get('/admin/dashboard')
  },
  getProducts(params) {
    return http.get('/admin/product/list', params)
  },
  createProduct(data) {
    return http.post('/admin/product', data)
  },
  updateProduct(id, data) {
    return http.put('/admin/product/' + id, data)
  },
  deleteProduct(id) {
    return http.delete('/admin/product/' + id)
  },
  getOrders(params) {
    return http.get('/admin/order/list', params)
  },
  shipOrder(id, data) {
    return http.put('/admin/order/' + id + '/ship', data)
  },
  refundOrder(id) {
    return http.put('/admin/order/' + id + '/refund')
  },
  exportOrders(params) {
    return http.get('/admin/order/export', params, { responseType: 'blob' })
  },
  getUsers(params) {
    return http.get('/admin/user/list', params)
  },
  toggleUserStatus(id) {
    return http.put('/admin/user/' + id + '/toggle')
  },
  getFarmers(params) {
    return http.get('/admin/farmer/list', params)
  },
  auditFarmer(id, status) {
    return http.put('/admin/farmer/' + id + '/audit', { status })
  },
  getCategories() {
    return http.get('/admin/category/tree')
  },
  createCategory(data) {
    return http.post('/admin/category', data)
  },
  updateCategory(id, data) {
    return http.put('/admin/category/' + id, data)
  },
  deleteCategory(id) {
    return http.delete('/admin/category/' + id)
  },
  getReviews(params) {
    return http.get('/admin/review/list', params)
  },
  replyReview(id, content) {
    return http.put('/admin/review/' + id + '/reply', { content })
  },
  deleteReview(id) {
    return http.delete('/admin/review/' + id)
  },
  getBanners() {
    return http.get('/admin/banner/list')
  },
  createBanner(data) {
    return http.post('/admin/banner', data)
  },
  updateBanner(id, data) {
    return http.put('/admin/banner/' + id, data)
  },
  deleteBanner(id) {
    return http.delete('/admin/banner/' + id)
  },
  getLLMConfig() {
    return http.get('/admin/llm/config')
  },
  updateLLMConfig(data) {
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
  },
  getTraces(params) {
    return http.get('/admin/trace/list', params)
  },
  createTrace(data) {
    return http.post('/admin/trace', data)
  },
  getSettings() {
    return http.get('/admin/settings')
  },
  updateSettings(data) {
    return http.put('/admin/settings', data)
  },
  getLogs(params) {
    return http.get('/admin/logs', params)
  }
}