# GitHub 部署指南

## 步骤1：在GitHub上创建新仓库

1. 登录 [GitHub](https://github.com)
2. 点击右上角的 "+" → "New repository"
3. 填写仓库名称（如：vue-management-system）
4. 选择公开(Public)或私有(Private)
5. 不要勾选 "Initialize this repository with a README"
6. 点击 "Create repository"

## 步骤2：将本地代码推送到GitHub

在终端中执行以下命令：

```bash
# 添加远程仓库地址（替换为你的仓库地址）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送到主分支
git branch -M main
git push -u origin main
```

## 步骤3：启用GitHub Pages

1. 进入你的GitHub仓库页面
2. 点击 "Settings" → 左侧菜单 "Pages"
3. 在 "Source" 下拉菜单中选择 "Deploy from a branch"
4. 选择 "main" 分支和 "/ (root)" 目录
5. 点击 "Save"

## 步骤4：构建并部署

### 方法1：手动构建

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 将dist文件夹的内容推送到gh-pages分支
git checkout --orphan gh-pages
git rm -rf .
git add dist -f
git mv dist/* .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

### 方法2：使用GitHub Actions自动部署

创建 `.github/workflows/deploy.yml` 文件：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## 访问你的应用

部署完成后，访问：`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

## 注意事项

1. 确保vite.config.js中的base路径配置正确：
   ```javascript
   export default defineConfig({
     base: '/YOUR_REPO_NAME/',
     // ...其他配置
   })
   ```

2. 如果使用自定义域名，请参考GitHub Pages文档配置CNAME文件

3. 每次推送代码到main分支后，GitHub Actions会自动构建并部署