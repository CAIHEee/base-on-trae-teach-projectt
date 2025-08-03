<template>
  <div>
    <h2 class="custom-title">员工管理</h2>
    <p style="color: #606266; margin-bottom: 20px;">在这里您可以管理员工信息和权限设置</p>
    
    <div class="custom-card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <el-input v-model="searchForm.name" placeholder="搜索员工姓名..." style="width: 200px;" class="custom-input">
            <template #prefix>
              <el-icon><search /></el-icon>
            </template>
          </el-input>
          <el-button class="custom-button" @click="handleSearch">
            搜索
          </el-button>
          <el-button class="custom-button" @click="handleReset">
            重置
          </el-button>
        </div>
        <el-button class="custom-button" @click="dialogVisible = true">
          <el-icon><plus /></el-icon> 添加员工
        </el-button>
      </div>
      
      <el-table :data="employeeData" class="custom-table" style="width: 100%;">
        <el-table-column prop="id" label="员工ID" width="100"></el-table-column>
        <el-table-column prop="realname" label="姓名" width="120"></el-table-column>
        <el-table-column label="头像" width="100">
          <template #default="scope">
            <img v-if="scope && scope.row && scope.row.avatar" :src="scope.row.avatar" style="width: 50px; height: 50px; border-radius: 50%;" />
            <span v-else>无头像</span>
          </template>
        </el-table-column>
        <el-table-column prop="deptName" label="部门"></el-table-column>
        <el-table-column prop="position" label="职位"></el-table-column>
        <el-table-column prop="entryDate" label="入职时间" width="120">
          <template #default="scope">
            {{ formatDate(scope.row.entryDate) }}
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="最后更新时间" width="170">
          <template #default="scope">
            {{ formatDate(scope.row.updateTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250">
          <template #default="scope">
            <el-button size="small" type="primary" @click="handleEdit(scope.row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" type="success" @click="handleViewExperience(scope.row)" style="margin-left: 10px;">
              <el-icon><View /></el-icon>
              查看经历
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

    <!-- 添加/编辑员工弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="editForm.id ? '编辑员工' : '添加员工'"
      width="800px"
      :before-close="handleCloseDialog"
    >
      <el-form :model="editForm" label-width="100px">
        <!-- 第一行: 用户名 和 姓名 -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="用户名">
              <el-input 
                v-model="editForm.username" 
                placeholder="请输入用户名"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名">
              <el-input 
                v-model="editForm.realname" 
                placeholder="请输入姓名"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第二行: 性别 和 手机号 -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="性别">
              <el-select v-model="editForm.gender" placeholder="请选择性别" style="width: 100%;">
                <el-option label="男" :value="1"></el-option>
                <el-option label="女" :value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号">
              <el-input 
                v-model="editForm.phone" 
                placeholder="请输入手机号"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第三行: 职位 和 薪资 -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="职位">
              <el-select v-model="editForm.position" placeholder="请选择职位" style="width: 100%;">
                <el-option 
                  v-for="item in positions" 
                  :key="item.value" 
                  :label="item.label" 
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="薪资">
              <el-input 
                v-model="editForm.salary" 
                placeholder="请输入薪资"
                type="number"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第四行: 所属部门 和 入职日期 -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="所属部门">
              <el-select v-model="editForm.deptId" placeholder="请选择部门" style="width: 100%;">
                <el-option 
                  v-for="dept in departments" 
                  :key="dept.id" 
                  :label="dept.deptName" 
                  :value="dept.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入职日期">
              <el-date-picker 
                v-model="editForm.entryDate" 
                type="date" 
                placeholder="请选择入职日期" 
                style="width: 100%;"
                value-format="YYYY-MM-DD"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第五行: 头像 -->
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="头像">
              <el-upload
                class="avatar-uploader"
                action="/upload"
                :show-file-list="false"
                :on-success="handleAvatarSuccess"
                :before-upload="beforeAvatarUpload"
              >
                <img v-if="editForm.avatar" :src="editForm.avatar" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第六行: 工作经历 -->
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="工作经历">
              <el-button @click="addExperience" size="small">新增工作经历</el-button>
              <div v-for="(exp, index) in editForm.exprList" :key="index" style="margin-top: 10px; border: 1px solid #dcdfe6; padding: 10px; border-radius: 4px;">
                <el-row :gutter="20">
                  <el-col :span="10">
                    <el-form-item label="开始时间" label-width="80px">
                      <el-date-picker
                        v-model="exp.startDate"
                        type="date"
                        placeholder="开始时间"
                        value-format="YYYY-MM-DD"
                        style="width: 100%;"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="10">
                    <el-form-item label="结束时间" label-width="80px">
                      <el-date-picker
                        v-model="exp.endDate"
                        type="date"
                        placeholder="结束时间"
                        value-format="YYYY-MM-DD"
                        style="width: 100%;"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="4">
                    <div style="display: flex; justify-content: flex-end; align-items: center; height: 100%;">
                      <el-button @click="removeExperience(index)" type="danger" size="small" circle>
                        <el-icon><Delete /></el-icon>
                      </el-button>
                    </div>
                  </el-col>
                </el-row>
                <el-row :gutter="20" style="margin-top: 10px;">
                  <el-col :span="12">
                    <el-form-item label="公司名称" label-width="80px">
                      <el-input v-model="exp.companyName" placeholder="请输入公司名称"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="担任职位" label-width="80px">
                      <el-input v-model="exp.position" placeholder="请输入职位"></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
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
    
    <!-- 查看工作经历弹窗 -->
    <el-dialog
      v-model="experienceDialogVisible"
      title="工作经历"
      width="600px"
    >
      <div v-if="currentExperience.length > 0">
        <div v-for="(exp, index) in currentExperience" :key="index" style="margin-bottom: 20px; padding: 10px; border: 1px solid #ebeef5; border-radius: 4px;">
          <el-row :gutter="20">
            <el-col :span="24">
              <div style="font-weight: bold; margin-bottom: 10px;">经历 {{ index + 1 }}</div>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <div style="display: flex;">
                <span style="width: 80px; color: #999;">开始时间:</span>
                <span>{{ exp.startDate || '未填写' }}</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div style="display: flex;">
                <span style="width: 80px; color: #999;">结束时间:</span>
                <span>{{ exp.endDate || '未填写' }}</span>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="20" style="margin-top: 10px;">
            <el-col :span="12">
              <div style="display: flex;">
                <span style="width: 80px; color: #999;">公司名称:</span>
                <span>{{ exp.companyName || '未填写' }}</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div style="display: flex;">
                <span style="width: 80px; color: #999;">担任职位:</span>
                <span>{{ exp.position || '未填写' }}</span>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
      <div v-else>
        <el-empty description="暂无工作经历" />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="experienceDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { Search, Plus, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 员工数据
const employeeData = ref([])

// 分页配置
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0
})

// 搜索表单
const searchForm = reactive({
  name: ''
})

// 添加/编辑员工弹窗相关
const dialogVisible = ref(false)
const loading = ref(false)
const editForm = reactive({
  id: null,
  username: '',
  password: '',
  realname: '',
  gender: '',
  phone: '',
  idNumber: '',
  position: '',
  salary: '',
  deptId: '',
  entryDate: '',
  avatar: '',
  exprList: []
})

// 查看工作经历弹窗相关
const experienceDialogVisible = ref(false)
const currentExperience = ref([])

// 部门数据
const departments = ref([])

// 职位数据
const positions = ref([
  { value: '1', label: '班主任' },
  { value: '2', label: '讲师' },
  { value: '3', label: '学工主管' },
  { value: '4', label: '教研主管' }
])

// 获取职位标签
const getPositionLabel = (value) => {
  const position = positions.value.find(item => item.value === value);
  return position ? position.label : '';
}

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 获取员工列表
const fetchEmployees = async () => {
  try {
    const { default: request } = await import('@/utils/request.js')
    const params = {
      page: pagination.currentPage,
      pageSize: pagination.pageSize,
      sortField: 'id',
      sortOrder: 'asc'
    }
    if (searchForm.name) {
      params.name = searchForm.name
    }
    const result = await request({
      url: '/emps',
      method: 'get',
      params
    })
    employeeData.value = result.data.rows
    pagination.total = result.data.total
  } catch (error) {
    console.error('获取员工列表失败:', error)
  }
}

// 获取部门列表
const fetchDepartments = async () => {
  try {
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: '/depts/list',
      method: 'get',
      params: { page: 1, pageSize: 100 }
    })
    departments.value = result.data.rows
  } catch (error) {
    console.error('获取部门列表失败:', error)
  }
}

