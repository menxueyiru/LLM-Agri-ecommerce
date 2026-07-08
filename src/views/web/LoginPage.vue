<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const activeTab = ref('password')
const loading = ref(false)

// 账号密码登录
const loginForm = ref({
 username: '',
 password: ''
})

// 手机号登录
const phoneForm = ref({
 phone: '',
 code: ''
})

const codeLoading = ref(false)
const codeText = ref('获取验证码')

async function handleLogin() {
 loading.value = true
 try {
 if (activeTab.value === 'password') {
 await userStore.login(loginForm.value)
 } else {
 await userStore.loginByPhone(phoneForm.value)
 }
 ElMessage.success('登录成功')
 const redirect = (router.currentRoute.value.query.redirect) || '/'
 router.push(redirect)
 } catch {
 ElMessage.error('登录失败，请检查账号密码')
 } finally {
 loading.value = false
 }
}

function sendCode() {
 if (!phoneForm.value.phone) {
 ElMessage.warning('请先输入手机号')
 return
 }
 codeLoading.value = true
 // 模拟发送验证码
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
</script>
<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <span class="logo-icon">🌵</span>
        <h2>欢迎回来</h2>
        <p>登录助农商城，享更多优惠</p>
      </div>

      <el-tabs v-model="activeTab" class="login-tabs">
        <el-tab-pane label="密码登录" name="password">
          <el-form>
            <el-form-item>
              <el-input v-model="loginForm.username" placeholder="手机号" prefix-icon="Iphone" size="large" />
            </el-form-item>
            <el-form-item>
              <el-input v-model="loginForm.password" type="password" placeholder="密码" prefix-icon="Lock" size="large" show-password />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" size="large" :loading="loading" style="width: 100%" @click="handleLogin">登录</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="验证码登录" name="code">
          <el-form>
            <el-form-item>
              <el-input v-model="phoneForm.phone" placeholder="手机号" prefix-icon="Iphone" size="large" />
            </el-form-item>
            <el-form-item>
              <div style="display: flex; gap: 12px; width: 100%">
                <el-input v-model="phoneForm.code" placeholder="验证码" prefix-icon="Key" size="large" />
                <el-button :disabled="codeText !== '获取验证码'" :loading="codeLoading" @click="sendCode" style="flex-shrink: 0;">
                  {{ codeText }}
                </el-button>
              </div>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" size="large" style="width: 100%" @click="handleLogin">登录</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>

      <div class="login-footer">
        <span>还没有账号？</span>
        <el-button text type="primary" @click="router.push('/register')">立即注册</el-button>
      </div>
    </div>
  </div>
</template>
<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%);
  padding: 24px;
  position: relative;
  overflow: hidden;
}
.login-page::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 50%, rgba(34,197,94,0.08) 0%, transparent 50%);
  pointer-events: none;
}
.login-card {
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
.login-header { text-align: center; margin-bottom: 28px; }
.login-header .logo-icon { display: inline-flex; align-items: center; justify-content: center; width: 72px; height: 72px; font-size: 32px; background: var(--gradient-green); border-radius: var(--radius-lg); color: #fff; margin-bottom: 12px; }
.login-header h2 { font-size: 24px; font-weight: 700; margin: 12px 0 4px; color: var(--text-color); }
.login-header p { font-size: 14px; color: var(--text-secondary); margin: 0; }
.login-tabs { margin-bottom: 8px; }
.login-footer { text-align: center; margin-top: 20px; font-size: 14px; color: var(--text-secondary); }
.login-footer .el-button { font-size: 14px; }
:deep(.el-tabs__item) { font-size: 14px; }
:deep(.el-input__wrapper) { box-shadow: 0 0 0 1px var(--border-color) inset !important; border-radius: var(--radius-base); transition: box-shadow 0.2s; }
:deep(.el-input__wrapper:hover) { box-shadow: 0 0 0 1px var(--primary-light) inset !important; }
:deep(.el-input__wrapper.is-focus) { box-shadow: 0 0 0 2px var(--primary-color) inset !important; }
:deep(.el-button--primary) { background: var(--gradient-green); border: none; border-radius: var(--radius-base); font-weight: 600; transition: all 0.3s; height: 42px; }
:deep(.el-button--primary:hover) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(34,197,94,0.3); }
</style>