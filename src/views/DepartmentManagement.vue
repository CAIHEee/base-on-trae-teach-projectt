<template>
  <div>
    <h2 class="custom-title">部门管理</h2>
    <p style="color: #606266; margin-bottom: 20px;">在这里您可以管理部门信息和员工权限</p>
    
    <div class="custom-card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <el-input 
            v-model="searchForm.name" 
            placeholder="搜索部门..." 
            style="width: 300px;" 
            class="custom-input"
            @keyup.enter="handleSearch"
          >
            <template #prefix>
              <el-icon><search /></el-icon>
            </template>
          </el-input>
          <el-button @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
        <el-button class="custom-button" @click="dialogVisible = true">
          <el-icon><plus /></el-icon> 添加部门
        </el-button>
      </div>
      
      <el-table :data="departmentData" class="custom-table" style="width: 100%;">
        <el-table-column prop="id" label="部门ID" width="100"></el-table-column>
        <el-table-column prop="deptName" label="部门名称"></el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="200">
          <template #default="scope">
            {{ formatDate(scope.row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" width="200">
          <template #default="scope">
            {{ formatDate(scope.row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" type="primary" @click="handleEdit(scope.row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)" style="margin-left: 10px;">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div style="margin-top: 20px; display: flex; justify-content: flex-end;">
        <el-pagination
          layout="prev, pager, next"
          :total="pagination.total"
          :page-size="pagination.pageSize"
          :current-page="pagination.currentPage"
          @current-change="handlePageChange"
          background
        />
      </div>
    </div>

    <!-- 添加部门弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="editForm.id ? '编辑部门' : '添加部门'"
      width="500px"
      :before-close="handleCloseDialog"
    >
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="部门名称">
          <el-input 
            v-model="editForm.deptName" 
            placeholder="请输入部门名称"
            maxlength="20"
            show-word-limit
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="editForm.id ? handleEditConfirm() : handleAddConfirm()" :loading="loading">
            确定
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { Search, Plus, Edit, Delete } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

// 部门数据
const departmentData = ref([])

// 分页配置
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 搜索条件
const searchForm = reactive({
  name: ''
})

// 添加/编辑部门弹窗相关
const dialogVisible = ref(false)
const loading = ref(false)
const editForm = reactive({
  id: null,
  deptName: ''
})

// 时间格式化函数
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

// 获取部门列表
const fetchDepartments = async () => {
  try {
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: '/depts/list',
      method: 'get',
      params: {
        page: pagination.currentPage,
        pageSize: pagination.pageSize
      }
    })

    if (result.code === 200) {
      // 如果有搜索条件，前端过滤数据
      if (searchForm.name) {
        const filteredData = result.data.rows.filter(dept => 
          dept.deptName && dept.deptName.toLowerCase().includes(searchForm.name.toLowerCase())
        )
        departmentData.value = filteredData
        pagination.total = filteredData.length
      } else {
        departmentData.value = result.data.rows
        pagination.total = result.data.total
      }
    } else {
      console.error('获取部门列表失败:', result.msg)
    }
  } catch (error) {
    console.error('获取部门列表失败:', error)
  }
}

// 搜索部门
const handleSearch = () => {
  pagination.currentPage = 1
  fetchDepartments()
}

// 重置搜索
const handleReset = () => {
  searchForm.name = ''
  pagination.currentPage = 1
  fetchDepartments()
}

// 关闭弹窗
const handleCloseDialog = () => {
  dialogVisible.value = false
  editForm.id = null
  editForm.deptName = ''
}

// 确认添加部门
const handleAddConfirm = async () => {
  if (!editForm.deptName.trim()) {
    ElMessage.error('请输入部门名称')
    return
  }
  
  try {
    loading.value = true
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: '/depts',
      method: 'post',
      data: { deptName: editForm.deptName.trim() }
    })
    
    if (result.code === 200) {
      ElMessage.success('添加部门成功')
      dialogVisible.value = false
      editForm.deptName = ''
      fetchDepartments()
    } else {
      ElMessage.error('添加部门失败: ' + result.msg)
    }
  } catch (error) {
    console.error('添加部门失败:', error)
    ElMessage.error('添加部门失败')
  } finally {
    loading.value = false
  }
}

// 编辑部门
const handleEdit = (row) => {
  // 设置编辑表单数据
  editForm.id = row.id;
  editForm.deptName = row.deptName;
  // 打开弹窗
  dialogVisible.value = true;
}

// 确认编辑部门
const handleEditConfirm = async () => {
  if (!editForm.deptName.trim()) {
    ElMessage.error('请输入部门名称')
    return
  }
  
  try {
    loading.value = true
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: '/depts',
      method: 'put',
      data: { id: editForm.id, deptName: editForm.deptName.trim() }
    })
    
    if (result.code === 200) {
      ElMessage.success('修改部门成功')
      dialogVisible.value = false
      editForm.id = null
      editForm.deptName = ''
      fetchDepartments()
    } else {
      ElMessage.error('修改部门失败: ' + result.msg)
    }
  } catch (error) {
    console.error('修改部门失败:', error)
    ElMessage.error('修改部门失败')
  } finally {
    loading.value = false
  }
}

// 删除部门
const handleDelete = async (row) => {
  try {
    if (!confirm(`确定要删除部门 "${row.deptName}" 吗?`)) return;
    
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: `/depts/${row.id}`,
      method: 'delete'
    })
    
    if (result.code === 200) {
      ElMessage.success('删除部门成功')
      fetchDepartments()
    } else {
      ElMessage.error('删除部门失败: ' + result.msg)
    }
  } catch (error) {
    console.error('删除部门失败:', error)
    ElMessage.error('删除部门失败')
  }
}

// 分页变化
const handlePageChange = (page) => {
  pagination.currentPage = page
  fetchDepartments()
}

// 初始化获取数据
onMounted(() => {
  fetchDepartments()
})
</script>

<style scoped>
/* 部门管理样式 */
.custom-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
}

.custom-title {
  color: #303133;
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  position: relative;
}

.custom-title::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 40px;
  height: 4px;
  background: #409eff;
  border-radius: 2px;
}

.custom-button {
  background: #409eff;
  border-color: #409eff;
  color: white;
}

.custom-input {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}

.custom-table {
  width: 100%;
}
</style>