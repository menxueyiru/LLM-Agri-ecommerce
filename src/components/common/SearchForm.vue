<script setup>
import { ref } from 'vue'
const props = defineProps({
 fields: { type: Array, required: true },
 loading: { type: String, default: undefined }
 })

const emit = defineEmits([])

const formData = ref({})

function handleSearch() {
 emit('search', formData.value)
}

function handleReset() {
 formData.value = {}
 emit('reset')
}
</script>
<template>
  <div class="search-form">
    <el-form :model="formData" inline>
      <el-form-item v-for="field in fields" :key="field.prop" :label="field.label">
        <el-input
          v-if="!field.type || field.type === 'input'"
          v-model="formData[field.prop]"
          :placeholder="field.placeholder || '请输入' + field.label"
          clearable
        />
        <el-select
          v-else-if="field.type === 'select'"
          v-model="formData[field.prop]"
          :placeholder="field.placeholder || '请选择'"
          clearable
        >
          <el-option
            v-for="opt in field.options"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
        <el-date-picker
          v-else-if="field.type === 'dateRange'"
          v-model="formData[field.prop]"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch" :loading="loading">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
