# 🔬 Atoms 平台技术架构分析

**调研日期**: 2026-05-05  
**调研人**: 小龙 🐉  
**版本**: v1.0

---

## 一、前端技术栈推测

### 1.1 核心框架

| 技术 | 推测 | 置信度 | 理由 |
|------|------|--------|------|
| **框架** | Next.js 14+ (App Router) | ⭐⭐⭐⭐⭐ | SSR 需求（SEO）、Vercel 生态、App Router 支持 Server Components |
| **语言** | TypeScript | ⭐⭐⭐⭐⭐ | 现代前端标配，类型安全 |
| **UI 库** | shadcn/ui + Tailwind CSS | ⭐⭐⭐⭐ | 可视化编辑器需要灵活组件，shadcn 可定制性强 |
| **状态管理** | Zustand / Jotai | ⭐⭐⭐ | 轻量级，适合 Agent 状态同步 |
| **构建工具** | Turbopack | ⭐⭐⭐⭐ | Next.js 官方推荐，快速 HMR |

### 1.2 可视化编辑器技术

**推测架构**:
```
React Flow / Tldraw (画布)
    ↓
代码 ↔ 可视化双向绑定
    ↓
AST 解析器 (Babel/SWC)
    ↓
组件属性编辑器
```

**关键组件**:
- **画布**: React Flow (节点图) 或 Tldraw (自由画布)
- **代码编辑器**: Monaco Editor (VS Code 同款)
- **实时预览**: iframe sandbox + hot reload
- **双向绑定**: AST 变换 (代码↔可视化)

### 1.3 Race Mode 前端实现

```
用户输入 Prompt
    ↓
前端分发到多个 LLM API
    ↓
并行接收 SSE 流
    ↓
对比视图 (并排展示)
    ↓
用户选择最佳版本
```

---

## 二、后端架构推测

### 2.1 整体架构

```
┌─────────────────────────────────────────────────┐
│                   Atoms Cloud                    │
│                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │
│  │  API     │  │  Agent   │  │  Code Gen    │  │
│  │  Gateway │→ │Orchestrat│→ │  Engine      │  │
│  │          │  │  or      │  │              │  │
│  └──────────┘  └──────────┘  └──────────────┘  │
│       ↓              ↓                ↓         │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │
│  │  LLM     │  │  Job     │  │  Container   │  │
│  │  Router  │  │  Queue   │  │  Runtime     │  │
│  └──────────┘  └──────────┘  └──────────────┘  │
│       ↓              ↓                ↓         │
│  ┌──────────────────────────────────────────┐  │
│  │          PostgreSQL + Redis + S3         │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### 2.2 Agent 编排层（核心）

**推测**: 自研 Agent Orchestrator（基于 LangGraph 或 AutoGen 改造）

**架构**:
```
Mike (Team Leader) ──协调──→ Iris (Research)
         │                      ↓
         ├──────────────→ Emma (PM)
         │                      ↓
         ├──────────────→ Bob (Architect)
         │                      ↓
         ├──────────────→ Alex (Engineer) ──→ 代码生成
         │                      ↓
         ├──────────────→ Sarah (SEO)
         │                      ↓
         └──────────────→ David (Analyst)
```

**关键设计**:
- **消息传递**: 事件驱动架构 (Event Sourcing)
- **状态管理**: 每个 Agent 有独立状态机
- **人类审批**: Mike 在关键节点暂停，等待用户确认
- **容错**: 单个 Agent 失败不影响整体流程

### 2.3 LLM 路由层

**Race Mode 实现**:
```
Prompt → LLM Router → ┌── GPT-4o ──┐
                      ├── Claude ──┤→ 对比视图
                      └── Gemini ──┘
                          
评分机制:
- 代码质量 (静态分析)
- 完成度 (功能覆盖)
- 用户偏好 (历史选择)
```

**支持的模型** (推测):
- OpenAI: GPT-4o, GPT-4o-mini
- Anthropic: Claude 3.5 Sonnet
- Google: Gemini 1.5/2.0 Pro
- 可能支持: Llama 3, Mistral

### 2.4 代码生成引擎

**推测流程**:
```
1. Agent 生成代码规范 (Spec)
2. LLM 根据 Spec 生成代码
3. 结构化验证 (AST 检查)
4. 安全扫描 (依赖漏洞)
5. 容器化打包
6. 部署到 Atoms Cloud
```

**技术栈** (生成的应用):
- 前端: React + Next.js
- 后端: Next.js API Routes / Server Actions
- 数据库: PostgreSQL (via Prisma)
- 认证: NextAuth.js
- 支付: Stripe

---

## 三、数据持久化 + 实时交互

### 3.1 数据库方案

| 数据类型 | 方案 | 理由 |
|----------|------|------|
| **用户数据** | PostgreSQL | 关系型，ACID 保证 |
| **项目数据** | PostgreSQL + JSONB | 灵活 schema |
| **Agent 状态** | Redis | 快速读写，状态同步 |
| **文件存储** | S3 / R2 | 代码文件、图片 |
| **缓存** | Redis | LLM 响应缓存、Race Mode |
| **向量存储** | pgvector | 深度研究、语义搜索 |

### 3.2 实时通信

**推测技术**:
- **SSE (Server-Sent Events)**: Agent 状态推送（单向，适合 Agent 进度）
- **WebSocket**: 实时协作（多用户同时编辑）
- **WebRTC**: 可能用于未来视频协作

**SSE 流示例**:
```
event: agent_status
data: {"agent": "Alex", "status": "coding", "progress": 65}

