# 入职无忧 - 自动部署脚本

## 使用方法

### 1. 安装 GitHub CLI
```powershell
# 使用 winget 安装
winget install GitHub.cli
```

或者手动下载：https://github.com/cli/cli/releases

### 2. 登录 GitHub
```powershell
gh auth login
```
按提示选择：
- GitHub.com
- HTTPS
- Yes (登录)
- 输入 Personal Access Token

### 3. 运行部署脚本
```powershell
.\deploy.ps1
```

## 部署流程说明

1. 安装依赖: `npm install`
2. 构建项目: `npm run build`
3. 初始化 Git (如未初始化)
4. 推送到 GitHub (使用 gh-pages 分支)
5. 自动触发 GitHub Pages 部署
