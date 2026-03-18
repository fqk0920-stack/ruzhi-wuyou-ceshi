# 入职无忧 - 一键部署脚本

Write-Host "=== 开始部署到 GitHub Pages ===" -ForegroundColor Green

# 检查 Node.js
try {
    node --version | Out-Null
} catch {
    Write-Host "错误: 未安装 Node.js" -ForegroundColor Red
    exit 1
}

# 检查 Git
try {
    git --version | Out-Null
} catch {
    Write-Host "错误: 未安装 Git" -ForegroundColor Red
    exit 1
}

# 安装依赖
Write-Host "`n[1/4] 安装依赖..." -ForegroundColor Yellow
npm install

# 构建项目
Write-Host "`n[2/4] 构建项目..." -ForegroundColor Yellow
npm run build

# 检查 dist 文件夹
if (-not (Test-Path "dist")) {
    Write-Host "错误: 构建失败，dist 文件夹不存在" -ForegroundColor Red
    exit 1
}

# 初始化 Git (如未初始化)
if (-not (Test-Path ".git")) {
    Write-Host "`n[3/4] 初始化 Git 仓库..." -ForegroundColor Yellow
    git init
    git branch -m main
}

# 添加文件
Write-Host "`n[4/4] 提交并推送到 GitHub..." -ForegroundColor Yellow

git add .
git commit -m "Deploy to GitHub Pages"

# 检查远程仓库
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host "请输入 GitHub 仓库地址:" -ForegroundColor Cyan
    $repo = Read-Host "(例如: https://github.com/fqk0920-stack/ruzhi-wuyou-ceshi.git)"
    git remote add origin $repo
}

# 推送到 main 分支
git push -u origin main --force

# 使用 gh-pages 分支部署
Write-Host "`n创建 gh-pages 分支用于部署..." -ForegroundColor Yellow
git subtree split --prefix dist -b gh-pages
git push origin gh-pages --force

Write-Host "`n=== 部署完成 ===" -ForegroundColor Green
Write-Host "请在 GitHub 仓库设置中启用 GitHub Pages:" -ForegroundColor Cyan
Write-Host "Settings -> Pages -> Source -> gh-pages" -ForegroundColor Cyan
