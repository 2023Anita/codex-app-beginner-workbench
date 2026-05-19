# Codex App 小白超级工作台

一个给第一次打开 Codex App 的小白看的互动入门网页。

它把《Codex App 从0到1：给小白的超级工作台入门教材》重新整理成可浏览、可练习、可展示的 GitHub 项目：包含真实截图、8 张日式手绘风插图、学习路线、选择题自测和权限安全提醒。

在线预览规划地址：

https://2023anita.github.io/codex-app-beginner-workbench/

## 适合谁

- 第一次打开 Codex App 后不知道从哪里开始的人。
- 想把 Codex App 讲给非程序员、小白、医护同学或普通办公用户的人。
- 想理解插件、连接器、Skill、MCP、Git、自动化和权限边界的人。

## 课程结构

- 首页：Codex App 不是聊天框，而是 AI 工作台。
- 学习路线：从普通对话到项目、插件、自动化、Git 和权限确认。
- 真实截图导览：用源文档里的 Codex App 截图做界面对照。
- 选择题练习：即时反馈，帮助小白判断自己是否理解。
- 安全边界：文件访问、命令、账号连接、Git 发布和电脑操控的风险分级。

## 本地运行

```bash
npm install
npm run dev
```

构建静态站点：

```bash
npm run build
```

## 素材说明

- `public/assets/screenshots/`：来自本地 Obsidian 教材文档中已保存的 Codex App 原帖截图。
- `public/assets/illustrations/`：使用 ChatGPT imagegen 生成的 8 张日式手绘风教学插图。
- 源教材路径：`/Users/anita/obsidian2026/teaching/Codex-App从0到1：给小白的超级工作台入门教材.md`

## 安全原则

这个项目是纯静态教学网页：

- 不接入登录。
- 不接入数据库。
- 不上传用户文件。
- 不调用生产 API。
- 不读取本机隐私数据。

Codex App 的真正能力很强，因此本项目强调一个入门原则：

> 看不懂权限，就先问清楚作用和风险，不要机械地点允许。
