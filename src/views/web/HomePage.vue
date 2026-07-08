<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '@/components/business/ProductCard.vue'
import CategoryNav from '@/components/business/CategoryNav.vue'

const router = useRouter()

const banners = ref([])
const categories = ref([])
const hotProducts = ref([])
const newProducts = ref([])
const loading = ref(true)

onMounted(async () => {
 // 模拟数据 — 对接后端后替换为 API 调用
 await mockData()
 loading.value = false
})

async function mockData() {
 banners.value = [
 { id: 1, image: '', title: '春耕助农', link: '/search?keyword=有机', sort: 1, status: true },
 { id: 2, image: '', title: '产地直发', link: '/search?keyword=产地直发', sort: 2, status: true },
 ]
 categories.value = [
 { id: 1, name: '新鲜水果', icon: '🍎', parentId: null, children: [], sort: 1, productCount: 0 },
 { id: 2, name: '有机蔬菜', icon: '🥬', parentId: null, children: [], sort: 2, productCount: 0 },
 { id: 3, name: '五谷杂粮', icon: '🌾', parentId: null, children: [], sort: 3, productCount: 0 },
 { id: 4, name: '土鸡蛋类', icon: '🥚', parentId: null, children: [], sort: 4, productCount: 0 },
 { id: 5, name: '特色干货', icon: '🥜', parentId: null, children: [], sort: 5, productCount: 0 },
 { id: 6, name: '农家腊味', icon: '🥩', parentId: null, children: [], sort: 6, productCount: 0 },
 { id: 7, name: '山珍野菌', icon: '🍄', parentId: null, children: [], sort: 7, productCount: 0 },
 { id: 8, name: '手工制品', icon: '🧺', parentId: null, children: [], sort: 8, productCount: 0 },
 ]
 hotProducts.value = generateMockProducts(8, true)
 newProducts.value = generateMockProducts(8, false)
}

function generateMockProducts(count, hot) {
 return Array.from({ length: count }, (_, i) => ({
 id: i + 1,
 name: `${hot ? '热销' : '新品'}农产品 ${i + 1} 号`,
 subtitle: '',
 images: [],
 price: 29.9 + i * 10,
 originalPrice: 39.9 + i * 10,
 sales: 1000 - i * 50,
 stock: 500,
 categoryId: 1,
 categoryName: '',
 tags: [],
 specs: [],
 detail: '',
 farmerId: 1,
 farmerName: '',
 origin: '四川·成都',
 traceInfo: { batchNo: '', origin: '', farmer: '', plantingDate: '', harvestDate: '', certifications: [], timeline: [] },
 status: { isOnSale: true, isAuditing: false },
 rating: 4.5,
 reviewCount: 100 - i * 10,
 isNew: !hot,
 isHot: hot,
 createdAt: ''
 }))
}

function goAssistant() {
 router.push('/assistant')
}
</script>
<template>
  <div class="home-page">
    <el-carousel height="400px" v-if="banners.length">
      <el-carousel-item v-for="banner in banners" :key="banner.id">
        <div class="banner" @click="router.push(banner.link)">
          <el-image :src="banner.image || ''" fit="cover" />
          <div class="banner-title">{{ banner.title }}</div>
        </div>
      </el-carousel-item>
    </el-carousel>
    <section class="section">
      <h2>分类</h2>
      <CategoryNav :categories="categories" />
    </section>
    <section class="section">
      <h2>热销产品</h2>
      <div class="product-grid">
        <ProductCard v-for="p in hotProducts" :key="p.id" :product="p" size="md" />
      </div>
    </section>
    <section class="section">
      <h2>新品上架</h2>
      <div class="product-grid">
        <ProductCard v-for="p in newProducts" :key="p.id" :product="p" size="md" />
      </div>
    </section>
    <el-button class="assistant-fab" type="primary" circle @click="goAssistant">
      <el-icon><ChatDotRound /></el-icon>
    </el-button>
  </div>
</template>
<style scoped>
.home-page { padding-bottom: 80px; }
.el-carousel { border-radius: 0 0 24px 24px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
.banner { position: relative; cursor: pointer; height: 100%; overflow: hidden; }
.banner .el-image { width: 100%; height: 100%; transition: transform 0.6s; }
.banner:hover .el-image { transform: scale(1.08); }
.banner-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.5), transparent 50%); }
.banner-title { position: absolute; bottom: 40px; left: 40px; color: #fff; font-size: 32px; font-weight: 700; text-shadow: 0 2px 12px rgba(0,0,0,0.3); letter-spacing: 1px; }
.banner-subtitle { position: absolute; bottom: 16px; left: 40px; color: rgba(255,255,255,0.8); font-size: 14px; }
.section { max-width: 1200px; margin: 40px auto; padding: 0 16px; }
.section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.section-header h2 { font-size: 22px; font-weight: 700; color: var(--text-color); position: relative; padding-left: 14px; margin: 0; }
.section-header h2::before { content: ""; position: absolute; left: 0; top: 4px; bottom: 4px; width: 4px; background: var(--gradient-green); border-radius: 2px; }
.section-more { font-size: 14px; color: var(--text-secondary); cursor: pointer; transition: color 0.2s; }
.section-more:hover { color: var(--primary-color); }
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.category-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 12px; }
.category-item { display: flex; flex-direction: column; align-items: center; padding: 20px 12px; background: var(--gradient-card); border-radius: var(--radius-base); cursor: pointer; transition: all 0.3s; border: 1px solid var(--border-light); }
.category-item:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(34,197,94,0.15); border-color: var(--primary-light); }
.category-item .el-icon { font-size: 32px; margin-bottom: 8px; }
.category-item span { font-size: 13px; color: var(--text-secondary); font-weight: 500; }
.assistant-fab { position: fixed; bottom: 32px; right: 32px; z-index: 99; width: 56px; height: 56px; font-size: 24px; background: var(--gradient-green) !important; border: none !important; color: #fff !important; box-shadow: 0 4px 16px rgba(34,197,94,0.4); transition: all 0.3s !important; }
.assistant-fab:hover { transform: scale(1.1); box-shadow: 0 6px 24px rgba(34,197,94,0.5) !important; }
</style>