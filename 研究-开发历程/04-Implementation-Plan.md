# 🚀 Atoms-Demo 实现方案

**调研日期**: 2026-05-05  
**调研人**: 小龙 🐉  
**版本**: v1.0

---

## 一、项目定位

### 1.1 目标

构建一个类 Atoms 的 AI 驱动全栈应用构建平台，但**差异化**在于：

1. **记忆系统** — 长期记忆 + 跨项目知识复用 (我们的核心优势)
2. **自进化** — Agent 持续学习和改进 (我们的核心优势)
3. **开源** — 完全开源，社区驱动
4. **企业级** — 记忆银行定位，安全合规

### 1.2 项目名称

**暂定**: **ClawForge** (龙锻造厂)

> 寓意: 用 AI 锻造应用，如龙般强大

---

## 二、技术架构

### 2.1 整体架构

```
┌─────────────────────────────────────────────────────────┐
│                     ClawForge Platform                   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │                 前端层 (Next.js 14)                │   │
│  │  shadcn/ui + Tailwind + Zustand + React Flow     │   │
│  │  Monaco Editor + Vercel AI SDK                   │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │              API 层 (Next.js Server)              │   │
│  │  Server Actions + tRPC + Vercel AI SDK           │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │           Agent 编排层 (LangGraph)                │   │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  │   │
│  │  │Iris  │ │ Bob  │ │Emma  │ │ Mike │ │ Alex │  │   │
│  │  │研究  │ │架构  │ │产品  │ │协调  │ │工程  │  │   │
│  │  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘  │   │
│  │  ┌──────┐ ┌──────┐                              │   │
│  │  │Sarah │ │David │                              │   │
│  │  │SEO   │ │分析  │                              │   │
│  │  └──────┘ └──────┘                              │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │               LLM 路由层                          │   │
│  │  OpenAI + Anthropic + Google + Race Mode        │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │            记忆系统 (差异化核心)                    │   │
│  │  memory-lancedb-pro + Self-Improvement           │   │
│  │  跨项目知识复用 + Agent 持续进化                   │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │             数据层 (Supabase)                     │   │
│  │  PostgreSQL + Auth + Storage + Realtime         │   │
│  │  pgvector (向量搜索)                             │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │             部署层 (Vercel + Docker)              │   │
│  │  Vercel (前端/API) + Docker (Agent 运行时)      │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### 2.2 技术栈总结

| 层次 | 技术 | 理由 |
|------|------|------|
| **前端** | Next.js 14 + TypeScript + shadcn/ui + Tailwind | SSR/SEO、Vercel 生态、组件灵活 |
| **可视化** | React Flow + Monaco Editor + Tldraw | 工作流可视化 + 代码编辑 + 自由画布 |
| **API** | Next.js Server Actions + tRPC | 类型安全、流式输出 |
| **LLM** | Vercel AI SDK | 多模型支持、流式输出、React 集成 |
| **Agent** | LangGraph | 确定性流程、人类审核、持久化 |
| **记忆** | memory-lancedb-pro | 混合检索、跨 Agent、自进化 |
| **数据库** | Supabase (PostgreSQL) | 完整 PG、实时、Auth、Storage |
| **缓存** | Redis (Upstash) | 状态同步、Race Mode |
| **部署** | Vercel + Docker | 前端/API 用 Vercel，Agent 用 Docker |

---

## 三、核心流程设计

### 3.1 用户旅程

```
用户输入想法
    ↓
