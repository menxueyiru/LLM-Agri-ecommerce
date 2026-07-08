<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import ProTable from '@/components/common/ProTable.vue'

const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const page = ref(1)

const columns = [
 { prop: 'id', label: 'ID', width: '60' },
 { prop: 'nickname', label: '昵称', width: '120' },
 { prop: 'phone', label: '手机号', width: '130' },
 { prop: 'role', label: '角色', width: '80', slot: 'role' },
 { prop: 'status', label: '状态', width: '80', slot: 'status' },
 { prop: 'createdAt', label: '注册时间', width: '160' },
]

onMounted(() => loadData())

function loadData() {
 loading.value = true
 setTimeout(() => {
 tableData.value = Array.from({ length: 10 }, (_, i) => ({
 id: i + 1,
 nickname: `用户${i + 1}`,
 phone: `138****${String(1000 + i).slice(1)}`,
 role: i === 0 ? 'admin' : 'user',
 status: i % 5 === 0 ? 'disabled' : 'active',
 createdAt: '2026-06-01',
 }))
 total.value = 30
 loading.value = false
 }, 300)
}

function toggleStatus(row) {
 const action = row.status === 'active' ? '禁用' : '启用'
 ElMessage.success(`${action}用户 ${row.nickname}`)
}
</script>
<template>
  <page-container title="用户管理">
    <ProTable
      :columns="columns"
      :data="tableData"
      :total="total"
      v-model:page="page"
      :loading="loading"
    >
      <template #role="{ row }">
        <el-tag>{{ row.role === 'admin' ? '管理员' : '普通用户' }}</el-tag>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status === 'active' ? 'success' : 'danger'">{{ row.status === 'active' ? '正常' : '禁用' }}</el-tag>
      </template>
      <template #action="{ row }">
        <el-button size="small" @click="toggleStatus(row)">{{ row.status === 'active' ? '禁用' : '启用' }}</el-button>
      </template>
    </ProTable>
  </page-container>
</template>
