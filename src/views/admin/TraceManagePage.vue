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
 { prop: 'batchNo', label: '批次号', width: '130' },
 { prop: 'productName', label: '商品', width: '140' },
 { prop: 'farmer', label: '农户', width: '100' },
 { prop: 'origin', label: '产地', width: '120' },
 { prop: 'plantingDate', label: '种植日期', width: '110' },
 { prop: 'harvestDate', label: '采收日期', width: '110' },
 { prop: 'certifications', label: '认证信息', width: '140' },
]

onMounted(() => loadData())

function loadData() {
 loading.value = true
 setTimeout(() => {
 tableData.value = Array.from({ length: 8 }, (_, i) => ({
 id: i + 1,
 batchNo: `TR2026${String(i + 1).padStart(4, '0')}`,
 productName: `商品 ${i + 1}`,
 farmer: `农户${i + 1}`,
 origin: '四川·成都',
 plantingDate: '2025-03-15',
 harvestDate: '2026-04-02',
 certifications: '有机认证, 绿色食品',
 }))
 total.value = 20
 loading.value = false
 }, 300)
}
</script>
<template>
  <page-container title="追溯管理">
    <ProTable
      :columns="columns"
      :data="tableData"
      :total="total"
      v-model:page="page"
      :loading="loading"
    >
      <template #action="{ row }">
        <el-button size="small" @click="viewTrace(row)">查看</el-button>
      </template>
    </ProTable>
  </page-container>
</template>
