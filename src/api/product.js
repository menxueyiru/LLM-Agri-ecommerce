import { http } from '@/utils/http'

export const productApi = {
  getHomeData() {
    return http.get('/product/home')
  },
  getProducts(params) {
    return http.get('/product/list', params)
  },
  getProductDetail(id) {
    return http.get('/product/' + id)
  },
  getCategories() {
    return http.get('/category/tree')
  },
  searchProducts(keyword, params) {
    return http.get('/product/search', { keyword, ...params })
  },
  getReviews(productId, params) {
    return http.get('/product/' + productId + '/reviews', params)
  },
  getRecommendProducts(productId) {
    return http.get('/product/' + productId + '/recommend')
  }
}