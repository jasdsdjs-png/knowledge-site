# Markdown 写作流程

这个页面记录维护知识库时的最小工作流。

## 新增文章

1. 在 `docs/notes/` 下选择一个分类目录。
2. 新建一个 `.md` 文件，文件名使用英文小写和连字符。
3. 在 `docs/.vitepress/config.mts` 的 `sidebar` 中加入文章链接。
4. 本地运行预览，确认导航和搜索可用。

## 推荐格式

```markdown
# 文章标题

一句话说明这篇文章解决什么问题。

## 背景

## 关键结论

## 过程记录

## 参考资料
```

## 发布流程

```powershell
npm.cmd run docs:build
git add .
git commit -m "Add new note"
git push
```

推送到 GitHub 后，GitHub Actions 会自动构建并发布到 GitHub Pages。
