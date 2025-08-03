<template>
  <div>
    <h2 class="custom-title">学员管理</h2>
    <p style="color: #606266; margin-bottom: 20px;">在这里您可以管理学员信息</p>
    
    <div class="custom-card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <el-input placeholder="搜索学员..." style="width: 300px;" class="custom-input">
          <template #prefix>
            <el-icon><search /></el-icon>
          </template>
        </el-input>
        <el-button class="custom-button">
          <el-icon><plus /></el-icon> 添加学员
        </el-button>
      </div>
      
      <el-table :data="studentData" class="custom-table" style="width: 100%;">
        <el-table-column prop="id" label="学员ID" width="100"></el-table-column>
        <el-table-column prop="name" label="姓名"></el-table-column>
        <el-table-column prop="class" label="班级"></el-table-column>
        <el-table-column prop="phone" label="联系电话"></el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '在读' ? 'success' : 'info'">{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" style="color: #409eff; padding: 0;">编辑</el-button>
            <el-button size="small" style="color: #f56c6c; padding: 0; margin-left: 10px;">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div style="margin-top: 20px; display: flex; justify-content: flex-end;">
        <el-pagination
          layout="prev, pager, next"
          :total="100"
          :page-size="10"
          background
        />
      </div>
    </div>
  </div>
</template>

<script setup>
// 学员管理组件逻辑
</script>

<style scoped>
/* 学员管理样式 */
</style>