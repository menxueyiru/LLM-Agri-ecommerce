import { http } from '@/utils/http'

export const orderApi = {
  getOrders(params) {
    return http.get('/order/list', params)
  },
  getOrderDetail(id) {
    return http.get('/order/' + id)
  },
  createOrder(data) {
    return http.post('/order/create', data)
  },
  cancelOrder(id) {
    return http.put('/order/' + id + '/cancel')
  },
  confirmReceive(id) {
    return http.put('/order/' + id + '/receive')
  },
  deleteOrder(id) {
    return http.delete('/order/' + id)
  },
  getExpress(orderId) {
    return http.get('/order/' + orderId + '/express')
  }
}