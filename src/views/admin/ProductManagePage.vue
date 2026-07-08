<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { formatPrice } from '@/utils'
import ProTable from '@/components/common/ProTable.vue'
import SearchForm from '@/components/common/SearchForm.vue'

const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const page = ref(1)

const columns = [
 { prop: 'id', label: 'ID', width: '60' },
 { prop: 'name', label: '商品名称', minWidth: '180' },
 { prop: 'price', label: '价格', width: '100', formatter: (_v, row) => formatPrice(row.price) },
 { prop: 'stock', label: '库存', width: '80' },
 { prop: 'sales', label: '销量', width: '80' },
 { prop: 'isOnSale', label: '状态', width: '80', slot: 'status' },
]

const searchFields = [
 { prop: 'keyword', label: '商品名称', placeholder: '请输入商品名称' },
 { prop: 'status', label: '状态', type: 'select', options: [{ label: '上架', value: 'on' }, { label: '下架', value: 'off' }] },
]

onMounted(() => loadData())

function loadData() {
 loading.value = true
 setTimeout(() => {
 tableData.value = Array.from({ length: 10 }, (_, i) => ({
 id: i + 1,
 name: `商品 ${i + 1}`,
 price: 19.9 + i * 10,
 stock: 100 + i * 20,
 sales: 500 - i * 30,
 isOnSale: i % 3 !== 0,
 origin: '四川',
 }))
 total.value = 50
 loading.value = false
 }, 300)
}

function handleEdit(row) {
 ElMessage.info(`编辑商品 ID: ${row.id}`)
}

function handleDelete(row) {
 ElMessage.success(`已删除商品 ID: ${row.id}`)
}
</script>
<template>
  <page-container title="商品管理">
    <SearchForm :fields="searchFields" :loading="loading" @search="loadData" @reset="loadData" />
    <ProTable
      :columns="columns"
      :data="tableData"
      :total="total"
      v-model:page="page"
      :loading="loading"
    >
      <template #status="{ row }">
        <el-tag :type="row.isOnSale ? 'success' : 'info'">{{ row.isOnSale ? '上架' : '下架' }}</el-tag>
      </template>
      <template #action="{ row }">
        <el-button size="small" @click="handleEdit(row)">编辑</el-button>
        <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
      </template>
    </ProTable>
  </page-container>
</template>
