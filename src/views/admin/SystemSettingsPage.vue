<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const settingsForm = ref({
  siteName: '乡村振兴助农商城',
  siteDescription: '连接城乡，助力三农',
  recordNo: '蜀ICP备xxxxxxxx号',
  contactPhone: '400-888-8888',
  contactEmail: 'admin@example.com',
})

const adminForm = ref({
  username: 'admin',
  password: '',
  confirmPassword: '',
})

function saveSettings() {
  ElMessage.success('基本设置已保存')
}

function saveAdmin() {
  if (adminForm.value.password && adminForm.value.password !== adminForm.value.confirmPassword) {
    ElMessage.warning('两次密码不一致')
    return
  }
  ElMessage.success('管理员信息已更新')
}
</script>

<template>
  <div>
    <h2>系统设置</h2>

    <div class="settings-section">
      <h3>基本设置</h3>
      <el-form :model="settingsForm" label-width="120px" class="settings-form">
        <el-form-item label="站点名称">
          <el-input v-model="settingsForm.siteName" />
        </el-form-item>
        <el-form-item label="站点描述">
          <el-input v-model="settingsForm.siteDescription" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="备案号">
          <el-input v-model="settingsForm.recordNo" />
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model="settingsForm.contactPhone" />
        </el-form-item>
        <el-form-item label="联系邮箱">
          <el-input v-model="settingsForm.contactEmail" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveSettings">保存设置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="settings-section">
      <h3>管理员账号</h3>
      <el-form :model="adminForm" label-width="120px" class="settings-form">
        <el-form-item label="用户名">
          <el-input v-model="adminForm.username" />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="adminForm.password" type="password" show-password placeholder="留空则不修改" />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="adminForm.confirmPassword" type="password" show-password placeholder="再次输入新密码" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveAdmin">更新信息</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.settings-section {
  background: var(--bg-white);
  border-radius: var(--radius-md);
  padding: 24px;
  margin-bottom: 20px;

  h3 { margin: 0 0 20px; font-size: 16px; }
}

.settings-form {
  max-width: 520px;
}
</style>
