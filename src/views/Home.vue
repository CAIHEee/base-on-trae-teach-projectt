<template>
  <div style="background-color: #f0f2f5; min-height: 100vh; padding: 20px;">
    <h2 class="custom-title">欢迎使用智学云帆-教学管理系统</h2>
    <p style="margin-top: 20px; color: #606266; font-size: 16px;">请从左侧菜单选择您需要的功能</p>
    
    <!-- 部门人数统计图表 -->
    <div style="margin-top: 30px; padding: 20px; background-color: #fff; border-radius: 8px; box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);">
      <DepartmentChart :department-data="departmentStats" />
    </div>
    
    <div style="display: flex; justify-content: center; gap: 20px; margin-top: 40px; flex-wrap: wrap;">
      <div class="custom-card" style="width: 250px; text-align: center;">
        <el-icon :size="48" color="#409eff" style="margin-bottom: 15px;"><School /></el-icon>
        <h3 style="margin: 10px 0; color: #303133;">班级管理</h3>
        <p style="color: #606266; font-size: 14px;">管理班级信息和学员分配</p>
        <el-button class="custom-button" style="margin-top: 15px;" @click="handleMenuClick('class')">进入管理</el-button>
      </div>
      
      <div class="custom-card" style="width: 250px; text-align: center;">
        <el-icon :size="48" color="#409eff" style="margin-bottom: 15px;"><User /></el-icon>
        <h3 style="margin: 10px 0; color: #303133;">学员管理</h3>
        <p style="color: #606266; font-size: 14px;">管理学员信息和学习进度</p>
        <el-button class="custom-button" style="margin-top: 15px;" @click="handleMenuClick('student')">进入管理</el-button>
      </div>
      
      <div class="custom-card" style="width: 250px; text-align: center;">
        <el-icon :size="48" color="#409eff" style="margin-bottom: 15px;"><Setting /></el-icon>
        <h3 style="margin: 10px 0; color: #303133;">系统设置</h3>
        <p style="color: #606266; font-size: 14px;">管理系统信息和员工权限</p>
        <el-button class="custom-button" style="margin-top: 15px;" @click="handleMenuClick('department')">进入管理</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { inject } from 'vue'
import DepartmentChart from '@/components/DepartmentChart.vue'
// 导入Element Plus图标
import { School, User, Setting } from '@element-plus/icons-vue'

// 注入父组件的菜单点击处理函数
const handleMenuClick = inject('handleMenuClick')

// 部门统计数据
const departmentStats = ref([])

// 获取部门统计数据
const fetchDepartmentStats = async () => {
  try {
    const { default: request } = await import('@/utils/request.js')
    
    // 获取所有员工数据
    const empResult = await request.get('/emps', {
      params: { page: 1, pageSize: 1000 }
    })
    
    if (empResult.code === 200) {
      // 获取部门数据
      const deptResult = await request.get('/depts/list', {
        params: { page: 1, pageSize: 100 }
      })
      
      if (deptResult.code === 200) {
        // 统计各部门人数
        const deptMap = {}
        deptResult.data.rows.forEach(dept => {
          deptMap[dept.id] = dept.deptName
        })
        
        const stats = {}
        empResult.data.rows.forEach(emp => {
          const deptName = deptMap[emp.deptId] || '未知部门'
          stats[deptName] = (stats[deptName] || 0) + 1
        })
        
        // 转换为图表所需格式
        departmentStats.value = Object.keys(stats).map(name => ({
          name,
          count: stats[name]
        }))
      }
    }
  } catch (error) {
    console.error('获取部门统计数据失败:', error)
  }
}

onMounted(() => {
  fetchDepartmentStats()
})
</script>

<style scoped>
/* 首页样式 */
</style>