# 部署到 Cloudflare Pages

## 部署步骤

### 1. 本地构建测试

```bash
cd agent-cognitive-health
pnpm install
pnpm build
```

构建完成后，静态文件会生成在 `out` 目录中。

### 2. 通过 Cloudflare Pages 部署

#### 方式一：通过 Git 仓库自动部署（推荐）

1. 将代码推送到 GitHub/GitLab 仓库
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. 进入 **Workers & Pages** > **Create application** > **Pages**
4. 选择 **Connect to Git**
5. 授权并选择你的仓库
6. 配置构建设置：
   - **Framework preset**: Next.js
   - **Build command**: `pnpm build`
   - **Build output directory**: `out`
   - **Root directory**: `agent-cognitive-health`
7. 点击 **Save and Deploy**

#### 方式二：使用 Wrangler CLI 直接部署

```bash
# 安装 Wrangler
npm install -g wrangler

# 登录 Cloudflare
wrangler login

# 构建项目
pnpm build

# 部署到 Cloudflare Pages
wrangler pages deploy out --project-name=openxxx
```

### 3. 配置自定义域名 openxxx.ai

部署完成后：

1. 在 Cloudflare Pages 项目中，进入 **Custom domains**
2. 点击 **Set up a custom domain**
3. 输入 `openxxx.ai`
4. Cloudflare 会自动配置 DNS 记录（如果你的域名在 Cloudflare）
5. 如果域名不在 Cloudflare，需要手动添加 DNS 记录：
   - 类型: `CNAME`
   - 名称: `@`
   - 目标: `your-project.pages.dev`

### 4. 环境变量（如需要）

在 Cloudflare Pages 项目设置中，可以添加环境变量：
- Settings > Environment variables

## 配置说明

- **output: 'export'**: 启用 Next.js 静态导出
- **images.unoptimized**: 禁用图片优化（Cloudflare Pages 静态托管）
- **构建输出**: 静态文件生成在 `out` 目录

## 注意事项

1. 静态导出不支持：
   - API Routes（需要使用 Cloudflare Workers）
   - 服务端渲染（SSR）
   - 增量静态再生（ISR）

2. 当前项目是纯静态页面，完全支持静态导出

3. 每次推送到主分支，Cloudflare Pages 会自动重新部署

## 域名访问

部署完成后，可以通过以下方式访问：
- `https://openxxx.pages.dev` (Cloudflare Pages 默认域名)
- `https://openxxx.ai` (自定义域名配置后)
