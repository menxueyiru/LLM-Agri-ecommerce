<script setup>
import { orderStatusMap } from '@/utils'

defineProps({
 status: { type: String, required: true }
 })

const steps = [
 { status: 'pending_pay', label: '提交订单' },
 { status: 'pending_ship', label: '等待发货' },
 { status: 'pending_receive', label: '正在配送' },
 { status: 'completed', label: '已完成' }
]

function getCurrentStep(status) {
 const map= {
 pending_pay: 0,
 pending_ship: 1,
 pending_receive: 2,
 completed: 3,
 cancelled: -1
 }
 return map[status] ?? -1
}
</script>
<template>
  <div class="order-steps">
    <el-steps :active="getCurrentStep(status)" align-center>
      <el-step v-for="step in steps" :key="step.status" :title="step.label" />
    </el-steps>
  </div>
</template>
