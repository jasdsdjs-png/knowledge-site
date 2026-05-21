# 个人知识库

这是一个基于 VitePress 的个人知识网站，内容用 Markdown 维护，并通过 GitHub Pages 发布。

## 本地开发

```powershell
npm.cmd install
npm.cmd run docs:dev
```

## 构建检查

```powershell
npm.cmd run docs:build
```

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库 `knowledge-site`。
2. 将本项目推送到仓库的 `main` 分支。
3. 打开仓库 `Settings -> Pages`，Source 选择 `GitHub Actions`。
4. 等待 Actions 完成后访问 `https://你的GitHub用户名.github.io/knowledge-site/`。
