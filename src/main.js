import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'

import App from './App.vue'
import router from './router'
import { setupDirectives } from './directives'
import { initTheme } from './utils/theme'
import './styles/global.scss'

const app = createApp(App)

for (const key in ElementPlusIconsVue) {
  app.component(key, ElementPlusIconsVue[key])
}

app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: zhCn })

setupDirectives(app)
initTheme()

app.mount('#app')