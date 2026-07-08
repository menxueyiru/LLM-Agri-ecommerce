<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
const addresses = ref([])
const dialogVisible = ref(false)
const editingAddress = ref(null)

onMounted(() => {
 addresses.value = [
 { id: 1, name: '张三', phone: '138****8888', province: '四川省', city: '成都市', district: '武侯区', detail: '天府大道中段 1 号', isDefault: true },
 { id: 2, name: '李四', phone: '139****9999', province: '四川省', city: '绵阳市', district: '涪城区', detail: '科技路 88 号', isDefault: false },
 ]
})

function openEditor(address) {
 editingAddress.value = address ? { ...address } : { name: '', phone: '', province: '', city: '', district: '', detail: '', isDefault: false }
 dialogVisible.value = true
}

async function deleteAddress(id) {
 try {
 await ElMessageBox.confirm('确定删除该地址？', '提示')
 addresses.value = addresses.value.filter((a) => a.id !== id)
 ElMessage.success('已删除')
 } catch { /* cancel */ }
}

function setDefault(id) {
 addresses.value.forEach((a) => (a.isDefault = a.id === id))
 ElMessage.success('已设为默认地址')
}

function saveAddress() {
 ElMessage.success('保存成功')
 dialogVisible.value = false
}
</script>
<template>
  <div class="address-page">
    <div class="address-list">
      <div v-for="addr in addresses" :key="addr.id" class="address-card">
        <div class="address-info">
          <div class="name-phone">
            <span class="name">{{ addr.name }}</span>
            <span class="phone">{{ addr.phone }}</span>
            <el-tag v-if="addr.isDefault" size="mini" type="primary">默认</el-tag>
          </div>
          <p class="detail">{{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}</p>
        </div>
        <div class="actions">
          <el-button text size="small" @click="setDefault(addr.id)" v-if="!addr.isDefault">设为默认</el-button>
          <el-button text size="small" @click="openEditor(addr)">编辑</el-button>
          <el-button text size="small" type="danger" @click="deleteAddress(addr.id)">删除</el-button>
        </div>
      </div>
    </div>
    <el-button type="primary" class="add-btn" @click="openEditor()">新增地址</el-button>
  </div>
</template>
<style scoped>
.address-page { max-width: 600px; margin: 0 auto; padding: 16px; }
.address-card { background: var(--bg-white); border-radius: var(--radius-base); padding: 16px; margin-bottom: 12px; box-shadow: var(--shadow-sm); }
.address-info { margin-bottom: 12px; }
.name-phone { display: flex; align-items: center; gap: 12px; margin-bottom: 4px; }
.name-phone .name { font-weight: 600; }
.name-phone .phone { color: var(--text-secondary); font-size: 14px; }
.detail { font-size: 14px; color: var(--text-secondary); margin: 0; }
.actions { display: flex; gap: 8px; }
.add-btn { margin-top: 16px; width: 100%; }
</style>
