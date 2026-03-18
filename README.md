# 视频下载器 - Vercel 部署指南

## 📁 项目结构
```
video-downloader-api/
├── api/
│   └── resolve.js      # API 解析函数
├── index.html          # 前端页面
├── package.json       # Node.js 配置
├── vercel.json        # Vercel 配置
└── README.md          # 本文件
```

## 🚀 部署步骤

### 方法1: Vercel CLI 部署

```bash
# 1. 进入项目目录
cd video-downloader-api

# 2. 安装 Vercel CLI
npm i -g vercel

# 3. 登录 Vercel
vercel login

# 4. 部署
vercel

# 5. 生产环境部署
vercel --prod
```

### 方法2: Git 部署

1. 推送代码到 GitHub
2. 访问 https://vercel.com
3. 导入 GitHub 项目
4. 点击 Deploy

### 方法3: Vercel 控制台上传

1. 访问 https://vercel.com
2. 新建 Project
3. 选择 "From Dir" 上传整个 `video-downloader-api` 文件夹

## ⚙️ 部署后配置

1. 部署完成后，Vercel 会给你一个域名，如：
   `https://xxx.vercel.app`

2. 编辑 `index.html`，将第 95 行：
   ```javascript
   const API_BASE = 'https://your-project.vercel.app/api/resolve';
   ```
   替换为你的实际域名

3. 重新部署：
   ```bash
   vercel --prod
   ```

## 📱 使用方法

1. 打开部署后的网站
2. 粘贴抖音/视频号链接
3. 点击解析并下载

## 🔧 技术栈

- 前端: HTML + CSS + JavaScript
- 后端: Vercel Serverless Functions (Node.js)
- API: GreenVideo + 星之阁 + 极速API
