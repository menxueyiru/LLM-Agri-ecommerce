<script setup>
const props = defineProps({
    pageSize: { type: null, default: 10 },
    loading: { type: null, default: false },
    border: { type: null, default: true },
    stripe: { type: null, default: false },
    selection: { type: null, default: false }
  })

const emit = defineEmits(["update:page", "update:pageSize"])

function handleCurrentChange(page) {
 emit('update:page', page)
}

function handleSizeChange(size) {
 emit('update:pageSize', size)
}
</script>
<template>
  <div class="pro-table">
    <el-table
      :data="data"
      :border="border"
      :stripe="stripe"
      style="width: 100%"
      @selection-change="emit('selection-change', $event)"
    >
      <el-table-column v-if="selection" type="selection" width="55" />
      <el-table-column
        v-for="col in columns"
        :key="col.prop"
        :prop="col.prop"
        :label="col.label"
        :width="col.width"
        :align="col.align || 'center'"
        :formatter="col.formatter"
      >
        <template v-if="col.slot" #default="{ row }">
          <slot :name="col.slot" :row="row" />
        </template>
      </el-table-column>
    </el-table>
    <div v-if="total > 0" class="table-footer">
      <el-pagination
        v-model:current-page="page"
        :page-size="pageSize"
        :total="total"
        layout="total, prev, pager, next"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      />
    </div>
  </div>
</template>
