import { createRouter, createWebHistory } from 'vue-router'

// 定义路由组件
// 可以从其他文件导入组件
const Home = () => import('../views/Home.vue')
const Login = () => import('../views/Login.vue')
const ClassManagement = () => import('../views/ClassManagement.vue')
const StudentManagement = () => import('../views/StudentManagement.vue')
const DepartmentManagement = () => import('../views/DepartmentManagement.vue')
const EmployeeManagement = () => import('../views/EmployeeManagement.vue')

// 路由配置
const routes = [
  // 登录页（独立页面）
  { 
    path: '/login', 
    name: 'login', 
    component: Login
  },
  
  // 布局页面（包含侧边栏和顶栏）
  {
    path: '/',
    component: () => import('../views/Layout.vue'),
    redirect: '/home',
    children: [
      { path: '/home', name: 'home', component: Home },
      { path: '/class', name: 'class', component: ClassManagement },
      { path: '/student', name: 'student', component: StudentManagement },
      { path: '/department', name: 'department', component: DepartmentManagement },
      { path: '/employee', name: 'employee', component: EmployeeManagement }
    ]
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局路由守卫
router.beforeEach((to, from, next) => {
  // 不需要登录的页面路径
  const whiteList = ['/login']
  
  // 获取token
  const token = localStorage.getItem('token')
  
  // 如果在白名单中，直接放行（登录页独立显示）
  if (whiteList.includes(to.path)) {
    next()
  } else {
    // 不在白名单中，检查token
    if (!token) {
      // 没有token，跳转到登录页
      next('/login')
    } else {
      // 有token，放行
      next()
    }
  }
})

// 导出路由实例
export default router