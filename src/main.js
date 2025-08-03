import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
// 引入ElementPlus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 引入ElementPlus图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 引入路由配置
import router from './router/index.js'

const app = createApp(App)
// 注册ElementPlus
app.use(ElementPlus)
// 注册ElementPlus图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
// 注册路由
app.use(router)



app.mount('#app')
