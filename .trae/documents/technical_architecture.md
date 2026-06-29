## 1. Architecture Design

```mermaid
flowchart TD
    A[用户浏览器] -->|HTTP请求| B[前端应用 React]
    B -->|上传PDF文件| C[后端 Express]
    C -->|合并PDF| D[pdf-lib库]
    D -->|返回合并文件| C
    C -->|返回下载链接| B
    B -->|触发下载| A
```

## 2. Technology Description

- **Frontend**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **Initialization Tool**: vite-init (react-express-ts模板)
- **Backend**: Express@4 + TypeScript
- **PDF Processing**: pdf-lib@1.17.1 (用于合并PDF文件)
- **File Upload**: multer (用于处理文件上传)

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | 首页，包含文件上传和合并功能 |

## 4. API Definitions

### 4.1 上传并合并PDF

**POST /api/merge-pdf**

请求体 (multipart/form-data):
| 字段名 | 类型 | 说明 |
|--------|------|------|
| files | File[] | PDF文件数组 |

成功响应 (200 OK):
```typescript
{
  success: true,
  filename: string,
  url: string,
  size: number
}
```

失败响应 (400/500):
```typescript
{
  success: false,
  message: string
}
```

### 4.2 下载合并后的PDF

**GET /api/download/:filename**

响应: 返回合并后的PDF文件流

## 5. Server Architecture Diagram

```mermaid
flowchart TD
    A[Express Router] --> B[PDFController]
    B --> C[PDFService]
    C --> D[pdf-lib]
    C --> E[文件系统]
```

### 5.1 Controller层
- PDFController: 处理HTTP请求，解析上传的文件，调用Service层

### 5.2 Service层
- PDFService: 核心业务逻辑，使用pdf-lib合并PDF文件，管理临时文件

## 6. Data Model

本项目不涉及数据库存储，PDF文件仅在服务器临时存储，下载后清理。

### 6.1 文件存储方案
- 上传的PDF文件临时存储在 `api/uploads/` 目录
- 合并后的PDF文件存储在 `api/downloads/` 目录
- 使用定时任务或下载后清理临时文件

## 7. 项目结构

```
mypdf/
├── src/                      # 前端代码
│   ├── components/           # React组件
│   │   ├── FileUploader.tsx  # 文件上传组件
│   │   ├── FileList.tsx      # 文件列表组件
│   │   └── DownloadArea.tsx  # 下载区域组件
│   ├── pages/                # 页面
│   │   └── Home.tsx          # 首页
│   ├── utils/                # 工具函数
│   │   └── api.ts            # API调用封装
│   ├── App.tsx               # 主应用组件
│   └── main.tsx              # 入口文件
├── api/                      # 后端代码
│   ├── controllers/          # 控制器
│   │   └── pdfController.ts  # PDF处理控制器
│   ├── services/             # 服务层
│   │   └── pdfService.ts     # PDF合并服务
│   ├── routes/               # 路由
│   │   └── pdfRoutes.ts      # PDF相关路由
│   ├── uploads/              # 上传文件临时存储
│   ├── downloads/            # 合并后文件存储
│   └── server.ts             # 服务器入口文件
├── package.json              # 项目依赖
├── vite.config.ts            # Vite配置
├── tailwind.config.js        # Tailwind配置
└── tsconfig.json             # TypeScript配置
```

## 8. 关键依赖

| 依赖 | 版本 | 用途 |
|------|------|------|
| react | ^18.2.0 | 前端框架 |
| react-dom | ^18.2.0 | React DOM渲染 |
| typescript | ^5.2.2 | 类型检查 |
| tailwindcss | ^3.4.1 | CSS框架 |
| vite | ^5.0.8 | 构建工具 |
| express | ^4.18.2 | 后端框架 |
| pdf-lib | ^1.17.1 | PDF合并处理 |
| multer | ^1.4.5-lts.1 | 文件上传处理 |
| lucide-react | ^0.294.0 | 图标库 |
