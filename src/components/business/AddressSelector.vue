<script setup>
import { ref } from 'vue'
defineProps({
 addresses: { type: Array, required: true },
 modelValue: { type: [Number], default: undefined }
 })

const emit = defineEmits(["update:modelValue"])

function handleSelect(item) {
 emit('update:modelValue', item.id)
 emit('select', item)
}
</script>
<template>
  <div class="address-selector">
    <el-radio-group v-model="selectedId" @change="emit('update:modelValue', $event)">
      <el-radio
        v-for="addr in addresses"
        :key="addr.id"
        :value="addr.id"
        class="address-item"
      >
        <div class="address-info">
          <span class="name">{{ addr.name }}</span>
          <span class="phone">{{ addr.phone }}</span>
          <span class="detail">{{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}</span>
        </div>
      </el-radio>
    </el-radio-group>
    <el-button type="primary" link @click="emit('add')">+ 新增地址</el-button>
  </div>
</template>