┌─────────────────────────────────────┐
│ Phase 1: 需求分析 (Iris + Emma)     │
│  - Iris: 深度研究市场需求            │
│  - Emma: 产品规格定义               │
│  - 输出: PRD 文档                   │
│  - 人类审核点 ⏸️                    │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Phase 2: 架构设计 (Bob)             │
│  - Bob: 系统架构设计                │
│  - 技术选型 + 数据模型              │
│  - 输出: 架构文档                   │
│  - 人类审核点 ⏸️                    │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Phase 3: 代码生成 (Alex)            │
│  - Alex: 全栈代码生成               │
│  - 前端 + 后端 + 数据库             │
│  - 输出: 可运行代码                 │
│  - 自动部署预览                     │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Phase 4: 优化部署 (Sarah + David)   │
│  - Sarah: SEO 优化                  │
│  - David: 数据分析                  │
│  - 输出: 上线产品                   │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Phase 5: 记忆归档 (自进化)          │
│  - 经验教训 → memory-lancedb-pro    │
│  - Agent 持续改进                   │
└─────────────────────────────────────┘
```

### 3.2 Agent 协作流程 (LangGraph)

```python
# 简化的 LangGraph 流程

from langgraph.graph import StateGraph, START, END

# 定义状态
class ProjectState:
    idea: str                    # 用户想法
    prd: dict                    # 产品需求文档
    architecture: dict           # 架构设计
    code: dict                   # 生成的代码
    deployed_url: str            # 部署 URL
    memory_entries: list         # 记忆条目

# 定义 Agent 节点
def iris_research(state): ...    # 深度研究
def emma_spec(state): ...        # 产品规格
def bob_architect(state): ...    # 架构设计
def mike_coordinator(state): ... # 协调审核
def alex_engineer(state): ...    # 代码生成
def sarah_seo(state): ...        # SEO 优化
def david_analyst(state): ...    # 数据分析

# 构建工作流
graph = StateGraph(ProjectState)
graph.add_node("iris", iris_research)
graph.add_node("emma", emma_spec)
graph.add_node("bob", bob_architect)
graph.add_node("mike", mike_coordinator)
graph.add_node("alex", alex_engineer)
graph.add_node("sarah", sarah_seo)
graph.add_node("david", david_analyst)

# 定义边
graph.add_edge(START, "iris")
graph.add_edge("iris", "emma")
graph.add_edge("emma", "bob")
graph.add_edge("bob", "mike")   # 人类审核点
graph.add_edge("mike", "alex")
graph.add_edge("alex", "sarah")
graph.add_edge("sarah", "david")
graph.add_edge("david", END)

