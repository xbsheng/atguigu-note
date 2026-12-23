# AI 课程笔记

[![Deploy](https://github.com/xbsheng/atguigu-note/actions/workflows/deploy.yml/badge.svg)](https://github.com/xbsheng/atguigu-note/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?label=website&url=https%3A%2F%2Fai-note.quarkcode.cn%2F)](https://ai-note.quarkcode.cn/)
[![Stars](https://img.shields.io/github/stars/xbsheng/atguigu-note)](https://github.com/xbsheng/atguigu-note)
[![作者关注](https://img.shields.io/github/followers/xbsheng?label=follow)](https://github.com/xbsheng)

Python / LangChain / LangGraph / AI Coding / Agent Skills 课程配套课件与代码整理

## 在线站点

https://ai-note.quarkcode.cn/

本地预览：

```bash
pnpm install
pnpm docs:dev
```

## 课程目录

| 课程                      | 说明                                          | 在线视频                                                    | 详情                            |
| ------------------------- | --------------------------------------------- | ----------------------------------------------------------- | ------------------------------- |
| [Python](./python/)       | Python 零基础入门到进阶（进程 / 线程 / 协程） | [BV1tDsgzxECr](https://www.bilibili.com/video/BV1tDsgzxECr) | [README](./python/README.md)    |
| [LangChain](./langchain/) | LangChain 1.2 入门到 Agent / RAG 实战         | [BV1rv7A6oEeP](https://www.bilibili.com/video/BV1rv7A6oEeP) | [README](./langchain/README.md) |
| [LangGraph](./langgraph/) | LangGraph 入门到智能体部署实战                | [BV1z3NY66EY1](https://www.bilibili.com/video/BV1z3NY66EY1) | [README](./langgraph/README.md) |
| [AI Coding](./vibe_coding/) | Vibe Coding 零基础实战（Claude Code / Skills / Codex） | [BV1RPET6tEp2](https://www.bilibili.com/video/BV1RPET6tEp2) | [README](./vibe_coding/README.md) |
| [Agent Skills](./agent_skills/) | 企业级 Agent 应用与 Skills 开发实战（WorkBuddy / Codex / MCP） | [BV14rxM6qEnL](https://www.bilibili.com/video/BV14rxM6qEnL) | [README](./agent_skills/README.md) |

## 推荐项目

**[PyBridge](https://pybridge.quarkcode.cn)** · 写给 Java / JS / Go 开发者的 Python 速查卡 —— 52 条概念映射词典（HashMap → dict、goroutine → asyncio）、三条来源语言的对照式课程、浏览器内直接运行 Python，无需安装环境。有其他语言基础的话，配合本站 Python 课程食用效率翻倍。（[GitHub 仓库](https://github.com/xbsheng/pybridge)）

## 仓库结构

```text
atguigu-note/
├── index.md              # 站点首页
├── .vitepress/           # VitePress 配置
├── .github/workflows/    # GitHub Pages 旧链接跳转 / 通知等自动化
├── python/               # Python 课件（按章节拆分）+ 代码 + 分 P 目录
├── langchain/            # LangChain 课件 + 代码 + 分 P 目录
├── langgraph/            # LangGraph 课件 + 代码 + 分 P 目录
├── vibe_coding/          # AI Coding（Vibe Coding）课件 + 代码 + 分 P 目录
└── agent_skills/         # 企业级 Agent 应用与 Skills 课件 + 代码 + 分 P 目录
```

站点直接复用各课程下的 `课件/` Markdown，无需复制文件。

## 学习建议

1. 打开站点或对应课程 README，按分 P 在 B 站在线观看
2. 对照课件复习笔记
3. 站点上的「Notebook 在线阅读」页面（LangChain / LangGraph）可直接在浏览器中打开配套 Notebook 跟练
4. AI Coding 课程可对照 `vibe_coding/代码/AICoding/` 下的实战项目练习
5. Agent Skills 课程按「技术篇 → 项目实战篇」顺序学习，实战代码在 `agent_skills/代码/ecommerce-agent/`

## 许可与版权

本仓库中由 xbsheng 原创并有权授权的笔记、代码和站点配置采用 [MIT + NO CLAUDE（MITNC-1.0）](https://github.com/xbsheng/atguigu-note/blob/main/LICENSE)。该许可在 MIT 条款的基础上排除了 Anthropic 等指定主体，具体范围见协议第 2 条。

课程课件、配套示例、图片等第三方资料仅供学习交流，版权归各自权利人所有，不在上述授权范围内。使用这些资料时，请遵守原许可或取得权利人授权。
