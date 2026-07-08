<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import ProTable from '@/components/common/ProTable.vue'
import { formatDate } from '@/utils'

const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const page = ref(1)

const columns = [
 { prop: 'id', label: 'ID', width: '60' },
 { prop: 'name', label: '姓名', width: '100' },
 { prop: 'farmName', label: '农场名称', width: '140' },
 { prop: 'phone', label: '手机号', width: '130' },
 { prop: 'status', label: '审核状态', width: '100', slot: 'status' },
 { prop: 'createdAt', label: '申请时间', width: '160' },
]

onMounted(() => loadData())

function loadData() {
 loading.value = true
 setTimeout(() => {
 tableData.value = Array.from({ length: 8 }, (_, i) => ({
 id: i + 1,
 name: `农户${i + 1}`,
 farmName: `绿色农场${i + 1}号`,
 phone: `139****${String(2000 + i).slice(1)}`,
 status: ['pending', 'approved', 'rejected'][i % 3],
 createdAt: '2026-06-15',
 }))
 total.value = 20
 loading.value = false
 }, 300)
}

function audit(id, status) {
 ElMessage.success(`农户 ${id} 已${status === 'approved' ? '通过' : '拒绝'}`)
}
</script>
<template>
  <page-container title="农户管理">
    <ProTable
      :columns="columns"
      :data="tableData"
      :total="total"
      v-model:page="page"
      :loading="loading"
    >
      <template #status="{ row }">
        <el-tag :type="row.status === 'active' ? 'success' : 'danger'">{{ row.status === 'active' ? '正常' : '禁用' }}</el-tag>
      </template>
      <template #action="{ row }">
        <el-button size="small" @click="audit(row)">审核</el-button>
      </template>
    </ProTable>
  </page-container>
</template>