// 搜索员工
const handleSearch = () => {
  pagination.currentPage = 1
  fetchEmployees()
}

// 重置搜索
const handleReset = () => {
  searchForm.name = ''
  pagination.currentPage = 1
  fetchEmployees()
}

// 关闭弹窗
const handleCloseDialog = () => {
  dialogVisible.value = false
  // 重置表单
  editForm.id = null
  editForm.username = ''
  editForm.password = ''
  editForm.realname = ''
  editForm.gender = ''
  editForm.phone = ''
  editForm.idNumber = ''
  editForm.position = ''
  editForm.salary = ''
  editForm.deptId = ''
  editForm.entryDate = ''
  editForm.avatar = ''
  editForm.exprList = []
}

// 新增工作经历
const addExperience = () => {
  editForm.exprList.push({
    startDate: '',
    endDate: '',
    companyName: '',
    position: ''
  })
}

// 删除工作经历
const removeExperience = (index) => {
  editForm.exprList.splice(index, 1)
}

// 头像上传成功
const handleAvatarSuccess = (response, uploadFile) => {
  if (response.code === 200) {
    editForm.avatar = response.data
  } else {
    ElMessage.error('上传头像失败: ' + response.msg)
  }
}

// 头像上传前检查
const beforeAvatarUpload = (rawFile) => {
  if (rawFile.type !== 'image/jpeg' && rawFile.type !== 'image/png') {
    ElMessage.error('头像必须是 JPG 或 PNG 格式!')
    return false
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('头像大小不能超过 2MB!')
    return false
  }
  return true
}

