<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const form = ref({ username: '', password: '' })
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    await userStore.login({
      username: form.value.username,
      password: form.value.password
    })
    ElMessage.success('登录成功')
    router.push('/admin/dashboard')
  } catch {
    ElMessage.error('用户名或密码错误')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-login-page">
    <div class="login-card">
      <div class="login-logo">
        <span class="logo-icon">🌾</span>
        <h2>助农商城后台</h2>
        <p>管理员登录</p>
      </div>
      <el-form @submit.prevent="handleLogin">
        <el-form-item>
          <el-input v-model="form.username" placeholder="管理员账号" prefix-icon="User" size="large" />
        </el-form-item>
        <el-form-item>
          <el-input
            v-model="form.password"
            type="password"
            placeholder="密码"
            prefix-icon="Lock"
            size="large"
            show-password
          />
        </el-form-item>
        <el-button type="primary" size="large" :loading="loading" style="width: 100%" @click="handleLogin">
          登录
        </el-button>
      </el-form>
      <el-button text size="small" style="margin-top: 12px" @click="router.push('/')">
        返回前台
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.admin-login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #064e3b, #065f46);
}

.login-card {
  width: 400px;
  background: var(--bg-white);
  border-radius: var(--radius-lg);
  padding: 40px 32px;
  text-align: center;
  box-shadow: var(--shadow-xl);

  .login-logo {
    margin-bottom: 32px;

    .logo-icon { font-size: 48px; }
    h2 { font-size: 22px; margin: 12px 0 4px; }
    p { font-size: 14px; color: var(--text-secondary); margin: 0; }
  }
}
</style>
