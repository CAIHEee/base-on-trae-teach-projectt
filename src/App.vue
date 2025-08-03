<script setup>
import { getCurrentInstance } from 'vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 获取当前实例
const { appContext } = getCurrentInstance()
const app = appContext.app

// 注册所有图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
</script>

<template>
  <div class="app-container">
    <router-view />
  </div>
</template>

<style scoped>
/* 调整菜单图标和文字的间距 */
.el-menu-item .el-icon,
.el-sub-menu .el-icon {
  margin-right: 8px;
  vertical-align: middle;
}

/* 调整折叠按钮样式 */
.el-button.is-text {
  color: #666;
}

/* 调整菜单项高度 */
.el-menu-item,
.el-sub-menu__title {
  height: 50px;
  line-height: 50px;
}
</style>
