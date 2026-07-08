<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const form = ref({
  phone: '',
  code: '',
  password: '',
  confirmPassword: ''
})
const loading = ref(false)
const codeText = ref('获取验证码')
const codeLoading = ref(false)

function sendCode() {
  if (!form.value.phone) {
    ElMessage.warning('请先输入手机号')
    return
  }
  codeLoading.value = true
  setTimeout(() => {
    ElMessage.success('验证码已发送')
    codeLoading.value = false
    let count = 60
    codeText.value = `${count}s`
    const timer = setInterval(() => {
      count--
      codeText.value = `${count}s`
      if (count <= 0) {
        clearInterval(timer)
        codeText.value = '获取验证码'
      }
    }, 1000)
  }, 1000)
}

async function handleRegister() {
  if (form.value.password !== form.value.confirmPassword) {
    ElMessage.warning('两次密码不一致')
    return
  }
  loading.value = true
  try {
    await userStore.register({
      phone: form.value.phone,
      password: form.value.password,
      code: form.value.code
    })
    ElMessage.success('注册成功')
    router.push('/login')
  } catch {
    ElMessage.error('注册失败')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-header">
        <span class="logo-icon">🌾</span>
        <h2>创建账号</h2>
        <p>加入助农商城，发现更多好物</p>
      </div>

      <el-form @submit.prevent="handleRegister">
        <el-form-item>
          <el-input v-model="form.phone" placeholder="手机号" prefix-icon="Iphone" size="large" />
        </el-form-item>
        <el-form-item>
          <div style="display: flex; gap: 12px; width: 100%">
            <el-input v-model="form.code" placeholder="验证码" prefix-icon="Key" size="large" />
            <el-button :disabled="codeText !== '获取验证码'" :loading="codeLoading" @click="sendCode">
              {{ codeText }}
            </el-button>
          </div>
        </el-form-item>
        <el-form-item>
          <el-input
            v-model="form.password"
            type="password"
            placeholder="设置密码（至少6位）"
            prefix-icon="Lock"
            size="large"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <el-input
            v-model="form.confirmPassword"
            type="password"
            placeholder="确认密码"
            prefix-icon="Lock"
            size="large"
            show-password
          />
        </el-form-item>
      </el-form>

      <el-button type="primary" size="large" :loading="loading" style="width: 100%" @click="handleRegister">
        注册
      </el-button>

      <div class="register-footer">
        <span>已有账号？</span>
        <el-button text type="primary" @click="router.push('/login')">立即登录</el-button>
      </div>
    </div>
  </div>
</template>
<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%);
  padding: 24px;
  position: relative;
  overflow: hidden;
}
.register-page::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 50%, rgba(34,197,94,0.08) 0%, transparent 50%);
  pointer-events: none;
}
.register-container {
  width: 420px;
  max-width: 100%;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  padding: 44px 36px;
  box-shadow: 0 20px 60px rgba(34,197,94,0.12), 0 4px 20px rgba(0,0,0,0.06);
  position: relative;
  z-index: 1;
  border: 1px solid rgba(255,255,255,0.5);
}
.register-header { text-align: center; margin-bottom: 28px; }
.register-header .logo-icon { display: inline-flex; align-items: center; justify-content: center; width: 72px; height: 72px; font-size: 32px; background: var(--gradient-green); border-radius: var(--radius-lg); color: #fff; margin-bottom: 12px; }
.register-header h2 { font-size: 24px; font-weight: 700; margin: 12px 0 4px; color: var(--text-color); }
.register-header p { font-size: 14px; color: var(--text-secondary); margin: 0; }
.register-footer { text-align: center; margin-top: 20px; font-size: 14px; color: var(--text-secondary); }
.register-footer .el-button { font-size: 14px; }
:deep(.el-input__wrapper) { box-shadow: 0 0 0 1px var(--border-color) inset !important; border-radius: var(--radius-base); transition: box-shadow 0.2s; }
:deep(.el-input__wrapper:hover) { box-shadow: 0 0 0 1px var(--primary-light) inset !important; }
:deep(.el-input__wrapper.is-focus) { box-shadow: 0 0 0 2px var(--primary-color) inset !important; }
:deep(.el-button--primary) { background: var(--gradient-green); border: none; border-radius: var(--radius-base); font-weight: 600; transition: all 0.3s; height: 42px; }
:deep(.el-button--primary:hover) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(34,197,94,0.3); }
</style>