event: code_update
data: {"file": "app/page.tsx", "content": "..."}

event: deployment
data: {"status": "deploying", "url": "https://my-app.atoms.dev"}
```

### 3.3 Atoms Cloud 架构

**推测**: 基于 Kubernetes 的 PaaS

```
用户项目 → Docker 容器 → K8s Pod → Ingress → CDN
                                    ↓
                              PostgreSQL (托管)
                              Redis (托管)
                              S3/R2 (对象存储)
```

**多租户隔离**:
- 每个项目独立容器
- 独立数据库 schema
- 独立子域名 (project.atoms.dev)

---

## 四、竞品技术架构对比

### 4.1 v0 (Vercel)

| 维度 | Atoms | v0 |
|------|-------|-----|
| **前端** | Next.js (推测) | Next.js + shadcn/ui ✅ |
| **Agent** | 7 角色自研 | 单 Agent (v0 模型) |
| **后端** | Atoms Cloud | Vercel Postgres + Prisma |
| **部署** | Atoms Cloud | Vercel (一键) |
| **数据库** | PostgreSQL (推测) | PostgreSQL (内置) |
| **可视化** | 双向绑定 | Design Mode |
| **代码导出** | GitHub 同步 | GitHub 同步 |

**v0 技术栈** (已确认):
- Next.js + TypeScript + Tailwind + shadcn/ui
- Vercel AI SDK (流式输出)
- Prisma + PostgreSQL
- Vercel KV (Redis)

### 4.2 Replit Agent 4

| 维度 | Atoms | Replit Agent 4 |
|------|-------|----------------|
| **定位** | 全栈平台 | 在线 IDE + Agent |
| **Agent** | 7 角色 | 单 Agent (Agent 4) |
| **运行环境** | 容器化 | Replit Workspace |
| **部署** | Atoms Cloud | Replit Hosting |
| **数据库** | PostgreSQL | Replit DB |
| **协作** | Agent 间协作 | 多用户实时协作 |

**Replit 技术栈**:
- 自定义 IDE (基于 Monaco)
- Ghostwork (AI 代码补全)
- 内置容器运行时

---

## 五、安全架构推测

### 5.1 代码安全

```
LLM 生成代码
    ↓
静态分析 (ESLint + 自定义规则)
    ↓
依赖扫描 (npm audit)
    ↓
沙箱执行 (Docker container)
    ↓
部署
```

### 5.2 多租户安全

- 容器隔离 (gVisor / Firecracker)
- 网络隔离 (VPC + Network Policy)
- 数据隔离 (Schema-level)
- API 限流 (Rate Limiting)

---

## 六、技术架构总结

### 6.1 Atoms 技术栈推测

| 层次 | 技术 | 置信度 |
|------|------|--------|
| **前端** | Next.js 14+ + TypeScript + shadcn/ui + Tailwind | ⭐⭐⭐⭐⭐ |
| **后端** | Next.js API Routes + Server Actions | ⭐⭐⭐⭐ |
| **Agent** | 自研 Orchestrator (基于 LangGraph/AutoGen) | ⭐⭐⭐ |
| **LLM** | OpenAI + Anthropic + Google (多模型) | ⭐⭐⭐⭐ |
| **数据库** | PostgreSQL + Redis + S3/R2 | ⭐⭐⭐⭐ |
| **部署** | Kubernetes + Docker (Atoms Cloud) | ⭐⭐⭐ |
| **实时** | SSE + WebSocket | ⭐⭐⭐⭐ |
| **可视化** | React Flow / Tldraw + Monaco Editor | ⭐⭐⭐ |

### 6.2 核心壁垒

1. **Agent 编排** — 7 角色分工 + 协调机制
2. **代码生成引擎** — LLM → 结构化代码 → 部署
3. **可视化双向绑定** — 代码 ↔ 可视化实时同步
4. **Atoms Cloud PaaS** — 托管式全栈后端

### 6.3 我们的机会

| Atoms 弱点 | 我们的机会 |
|------------|------------|
| 无长期记忆 | 我们的记忆系统 (memory-lancedb-pro) |
| 无自进化 | 我们的 Self-Improvement 机制 |
| Agent 间无知识共享 | 我们的多 Agent 协作网络 |
| 闭源平台 | 我们可以做开源版本 |
| 无企业级安全 | 我们可以做企业级记忆银行 |

---

*Phase 2 完成，等待 Chan 审阅后进入 Phase 3。* 🐉
