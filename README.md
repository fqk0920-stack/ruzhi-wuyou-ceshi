# 入职无忧 - 大学生入职法律风险一站式智能守护

## 项目简介

入职无忧是一个面向大学生（含应届生、实习生）的入职前法律风险"AI私教"与"合规顾问"平台。将复杂的劳动法律法规转化为针对"第一份工作"具体场景的、易懂、可操作的个性化指引与保护工具。

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI组件库**: Ant Design 5
- **路由**: React Router 6
- **状态管理**: React Hooks

## 功能模块

### 1. 智能风险扫描与问答
- 对话式AI交互
- 合同文件上传与OCR识别
- 风险智能分析（高/中/低风险标注）

### 2. 个性化SOP生成器
- 场景化SOP生成
- 任务清单管理
- 进度可视化

### 3. 案例增强与信心建立
- 相似案例匹配
- 案例详情查看
- 胜诉率统计

### 4. 智能文档生成器
- 文档模板库
- 智能填充
- PDF/Word导出

### 5. 公司风险速查
- 公司信息查询
- 风险等级评估
- 数据可视化

### 6. 个人中心
- 历史记录
- 收藏夹
- 账户设置

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
ruzhi-wuyou/
├── src/
│   ├── components/     # 公共组件
│   │   └── Layout/     # 布局组件
│   ├── pages/          # 页面组件
│   │   ├── Home/      # 首页
│   │   ├── Chat/      # 智能问答
│   │   ├── SOP/       # SOP生成器
│   │   ├── Cases/     # 案例库
│   │   ├── Documents/ # 文档生成
│   │   ├── Company/   # 公司查询
│   │   └── Profile/   # 个人中心
│   ├── App.tsx        # 应用入口
│   ├── main.tsx       # 渲染入口
│   └── index.css      # 全局样式
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

移动端：
- iOS Safari 14+
- Android Chrome 90+

## 后续扩展

- [ ] 移动端App开发
- [ ] 微信小程序
- [ ] 浏览器插件
- [ ] API开放平台
- [ ] 多语言支持

## License

MIT