// 确认添加员工
const handleAddConfirm = async () => {
  // 表单验证
  if (!editForm.username.trim()) {
    ElMessage.error('请输入用户名')
    return
  }
  if (!editForm.realname.trim()) {
    ElMessage.error('请输入姓名')
    return
  }
  if (!editForm.gender) {
    ElMessage.error('请选择性别')
    return
  }
  if (!editForm.phone.trim()) {
    ElMessage.error('请输入手机号')
    return
  }
  if (!editForm.position) {
    ElMessage.error('请选择职位')
    return
  }
  if (!editForm.deptId) {
    ElMessage.error('请选择所属部门')
    return
  }
  if (!editForm.entryDate) {
    ElMessage.error('请选择入职日期')
    return
  }
  
  // 为新增员工设置默认密码和身份证号
  if (!editForm.id) {
    editForm.password = '123456'
    editForm.idNumber = '110101199001011234'
  }
  
  try {
    loading.value = true
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: '/emps',
      method: 'post',
      data: editForm
    })
    
    if (result.code === 200) {
      ElMessage.success('添加员工成功');
      dialogVisible.value = false;
      handleCloseDialog();
      fetchEmployees();
    } else {
      ElMessage.error('添加员工失败: ' + result.msg);
    }
  } catch (error) {
    console.error('添加员工失败:', error);
    ElMessage.error('添加员工失败');
  } finally {
    loading.value = false
  }
}

// 编辑员工
const handleEdit = (row) => {
  // 获取员工详情
  fetchEmployeeDetail(row.id);
}

// 获取员工详情
const fetchEmployeeDetail = async (id) => {
  try {
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: `/emps/${id}`,
      method: 'get'
    })
    
    if (result.code === 200) {
      // 设置编辑表单数据
      Object.assign(editForm, result.data);
      // 打开弹窗
      dialogVisible.value = true;
    } else {
      ElMessage.error('获取员工详情失败: ' + result.msg);
    }
  } catch (error) {
    console.error('获取员工详情失败:', error);
    ElMessage.error('获取员工详情失败');
  }
}

// 确认编辑员工
const handleEditConfirm = async () => {
  // 表单验证
  if (!editForm.username.trim()) {
    ElMessage.error('请输入用户名')
    return
  }
  if (!editForm.realname.trim()) {
    ElMessage.error('请输入姓名')
    return
  }
  if (!editForm.gender) {
    ElMessage.error('请选择性别')
    return
  }
  if (!editForm.phone.trim()) {
    ElMessage.error('请输入手机号')
    return
  }
  if (!editForm.position) {
    ElMessage.error('请选择职位')
    return
  }
  if (!editForm.deptId) {
    ElMessage.error('请选择所属部门')
    return
  }
  if (!editForm.entryDate) {
    ElMessage.error('请选择入职日期')
    return
  }
  
  try {
    loading.value = true
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: '/emps',
      method: 'put',
      data: editForm
    })
    
    if (result.code === 200) {
      ElMessage.success('编辑员工成功');
      dialogVisible.value = false;
      handleCloseDialog();
      fetchEmployees();
    } else {
      ElMessage.error('编辑员工失败: ' + result.msg);
    }
  } catch (error) {
    console.error('编辑员工失败:', error);
    ElMessage.error('编辑员工失败');
  } finally {
    loading.value = false
  }
}

// 查看工作经历
const handleViewExperience = async (row) => {
  try {
    // 从后端获取员工详细信息，包括工作经历
    const response = await fetch(`/emps/${row.id}`);
    const result = await response.json();
    
    if (result.code === 200) {
      const employeeDetail = result.data;
      if (!employeeDetail.exprList || employeeDetail.exprList.length === 0) {
        ElMessage.info('该员工暂无工作经历');
        return;
      }
      currentExperience.value = employeeDetail.exprList;
      experienceDialogVisible.value = true;
    } else {
      ElMessage.error('获取员工工作经历失败: ' + result.msg);
    }
  } catch (error) {
    console.error('获取员工工作经历失败:', error);
    ElMessage.error('获取员工工作经历失败');
  }
}

// 删除员工
const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除员工 "${row.realname}" 吗?`,
      '删除员工',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
    
    const { default: request } = await import('@/utils/request.js')
    const result = await request({
      url: '/emps',
      method: 'delete',
      params: { ids: row.id }
    })
    
    if (result.code === 200) {
      ElMessage.success('删除员工成功');
      fetchEmployees();
    } else {
      ElMessage.error('删除员工失败: ' + result.msg);
    }
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除员工失败:', error);
      ElMessage.error('删除员工失败');
    }
  }
}

// 分页变化
const handlePageChange = (page) => {
  pagination.currentPage = page
  fetchEmployees()
}

// 初始化获取数据
onMounted(() => {
  fetchEmployees()
  fetchDepartments()
})
</script>

<style scoped>
/* 员工管理样式 */
.avatar-uploader .avatar {
  width: 90px;
  height: 90px;
  display: block;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 90px;
  height: 90px;
  text-align: center;
}
</style>