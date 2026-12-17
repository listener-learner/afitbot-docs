# AFitBot 文档站

基于 Docusaurus 3 构建的 AFitBot 官方文档与支持站（中文 / English 双语），部署在 GitHub Pages，绑定自定义域名 `docs.afitbot.com`。

- 仓库：<https://github.com/listener-learner/afitbot-docs>（`origin`，`main` 分支）
- 线上地址：<https://docs.afitbot.com>

## 本地开发

```bash
npm install
npm run start      # 开发服务器 http://localhost:3000
```

Windows 下也可直接双击 `start.bat`：先执行一次 `npm run build`，再启动本地预览（`http://localhost:13000`）。

## 构建与预览

```bash
npm run build      # 同时构建 zh-CN（build/）与 en（build/en/）
npm run serve      # 本地预览构建产物
```

## 目录结构

```
docs/                         文档正文（Markdown，9 篇）
  intro/overview.md           认识 AFitBot
  products/                   智能史密斯 smith / 智能伴侣 mate / 健身应用 vision
  company/about.md            关于沸宝
  support/index.md            支持与下载 + FAQ
  legal/                      隐私政策 / 服务条款 / 账号删除
i18n/en/                      英文镜像（与 docs/ 一一对应，路径 /en/...）
  docusaurus-plugin-content-docs/current/...
  docusaurus-theme-classic/   主题文案（可在此覆盖界面字符串）
src/pages/index.js            自定义首页
src/theme/DshShell.js         自定义外壳：Sidebar / Topbar / 面包屑 / 主题及语言切换
src/theme/Layout/index.js     外壳容器（挂在 OriginalLayout 内，隐藏原生 navbar/footer）
src/css/dsh-home.css          外壳与首页样式（全站视觉）
src/css/custom.css            Infima 变量覆写
sidebars.js                   文档侧边栏分组（文档 ID 带目录前缀）
static/img/afitbot/           品牌图与产品图（已压缩，留用 21 张）
static/CNAME                  自定义域名声明
static/.nojekyll              禁止 Jekyll 处理，GitHub Pages 必需
.github/workflows/deploy.yml  GitHub Actions 自动构建部署
上线检查清单.md               上线前逐项核对
```

> 文档正文由 `_scratch/scripts/extract_afitbot_docs.py` + `gen_afitbot_md.py` 从官网静态产物抽取生成，`_scratch/` 已列入 `.gitignore`，不随仓库提交。

## 部署到 GitHub Pages

1. 仓库已创建：`listener-learner/afitbot-docs`，本地 `origin` 已指向该仓库，把代码 push 到 `main` 分支即可（远程为空仓库，首次需 `git push -u origin main`）。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。
3. 在域名注册商的 DNS 后台加一条记录：

   | 类型 | 主机记录 | 记录值 |
   |---|---|---|
   | CNAME | `docs` | `listener-learner.github.io` |

4. 仓库 **Settings → Pages → Custom domain** 填 `docs.afitbot.com` 并保存。
5. push 后 Actions 自动构建部署；DNS 生效后在 Pages 设置里勾选 **Enforce HTTPS**。

## 待确认/替换项

- 部署前人工项：GitHub 仓库 **Settings → Pages** 选择 GitHub Actions、填写 Custom domain 并勾选 Enforce HTTPS；DNS 添加 `docs` → `listener-learner.github.io`（见 `上线检查清单.md`）。
- 搜索使用本地搜索插件 `@easyops-cn/docusaurus-search-local`；当前自定义外壳隐藏了原生 navbar 的搜索框，需确认是否需要在外壳中加搜索入口。
- 侧栏“联系我们”当前展示邮箱，如需二维码入群可替换 `Sidebar` 中的卡片。
