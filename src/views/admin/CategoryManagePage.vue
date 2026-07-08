<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
const categories = ref([])
const dialogVisible = ref(false)
const editingCategory = ref({ name: '', icon: '', parentId: null })

onMounted(() => {
 categories.value = [
 { id: 1, name: '新鲜水果', icon: '🍎', parentId: null, children: [
 { id: 11, name: '苹果', icon: '🍎', parentId: 1, children: [], sort: 1, productCount: 0 },
 { id: 12, name: '柑橘', icon: '🍊', parentId: 1, children: [], sort: 2, productCount: 0 },
 ], sort: 1, productCount: 0 },
 { id: 2, name: '有机蔬菜', icon: '🥬', parentId: null, children: [], sort: 2, productCount: 0 },
 { id: 3, name: '五谷杂粮', icon: '🌾', parentId: null, children: [], sort: 3, productCount: 0 },
 ]
})

function openEditor(cat) {
 if (cat) {
 editingCategory.value = { name: cat.name, icon: cat.icon, parentId: cat.parentId }
 } else {
 editingCategory.value = { name: '', icon: '', parentId: null }
 }
 dialogVisible.value = true
}

function save() {
 ElMessage.success('保存成功')
 dialogVisible.value = false
}

function deleteCategory(id) {
 ElMessage.success(`已删除分�?ID: ${id}`)
}
</script>
