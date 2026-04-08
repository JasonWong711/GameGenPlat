# GameGenBench - 游戏生成大模型评测平台

GameGenBench 是一个专注于游戏生成领域的大模型/Agent 能力评测平台，提供全面的模型评测、榜单展示、数据集管理和模型对比功能。

## 功能特性

### 核心功能
- **首页**: 平台介绍和核心功能展示
- **评测榜单**: 展示所有参与评测的模型排名和详细评分
- **模型详情**: 查看单个模型的详细评测结果和能力分析
- **模型对比**: 支持多模型雷达图对比分析
- **数据集**: 浏览和管理评测数据集
- **后台管理**: 管理员可维护数据集和评测结果

### 用户权限
- **普通用户**: 浏览榜单、查看模型详情、对比模型、查看数据集
- **管理员**: 维护数据集、编辑评测结果
- **超级管理员**: 分配管理员权限

### 认证方式
- 邮箱验证码登录 (OTP)
- GitHub OAuth 登录

## 技术栈

- **前端**: React 18 + TypeScript + Vite
- **样式**: Tailwind CSS
- **状态管理**: React Context API
- **认证**: Supabase Auth
- **数据库**: Supabase PostgreSQL
- **图标**: Lucide React

## 快速开始

### 环境要求
- Node.js >= 18
- npm 或 pnpm

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 配置环境变量

1. 复制环境变量示例文件：
```bash
cp .env.example .env
```

2. 在 `.env` 文件中填入你的 Supabase 配置：
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. 获取 Supabase 配置：
   - 登录 [Supabase](https://supabase.com)
   - 进入你的项目
   - 点击左侧菜单 "Project Settings" -> "API"
   - 复制 "Project URL" 和 "anon public" API Key

### 启动开发服务器

```bash
npm run dev
# 或
pnpm dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
# 或
pnpm build
```

## 项目结构

```
model_eval/
├── src/
│   ├── components/      # 公共组件
│   │   ├── layout/      # 布局组件
│   │   └── Empty.tsx    # 空状态组件
│   ├── contexts/        # React Context
│   │   ├── AuthContext.tsx   # 认证状态
│   │   └── DataContext.tsx   # 数据状态
│   ├── hooks/           # 自定义 Hooks
│   ├── lib/             # 工具库
│   │   ├── supabase.ts  # Supabase 客户端
│   │   └── utils.ts     # 工具函数
│   ├── pages/           # 页面组件
│   │   ├── Home/        # 首页
│   │   ├── Leaderboard/ # 评测榜单
│   │   ├── ModelDetails/# 模型详情
│   │   ├── Compare/     # 模型对比
│   │   ├── Datasets/    # 数据集列表
│   │   ├── DatasetDetails/ # 数据集详情
│   │   ├── Admin/       # 后台管理
│   │   ├── Login/       # 登录页
│   │   └── Profile/     # 个人中心
│   ├── App.tsx          # 应用入口
│   └── main.tsx         # 渲染入口
├── supabase/
│   └── migrations/      # 数据库迁移文件
├── public/              # 静态资源
├── .env.example         # 环境变量示例
└── package.json
```

## 数据库配置

项目使用 Supabase 作为后端服务。初始化数据库需要执行以下 SQL：

1. 在 Supabase Dashboard 中进入 "SQL Editor"
2. 新建查询，执行 `supabase/migrations/20240317000000_init.sql` 中的内容

### 主要数据表

- `models`: 模型信息
- `datasets`: 数据集信息
- `evaluation_results`: 评测结果
- `user_roles`: 用户角色

## 部署

### 部署到 Vercel

1. 在 Vercel 上导入你的 GitHub 仓库
2. 添加环境变量 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
3. 部署

### 部署到 Netlify

1. 在 Netlify 上连接你的 GitHub 仓库
2. 构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
3. 添加环境变量
4. 部署

## 注意事项

⚠️ **重要**: 永远不要将 `.env` 文件提交到 Git 仓库！该文件已添加到 `.gitignore` 中。

## 参考

- [CNFinBench](https://cnfinbench.opencompass.org.cn/home) - 参考设计风格

## License

MIT
