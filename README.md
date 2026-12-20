# Nota Website

[NotaKit 开发者官网](https://notaprojects.github.io/NotaWebsite/)。首页和 [Playground](docs/playground.md) 共享谱例，分别从 `/` 和 `/playground/` 进入。完整制谱使用 [Nota Studio](https://nota.tonyliu.net/)。

## 本地开发

使用 Node.js 26 和 pnpm 12。独立安装不需要 Rust 或相邻的源码仓库。

- `pnpm install --frozen-lockfile` 安装依赖。
- `pnpm dev` 启动开发服务器。
- `pnpm build` 检查类型、打包两个页面并收集许可到 `dist/`。
- `pnpm test:browser` 在 4181 端口预览构建结果，使用 Chrome 验证页面、交互、打印与文件往返。

## 组件版本

首版页面、谱例与测试从 [NotaKit](https://github.com/NotaProjects/NotaKit) 拆出。网站使用 Core、Vue、Audio 和 Formats 的公开入口，浏览器测试另用 Editor 生成草稿。页脚显示实际安装的 Vue 组件包版本。

五个包由 pnpm 从 [NotaKit Releases](https://github.com/NotaProjects/NotaKit/releases) 安装。升级时统一更新 package.json 中的版本和下载地址，核对 SHA256SUMS，运行 `pnpm install` 更新锁文件并执行浏览器测试。

## 发布

在本仓库启用 GitHub Pages 的 GitHub Actions 来源。新建指向本仓库 main 历史的正式标签（例如 `v0.1.0`）后，[工作流](.github/workflows/pages.yml) 构建并测试，通过后部署到 Pages。相对资源路径支持项目子目录。网站版本独立于 SDK，发布 SDK 不会更新该站点。
