<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
const banners = ref([])
const dialogVisible = ref(false)
const editingBanner = ref({})

onMounted(() => {
 banners.value = [
 { id: 1, image: '', title: '春耕助农', link: '/search?keyword=有机', sort: 1, status: true },
 { id: 2, image: '', title: '产地直发', link: '/search?keyword=产地直发', sort: 2, status: true },
 ]
})

function openEditor(banner) {
 editingBanner.value = banner ? { ...banner } : { title: '', link: '', sort: banners.value.length + 1, status: true }
 dialogVisible.value = true
}

function save() {
 ElMessage.success('保存成功')
 dialogVisible.value = false
}

function deleteBanner(id) {
 banners.value = banners.value.filter((b) => b.id !== id)
 ElMessage.success('已删除')
}
</script>
<template>
  <page-container title="轮播图管理">
    <div class="banner-manage">
      <el-button type="primary" @click="openEditor()">新增轮播图</el-button>
      <el-table :data="banners" style="width: 100%; margin-top: 16px" stripe>
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'">{{ row.status ? "开启" : "关闭" }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button size="small" @click="openEditor(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteBanner(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-dialog v-model="dialogVisible" title="编辑轮播图" width="500px">
        <el-form :model="editingBanner" label-width="80px">
          <el-form-item label="标题">
            <el-input v-model="editingBanner.title" />
          </el-form-item>
          <el-form-item label="链接">
            <el-input v-model="editingBanner.link" />
          </el-form-item>
          <el-form-item label="排序">
            <el-input-number v-model="editingBanner.sort" :min="1" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="save">保存</el-button>
        </template>
      </el-dialog>
    </div>
  </page-container>
</template>
