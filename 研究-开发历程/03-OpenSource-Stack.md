# 🔬 开源方案对比报告

**调研日期**: 2026-05-05  
**调研人**: 小龙 🐉  
**版本**: v1.0

---

## 一、Agent 编排框架对比

### 1.1 三大框架概览

| 维度 | LangGraph | AutoGen | CrewAI |
|------|-----------|---------|--------|
| **出品方** | LangChain | Microsoft Research | CrewAI Inc |
| **GitHub Stars** | 30K+ | 32K+ (维护模式) | 20K+ |
| **语言** | Python | Python | Python |
| **定位** | 低层编排框架 | 多 Agent 对话框架 | 协作 Agent 框架 |
| **成熟度** | 生产级 | 维护模式 (→MAF) | 快速成长 |
| **许可证** | MIT | MIT | MIT |

### 1.2 核心架构对比

#### LangGraph

```
StateGraph (状态图)
    ├── Node (节点) — 每个节点是一个 Agent/函数
    ├── Edge (边) — 确定性的状态转移
    ├── ConditionalEdge — 条件分支
    └── Interrupt — 人类审核点

核心优势:
- 确定性流程 (DAG/状态机)
- 持久化执行 (Durable Execution)
- 人类在环 (Human-in-the-Loop)
- 流式输出 (Streaming)
- LangSmith 集成 (调试/监控)
```

**适用场景**: 需要确定性流程的生产系统

#### AutoGen (维护模式)

```
AgentChat API
    ├── AssistantAgent — 通用助手
    ├── UserProxyAgent — 用户代理
    └── GroupChat — 多 Agent 群聊

核心优势:
- 多 Agent 对话模式
- MCP 服务器集成
- AutoGen Studio (无代码 GUI)
- 跨语言 (.NET + Python)

⚠️ 注意: 已进入维护模式，推荐迁移到 Microsoft Agent Framework
```

**适用场景**: 快速原型、研究实验

#### CrewAI

```
Crew (机组)
    ├── Agents (Agent 定义角色+工具)
    ├── Tasks (任务定义)
    ├── Processes (流程: Sequential/Hierarchical/Hybrid)
    └── Flows (工作流编排)

核心优势:
- 角色驱动 (Role-based)
- 任务导向 (Task-oriented)
- 内置记忆和知识
- 企业级功能 (RBAC, 触发器)
- 集成 Gmail/Slack/Salesforce
```

**适用场景**: 角色分工明确的多 Agent 协作

### 1.3 详细对比

| 维度 | LangGraph | AutoGen | CrewAI |
|------|-----------|---------|--------|
| **学习曲线** | 中 (需理解状态图) | 低 (API 简单) | 低 (概念直观) |
| **确定性** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **灵活性** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **人类审核** | ✅ 内置 Interrupt | ✅ UserProxy | ✅ 回调触发 |
| **持久化** | ✅ Checkpointer | ❌ 需自建 | ✅ Flows |
| **流式输出** | ✅ | ✅ | ✅ |
| **调试工具** | ✅ LangSmith | ❌ | ❌ |
| **生产部署** | ✅ LangSmith Deploy | ❌ | ✅ Enterprise |
| **社区活跃度** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ (下降) | ⭐⭐⭐⭐ |
| **企业支持** | ✅ | ✅ (MAF) | ✅ |

### 1.4 推荐

**推荐: LangGraph** ⭐⭐⭐⭐⭐

**理由**:
1. **确定性流程** — 适合生产系统，可预测、可调试
2. **人类审核** — Interrupt 机制完美匹配我们的审批流程
3. **持久化** — Checkpointer 支持断点续跑
4. **生态** — LangSmith 提供完整的调试/监控/部署
5. **灵活性** — 低层框架，不限制架构设计
6. **社区** — 最活跃的 Agent 编排社区

**备选: CrewAI** ⭐⭐⭐⭐

**适用场景**: 如果需要快速搭建角色分工系统，CrewAI 的概念更直观

---

## 二、代码生成 UI 对比

### 2.1 竞品分析

| 维度 | Atoms | v0 (Vercel) | Replit Agent | StackBlitz |
|------|-------|-------------|--------------|------------|
| **定位** | 全栈 AI 平台 | UI 生成 | 在线 IDE + Agent | 在线 IDE |
| **代码生成** | ✅ 全栈 | ✅ UI 代码 | ✅ 全栈 | ❌ 手动 |
| **可视化编辑** | ✅ | ✅ Design Mode | ❌ | ❌ |
| **部署** | ✅ Atoms Cloud | ✅ Vercel | ✅ Replit | ❌ 需自建 |
| **数据库** | ✅ 内置 | ✅ Vercel Postgres | ✅ Replit DB | ❌ 需自建 |
| **协作** | Agent 间 | 单人 | 多用户 | 多用户 |
| **开源** | ❌ | ❌ | ❌ | ✅ WebContainers |

### 2.2 开源替代方案

#### WebContainers (StackBlitz)

```
浏览器内 Node.js 运行时
    ↓
无需后端，纯前端执行
    ↓
适合: 代码预览、在线 IDE

优势:
- 零安装，浏览器内运行
- 支持 npm 包
- 实时预览

局限:
- 无后端能力
- 性能受浏览器限制
```

#### Monaco Editor + React Flow

