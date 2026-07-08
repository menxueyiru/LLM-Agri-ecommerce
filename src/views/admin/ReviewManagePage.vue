<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import ProTable from '@/components/common/ProTable.vue'
import { formatDate } from '@/utils'

const loading = ref(false)
const tableData = ref([])
const total = ref(0)
const page = ref(1)

const dialogVisible = ref(false)
const replyContent = ref('')
const currentReviewId = ref(null)

const columns = [
 { prop: 'id', label: 'ID', width: '60' },
 { prop: 'userName', label: '用户', width: '100' },
 { prop: 'productName', label: '商品', width: '150' },
 { prop: 'rating', label: '评分', width: '80', slot: 'rating' },
 { prop: 'content', label: '评价内容', minWidth: '200' },
 { prop: 'createdAt', label: '时间', width: '160' },
]

onMounted(() => loadData())

function loadData() {
 loading.value = true
 setTimeout(() => {
 tableData.value = Array.from({ length: 10 }, (_, i) => ({
 id: i + 1,
 userName: `用户${i + 1}`,
 productName: `商品 ${i + 1}`,
 rating: 3 + (i % 3),
 content: '品质很好，包装也很用心，下次还会购买。',
 reply: i % 3 === 0 ? '感谢您的支持！' : null,
 createdAt: '2026-06-18',
 }))
 total.value = 25
 loading.value = false
 }, 300)
}

function openReply(id) {
 currentReviewId.value = id
 replyContent.value = ''
 dialogVisible.value = true
}

function submitReply() {
 ElMessage.success('回复成功')
 dialogVisible.value = false
}

function deleteReview(id) {
 ElMessage.success('已删除评价')
}
</script>
<template>
  <page-container title="评论管理">
    <ProTable
      :columns="columns"
      :data="tableData"
      :total="total"
      v-model:page="page"
      :loading="loading"
    >
      <template #status="{ row }">
        <el-tag :type="row.status === 'approved' ? 'success' : row.status === 'pending' ? 'warning' : 'danger'">{{ row.status === 'approved' ? '已通过' : row.status === 'pending' ? '待审核' : '未通过' }}</el-tag>
      </template>
      <template #action="{ row }">
        <el-button v-if="row.status === 'pending'" size="small" type="primary" @click="openReply(row)">审核</el-button>
        <el-button size="small" type="danger" @click="deleteReview(row.id)">删除</el-button>
      </template>
    </ProTable>
  </page-container>
</template>