# 编译
workflow = graph.compile(checkpointer=memory)
```

---

## 四、Phase 拆解 + 时间估算

### 4.1 MVP (4-6 周)

| Phase | 内容 | 时间 | 交付物 |
|-------|------|------|--------|
| **M1** | 项目初始化 + 基础架构 | 3 天 | Next.js 项目 + Supabase 连接 |
| **M2** | 单 Agent 代码生成 | 1 周 | 1 个 Agent (Alex) 生成简单应用 |
| **M3** | 多 Agent 协作 | 1 周 | LangGraph 工作流 + 3 个 Agent |
| **M4** | 可视化编辑器 | 1 周 | React Flow + Monaco Editor |
| **M5** | 部署 + 预览 | 3 天 | Vercel 部署 + 实时预览 |
| **M6** | 记忆系统集成 | 3 天 | memory-lancedb-pro 集成 |

**MVP 总时间**: ~4 周  
**MVP 交付**: 用户输入想法 → 3 个 Agent 协作 → 生成简单应用 → 部署预览

### 4.2 V1.0 (8-12 周)

| Phase | 内容 | 时间 | 交付物 |
|-------|------|------|--------|
| **V1** | 7 个 Agent 完整角色 | 2 周 | 全部 Agent 就位 |
| **V2** | Race Mode | 1 周 | 多模型并行 + 对比 |
| **V3** | 可视化编辑增强 | 2 周 | 双向绑定 + 实时预览 |
| **V4** | 记忆系统完善 | 1 周 | 跨项目知识复用 |
| **V5** | 自进化机制 | 1 周 | Agent 持续改进 |
| **V6** | SEO Agent | 1 周 | 自动 SEO 优化 |
| **V7** | 用户体验优化 | 1 周 | UI/UX 打磨 |

**V1.0 总时间**: ~9 周  
**V1.0 交付**: 完整 7 Agent 协作 + 记忆系统 + 自进化

### 4.3 V2.0 (16+ 周)

| Phase | 内容 | 时间 | 交付物 |
|-------|------|------|--------|
| **V2.1** | 企业级功能 | 3 周 | RBAC + 审计日志 |
| **V2.2** | 插件系统 | 2 周 | 自定义 Agent 插件 |
| **V2.3** | API 开放 | 2 周 | REST API + Webhook |
| **V2.4** | 多租户 | 2 周 | 团队 + 工作区 |
| **V2.5** | 移动端 | 3 周 | iOS/Android App |

---

## 五、团队 + 资源需求

### 5.1 团队配置

| 角色 | 人数 | 职责 |
|------|------|------|
| **全栈开发** | 2 | Next.js + Supabase + 前端 |
| **Agent 开发** | 2 | LangGraph + LLM 集成 |
| **UI/UX** | 1 | 可视化编辑器 + 用户体验 |
| **DevOps** | 1 | 部署 + 监控 + CI/CD |

### 5.2 基础设施成本 (月)

| 服务 | 费用 | 说明 |
|------|------|------|
| **Vercel** | $0-100 | 前端 + API (Hobby → Pro) |
| **Supabase** | $0-25 | 数据库 (Free → Pro) |
| **Upstash Redis** | $0-15 | 缓存 (Free → Payg) |
| **LLM API** | $100-500 | OpenAI + Anthropic + Google |
| **Docker 服务器** | $20-50 | Agent 运行时 |

**总计**: ~$120-690/月 (MVP 阶段)

---

## 六、风险 + 应对

| 风险 | 概率 | 影响 | 应对 |
|------|------|------|------|
| LLM API 成本超预算 | 中 | 高 | 缓存 + 模型路由 + 成本控制 |
| 代码生成质量不稳定 | 高 | 高 | 人类审核 + 自动测试 + 迭代改进 |
| 可视化编辑器复杂度高 | 中 | 中 | MVP 先做代码编辑，可视化二期 |
| Agent 协作流程不稳定 | 中 | 高 | LangGraph 确定性流程 + 充分测试 |
| 竞品快速迭代 | 高 | 中 | 差异化记忆系统 + 开源社区 |

---

## 七、关键决策待 Chan 确认

### 7.1 D-01: 前端框架选型

- **推荐**: Next.js 14+ (App Router)
- **理由**: SSR/SEO、Vercel 生态、社区最大
- **待确认**: ✅/❌

### 7.2 D-02: Agent 编排框架

- **推荐**: LangGraph
- **理由**: 确定性流程、人类审核、持久化
- **待确认**: ✅/❌

### 7.3 D-03: 数据库方案

- **推荐**: Supabase (PostgreSQL)
- **理由**: 完整 PG、实时、Auth、Storage
- **待确认**: ✅/❌

### 7.4 D-04: 项目范围

- **选项 A**: MVP 聚焦单 Agent 代码生成 (4 周)
- **选项 B**: MVP 直接多 Agent 协作 (6 周)
- **推荐**: 选项 A (先跑通单 Agent，再扩展)
- **待确认**: A/B

### 7.5 D-05: 差异化策略

- **核心**: 记忆系统 + 自进化 (我们的优势)
- **辅助**: 开源 + 企业级
- **待确认**: ✅/❌

---

## 八、下一步行动

1. **Chan 确认 5 个决策** (D-01 ~ D-05)
2. **创建 GitHub 仓库** (ClawForge)
3. **初始化 Next.js 项目** + Supabase 连接
4. **实现第一个 Agent** (Alex - 代码生成)
5. **集成 memory-lancedb-pro**

---

*Phase 4 完成，全部 4 个 Phase 调研结束。等待 Chan 确认决策后启动开发。* 🐉

**交付物清单**:
- ✅ `01-Atoms-Deep-Research.md` — 平台深扒报告
- ✅ `02-Tech-Architecture-Analysis.md` — 技术架构分析
- ✅ `03-OpenSource-Stack.md` — 开源方案对比
- ✅ `04-Implementation-Plan.md` — 实现方案 (本文档)