```
Monaco Editor (VS Code 同款代码编辑器)
    +
React Flow (节点图/工作流可视化)
    +
Tldraw (自由画布/白板)

= 完整的可视化开发环境
```

#### Vercel AI SDK

```
useChat / useCompletion
    ↓
流式 LLM 调用
    ↓
UI 组件自动更新

优势:
- React 原生
- 流式输出
- 多模型支持
```

---

## 三、前端 + 数据库选型

### 3.1 前端框架

| 方案 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| **Next.js 14+** | SSR/SSG、Vercel 生态、App Router | 学习曲线中 | ⭐⭐⭐⭐⭐ |
| **Vite + React** | 快速、灵活 | 需自建 SSR | ⭐⭐⭐ |
| **Nuxt 3** | Vue 生态、SSR | 生态较小 | ⭐⭐ |

**推荐: Next.js 14+ (App Router)**

**理由**:
- SSR/SSG 支持 SEO（关键！）
- Vercel 生态（部署、分析、边缘函数）
- App Router + Server Components 性能优秀
- 社区最大，文档最全
- shadcn/ui 原生支持

### 3.2 UI 组件库

| 方案 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| **shadcn/ui** | 可定制、Tailwind、无运行时 | 需手动复制组件 | ⭐⭐⭐⭐⭐ |
| **Radix UI** | 无样式、无障碍 | 需自建样式 | ⭐⭐⭐⭐ |
| **MUI** | 组件丰富 | 体积大、样式固化 | ⭐⭐⭐ |

**推荐: shadcn/ui + Tailwind CSS**

### 3.3 数据库方案

| 方案 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| **Supabase** | PostgreSQL、实时、Auth、Storage | 托管费用 | ⭐⭐⭐⭐⭐ |
| **Vercel Postgres** | 集成 Vercel、简单 | 功能较少 | ⭐⭐⭐⭐ |
| **SQLite** | 零配置、本地 | 无并发、无实时 | ⭐⭐⭐ |
| **Neon** | Serverless PG、分支 | 较新 | ⭐⭐⭐⭐ |

**推荐: Supabase**

**理由**:
- 完整 PostgreSQL（关系型 + JSONB + pgvector）
- 实时订阅 (WebSocket)
- 内置认证 (Auth)
- 对象存储 (Storage)
- Edge Functions (类似 Cloudflare Workers)
- 开源，可自托管

### 3.4 完整技术栈推荐

```
┌─────────────────────────────────────────┐
│              前端层                      │
│  Next.js 14 + TypeScript                │
│  shadcn/ui + Tailwind CSS               │
│  Zustand (状态管理)                      │
│  React Flow (可视化编辑器)               │
│  Monaco Editor (代码编辑器)              │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│              API 层                      │
│  Next.js API Routes / Server Actions    │
│  tRPC / Server Functions                │
│  Vercel AI SDK (流式输出)               │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│            Agent 编排层                   │
│  LangGraph (确定性流程)                  │
│  7 个 Agent 角色 (Iris/Bob/Emma/etc)    │
│  Human-in-the-Loop (Interrupt)          │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│              LLM 层                      │
│  OpenAI (GPT-4o)                        │
│  Anthropic (Claude)                     │
│  Google (Gemini)                        │
│  Race Mode (多模型并行)                  │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│            数据层                        │
│  Supabase (PostgreSQL + Auth + Storage) │
│  Redis (缓存 + 状态同步)                │
│  pgvector (向量搜索)                    │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│            部署层                        │
│  Vercel (前端 + API)                    │
│  Docker + K8s (Agent 运行时)            │
│  CDN (静态资源)                         │
└─────────────────────────────────────────┘
```

---

## 四、关键决策建议

### 4.1 D-01: 前端框架选型

**推荐: Next.js 14+ (App Router)**

**理由**:
- SSR/SSG 对 SEO 至关重要
- Vercel 生态简化部署
- App Router + Server Components 性能优秀

### 4.2 D-02: Agent 编排框架

**推荐: LangGraph**

**理由**:
- 确定性流程适合生产
- Human-in-the-Loop 机制完善
- LangSmith 提供完整调试/监控
- 社区最活跃

### 4.3 D-03: 数据库方案

**推荐: Supabase**

**理由**:
- 完整 PostgreSQL（关系型 + JSONB + pgvector）
- 实时订阅 + 内置 Auth
- 开源，可自托管

---

## 五、差异化机会

| Atoms 优势 | 我们的差异化 |
|------------|------------|
| 7 角色 Agent 团队 | ✅ 我们可以做更多角色 + 记忆共享 |
| 代码生成 → 部署 | ⚠️ 需补齐，但可用开源方案 |
| 可视化编辑器 | ⚠️ 需自建，可用 React Flow + Monaco |
| Atoms Cloud PaaS | 🔴 重投入，MVP 阶段用 Vercel + Supabase |
| 无长期记忆 | ✅ **我们的核心优势** — memory-lancedb-pro |
| 无自进化 | ✅ **我们的核心优势** — Self-Improvement |
| 无跨 Agent 知识共享 | ✅ **我们的核心优势** — 多 Agent 协作网络 |

**核心策略**:
> 用开源方案补齐代码生成和部署能力，用记忆系统和自进化机制打造差异化

---

*Phase 3 完成，等待 Chan 审阅后进入 Phase 4。* 🐉
