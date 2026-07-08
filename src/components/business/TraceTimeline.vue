<script setup>
import { formatDate } from '@/utils'

defineProps({
 events: { type: Array, required: true }
 })
</script>
<template>
  <div class="trace-timeline">
    <el-timeline>
      <el-timeline-item
        v-for="event in events"
        :key="event.id"
        :timestamp="formatDate(event.time)"
        :type="event.type || 'primary'"
      >
        <p>{{ event.content }}</p>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>
