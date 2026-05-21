import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '个人知识库',
  description: '整理技术笔记、学习记录和工具方法的个人知识网站',
  base: '/knowledge-site/',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '技术笔记', link: '/notes/tech/cpp-async-server' },
      { text: '学习记录', link: '/notes/learning/numerical-methods' },
      { text: '工具方法', link: '/notes/tools/markdown-workflow' }
    ],
    sidebar: [
      {
        text: '技术笔记',
        items: [
          { text: 'C++ 异步服务端笔记', link: '/notes/tech/cpp-async-server' }
        ]
      },
      {
        text: '学习记录',
        items: [
          { text: '数值计算学习记录', link: '/notes/learning/numerical-methods' }
        ]
      },
      {
        text: '工具方法',
        items: [
          { text: 'Markdown 写作流程', link: '/notes/tools/markdown-workflow' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ],
    footer: {
      message: '用 Markdown 持续沉淀知识。',
      copyright: 'Copyright © 2026'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    outline: {
      label: '页面目录',
      level: [2, 3]
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    }
  }
})
