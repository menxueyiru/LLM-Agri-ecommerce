/**
 * Axios 二次封装
 * - 请求拦截器（token 注入）
 * - 响应拦截器（统一错误处理）
 * - 取消重复请求
 * - 请求重试
 */
import axios from 'axios'
import { ElMessage, ElNotification } from 'element-plus'
import router from '@/router'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

const instance = axios.create({
  baseURL: BASE_URL + '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 取消重复请求
const pendingMap = new Map()

function getRequestKey(config) {
  const { method, url, params, data } = config
  return [method, url, JSON.stringify(params), JSON.stringify(data)].join('&')
}

function addPending(config) {
  const key = getRequestKey(config)
  if (pendingMap.has(key)) {
    pendingMap.get(key).abort()
  }
  const controller = new AbortController()
  config.signal = controller.signal
  pendingMap.set(key, controller)
}

function removePending(config) {
  const key = getRequestKey(config)
  pendingMap.delete(key)
}

// 请求拦截器
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = 'Bearer ' + token
    }
    addPending(config)
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
instance.interceptors.response.use(
  (response) => {
    removePending(response.config)
    const { code, message, data } = response.data
    if (code === 0 || code === 200) {
      return data ?? response.data
    }
    ElMessage.error(message || '请求失败')
    return Promise.reject(new Error(message || '请求失败'))
  },
  (error) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }
    if (error.response) {
      const { status } = error.response
      switch (status) {
        case 401:
          localStorage.removeItem('token')
          ElNotification({ title: '登录已过期', message: '请重新登录', type: 'warning' })
          router.push('/login')
          break
        case 403:
          ElMessage.error('无权限访问')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器繁忙，请稍后重试')
          break
        default:
          ElMessage.error('请求失败 (' + status + ')')
      }
    } else if (error.code === 'ECONNABORTED') {
      ElMessage.error('请求超时，请检查网络')
    } else {
      ElMessage.error('网络异常，请检查网络连接')
    }
    return Promise.reject(error)
  }
)

// 请求重试
export async function requestWithRetry(config, retries = 3, delay = 1000) {
  try {
    return await instance.request(config)
  } catch (error) {
    if (retries <= 0) throw error
    if (error instanceof axios.AxiosError && error.response) throw error
    await new Promise((resolve) => setTimeout(resolve, delay))
    return requestWithRetry(config, retries - 1, delay * 1.5)
  }
}

// 导出请求方法
export const http = {
  get(url, params, config) {
    return instance.get(url, { params, ...config })
  },
  post(url, data, config) {
    return instance.post(url, data, config)
  },
  put(url, data, config) {
    return instance.put(url, data, config)
  },
  delete(url, config) {
    return instance.delete(url, config)
  },
  upload(url, formData, config) {
    return instance.post(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      ...config
    })
  }
}

export default instance