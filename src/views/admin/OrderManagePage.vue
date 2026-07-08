<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { formatPrice, formatDate, orderStatusMap } from '@/utils'
import ProTable from '@/components/common/ProTable.vue'
import SearchForm from '@/components/common/SearchForm.vue'

const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const page = ref(1)

const columns = [
 { prop: 'orderNo', label: '订单号', width: '160' },
 { prop: 'userName', label: '用户', width: '100' },
 { prop: 'totalAmount', label: '金额', width: '100', formatter: (_v, row) => formatPrice(row.actualAmount) },
 { prop: 'status', label: '状态', width: '90', slot: 'status' },
 { prop: 'createdAt', label: '下单时间', width: '160', formatter: (_v, row) => formatDate(row.createdAt) },
]

const searchFields = [
 { prop: 'orderNo', label: '订单号' },
 { prop: 'status', label: '状态', type: 'select', options: [
 { label: '待付款', value: 'pending_pay' },
 { label: '待发货', value: 'pending_ship' },
 { label: '待收货', value: 'pending_receive' },
 { label: '已完成', value: 'completed' },
 ]},
]

onMounted(() => loadData())

function loadData() {
 loading.value = true
 setTimeout(() => {
 tableData.value = Array.from({ length: 10 }, (_, i) => ({
 id: i + 1,
 orderNo: `ORD20260000${i + 1}`,
 userName: `用户${i + 1}`,
 actualAmount: 100 + i * 50,
 status: ['pending_pay', 'pending_ship', 'pending_receive', 'completed'][i % 4],
 createdAt: '2026-06-20T10:00:00',
 }))
 total.value = 30
 loading.value = false
 }, 300)
}

function handleShip(row) {
 ElMessage.success(`订单 ${row.orderNo} 已发货`)
}

function handleRefund(row) {
 ElMessage.success(`已处理退款`)
}
</script>
<template>
  <page-container title="订单管理">
    <SearchForm :fields="searchFields" :loading="loading" @search="loadData" @reset="loadData" />
    <ProTable
      :columns="columns"
      :data="tableData"
      :total="total"
      v-model:page="page"
      :loading="loading"
    >
      <template #status="{ row }">
        <status-tag :text="orderStatusMap[row.status] || row.status" />
      </template>
      <template #action="{ row }">
        <el-button v-if="row.status === 'pending_ship'" size="small" @click="handleShip(row)">发货</el-button>
        <el-button v-if="row.status === 'pending_refund'" size="small" type="danger" @click="handleRefund(row)">退款</el-button>
      </template>
    </ProTable>
  </page-container>
</template>
