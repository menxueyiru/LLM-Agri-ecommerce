import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userApi } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  const cartCount = ref(0)

  const savedUser = localStorage.getItem('userInfo')
  if (savedUser) {
    try {
      userInfo.value = JSON.parse(savedUser)
    } catch {}
  }

  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => userInfo.value && userInfo.value.role === 'admin')
  const avatar = computed(() => (userInfo.value && userInfo.value.avatar) || '')
  const nickname = computed(() => (userInfo.value && userInfo.value.nickname) || '')

  async function login(credentials) {
    const res = await userApi.login(credentials)
    token.value = res.token
    userInfo.value = res.user
    localStorage.setItem('token', res.token)
    localStorage.setItem('userInfo', JSON.stringify(res.user))
  }

  async function loginByPhone(data) {
    const res = await userApi.loginByPhone(data)
    token.value = res.token
    userInfo.value = res.user
    localStorage.setItem('token', res.token)
    localStorage.setItem('userInfo', JSON.stringify(res.user))
  }

  async function register(data) {
    await userApi.register(data)
  }

  function setUserInfo(info) {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    cartCount.value = 0
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  return {
    userInfo, token, cartCount,
    isLoggedIn, isAdmin, avatar, nickname,
    login, loginByPhone, register, setUserInfo, logout
  }
})