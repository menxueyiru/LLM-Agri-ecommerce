<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="not-found-content">
      <h1>404</h1>
      <p>页面走丢了…</p>
      <el-button type="primary" @click="router.push('/')">返回首页</el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.not-found {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;

  &-content {
    text-align: center;

    h1 {
      font-size: 120px;
      color: var(--primary-color);
      margin: 0;
      line-height: 1;
    }

    p {
      font-size: 20px;
      color: var(--text-secondary);
      margin: 16px 0 32px;
    }
  }
}
</style>
