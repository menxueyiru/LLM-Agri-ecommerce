import { http } from '@/utils/http'

export const userApi = {
  login(data) {
    return http.post('/user/login', data)
  },
  loginByPhone(data) {
    return http.post('/user/login/phone', data)
  },
  register(data) {
    return http.post('/user/register', data)
  },
  getUserInfo() {
    return http.get('/user/info')
  },
  updateUserInfo(data) {
    return http.put('/user/info', data)
  },
  sendCode(phone) {
    return http.post('/user/send-code', { phone })
  },
  logout() {
    return http.post('/user/logout')
  }
}