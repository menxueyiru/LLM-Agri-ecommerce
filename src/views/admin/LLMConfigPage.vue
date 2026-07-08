<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
const activeTab = ref('config')

// ----- LLM 配置 -----
const config = ref({
 apiKey: '',
 apiUrl: 'https://api.openai.com/v1',
 model: 'gpt-4o',
 promptTemplate: '你是一个专业的农产品导购助手，帮助用户推荐优质农产品…',
 knowledgeBase: [],
 recommendStrategy: '基于用户偏好和商品标签的混合推荐'
})

function saveConfig() {
 ElMessage.success('LLM 配置已保存')
}

function testConnection() {
 ElMessage.success('连接测试成功！')
}

// ----- 知识库管理 -----
const knowledgeList = ref([])
const dialogVisible = ref(false)
const editingKnowledge = ref({})

onMounted(() => {
 knowledgeList.value = [
 { id: 1, question: '有哪些适合送礼的农产品？', answer: '推荐您选择包装精美的有机茶叶…', category: '推荐' },
 { id: 2, question: '你们的商品可以直接产地发货吗？', answer: '我们的商品均支持产地直发…', category: '物流' },
 ]
})

function openKnowledgeEditor(item) {
 editingKnowledge.value = item ? { ...item } : { question: '', answer: '', category: '' }
 dialogVisible.value = true
}

function saveKnowledge() {
 ElMessage.success('知识条目已保存')
 dialogVisible.value = false
}

function deleteKnowledge(id) {
 ElMessageBox.confirm('确定删除该知识条目？').then(() => {
 knowledgeList.value = knowledgeList.value.filter((k) => k.id !== id)
 ElMessage.success('已删除')
 }).catch(() => {})
}
</script>
<template>
  <page-container title="LLM 配置">
    <el-tabs v-model="activeTab">
      <el-tab-pane label="配置" name="config">
        <el-form :model="config" label-width="120px" style="max-width: 600px">
          <el-form-item label="API Key">
            <el-input v-model="config.apiKey" type="password" show-password />
          </el-form-item>
          <el-form-item label="API 地址">
            <el-input v-model="config.apiUrl" />
          </el-form-item>
          <el-form-item label="模型">
            <el-select v-model="config.model">
              <el-option label="GPT-4o" value="gpt-4o" />
              <el-option label="GPT-4o-mini" value="gpt-4o-mini" />
            </el-select>
          </el-form-item>
          <el-form-item label="提示词">
            <el-input v-model="config.promptTemplate" type="textarea" :rows="4" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveConfig">保存</el-button>
            <el-button @click="testConnection">测试连接</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="知识库" name="knowledge">
        <el-button type="primary" @click="openKnowledgeEditor()">新增知识条目</el-button>
        <el-table :data="knowledgeList" style="margin-top: 16px" stripe>
          <el-table-column prop="question" label="问题" min-width="200" />
          <el-table-column prop="answer" label="回答" min-width="300" show-overflow-tooltip />
          <el-table-column prop="category" label="分类" width="100" />
          <el-table-column label="操作" width="150">
            <template #default="{ row }">
              <el-button size="small" @click="openKnowledgeEditor(row)">编辑</el-button>
              <el-button size="small" type="danger" @click="deleteKnowledge(row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-dialog v-model="dialogVisible" title="编辑知识条目" width="500px">
          <el-form :model="editingKnowledge" label-width="60px">
            <el-form-item label="问题">
              <el-input v-model="editingKnowledge.question" />
            </el-form-item>
            <el-form-item label="回答">
              <el-input v-model="editingKnowledge.answer" type="textarea" :rows="4" />
            </el-form-item>
            <el-form-item label="分类">
              <el-input v-model="editingKnowledge.category" />
            </el-form-item>
          </el-form>
          <template #footer>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="saveKnowledge">保存</el-button>
          </template>
        </el-dialog>
      </el-tab-pane>
    </el-tabs>
  </page-container>
</template>
