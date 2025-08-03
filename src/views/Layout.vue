<template>
  <el-container class="container">
    <!-- 顶部标题栏 -->
    <el-header style="background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%); border-bottom: 1px solid #ebeef5; display: flex; justify-content: space-between; align-items: center; padding: 0 30px; height: 60px; box-shadow: 0 2px 12px rgba(64, 158, 255, 0.3);">
      <div style="font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', '微软雅黑', Arial, sans-serif; font-size: 24px; color: #ffffff; font-weight: 600; letter-spacing: 1px;">
        知识海洋-教学管理系统
      </div>
      <div style="display: flex; align-items: center; gap: 15px;">
        <div style="display: flex; align-items: center; background: rgba(255, 255, 255, 0.2); padding: 8px 15px; border-radius: 20px; backdrop-filter: blur(10px);">
          <el-icon :size="18" style="color: #ffffff; margin-right: 8px;"><UserFilled /></el-icon>
          <span style="color: #ffffff; font-weight: 500; font-size: 14px;">{{ userInfo?.name || '未知用户' }}</span>
        </div>
        <el-button 
          type="text" 
          style="color: #ffffff; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); padding: 8px 15px; border-radius: 20px; backdrop-filter: blur(10px); transition: all 0.3s ease;" 
          @click="handleLogout"
          @mouseenter="$event.target.style.background='rgba(255, 255, 255, 0.2)'"
          @mouseleave="$event.target.style.background='rgba(255, 255, 255, 0.1)'"
        >
          <el-icon :size="16" style="margin-right: 5px;"><SwitchButton /></el-icon>
          退出登录
        </el-button>
      </div>
    </el-header>

    <el-container>
      <!-- 左侧侧边栏 -->
      <el-aside :width="isCollapse ? '64px' : '200px'" style="background-color: #f5f7fa; border-right: 1px solid #ebeef5; transition: width 0.3s; box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);">
        <div style="display: flex; justify-content: flex-end; padding: 10px;">
          <el-button type="text" @click="toggleCollapse" style="padding: 0; color: #606266;">
            <el-icon :size="20">
              <component :is="isCollapse ? 'Expand' : 'Fold'" />
            </el-icon>
          </el-button>
        </div>
        <el-menu
          :collapse="isCollapse"
          active-text-color="#409eff"
          background-color="#f5f7fa"
          text-color="#606266"
          :default-active="activeMenu"
          @select="handleMenuClick"
          :collapse-transition="false"
          style="border-right: none;"
        >
          <el-menu-item index="home">
            <el-icon :size="18"><House /></el-icon>
            <span v-if="!isCollapse">首页</span>
          </el-menu-item>
          <el-sub-menu index="class-student">
            <template #title>
              <el-icon :size="18"><School /></el-icon>
              <span v-if="!isCollapse">班级学员管理</span>
            </template>
            <el-menu-item index="class">
              <el-icon><Collection /></el-icon>
              <span>班级管理</span>
            </el-menu-item>
            <el-menu-item index="student">
              <el-icon><User /></el-icon>
              <span>学员管理</span>
            </el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="system-info">
            <template #title>
              <el-icon><UserFilled /></el-icon>
              <span v-if="!isCollapse">系统信息管理</span>
            </template>
            <el-menu-item index="department">
              <el-icon><OfficeBuilding /></el-icon>
              <span>部门管理</span>
            </el-menu-item>
            <el-menu-item index="employee">
              <el-icon><UserFilled /></el-icon>
              <span>员工管理</span>
            </el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>

      <!-- 右侧内容区域 -->
      <el-main style="padding: 20px; background-color: #f5f7fa;">
        <div class="custom-card">
          <router-view />
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { UserFilled, SwitchButton, House, School, Collection, User, OfficeBuilding } from '@element-plus/icons-vue'

// 路由实例
const router = useRouter()

// 响应式数据控制菜单展开/折叠
const isCollapse = ref(false)
// 当前激活的菜单
const activeMenu = ref('home')
// 当前用户信息
const userInfo = ref(null)

// 页面加载时获取用户信息
onMounted(() => {
  const user = localStorage.getItem('userInfo')
  if (user) {
    userInfo.value = JSON.parse(user)
  }
})

// 菜单点击处理函数
const handleMenuClick = (index) => {
  activeMenu.value = index
  router.push(`/${index}`)
}

// 切换菜单折叠状态
const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

// 退出登录
const handleLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  userInfo.value = null
  router.push('/login')
}
</script>

<style scoped>
.container {
  height: 100vh;
}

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