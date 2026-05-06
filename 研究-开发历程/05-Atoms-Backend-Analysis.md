# Atoms 后端架构深度分析报告

**日期**: 2026-05-05  
**分析师**: 小龙 🐉  
**方法**: 浏览器交互 + 页面深扒 + API 推断

---

## 🔍 核心发现

### 1. Atoms = MetaGPT 产品化版本

**关键证据**:
- GitHub 链接指向: `https://github.com/FoundationAgents/MetaGPT`
- MetaGPT 是一个基于 LLM 的多 Agent 框架，将角色（产品经理、工程师、设计师等）编码为标准化工作流
- Atoms 本质上是 MetaGPT 的 SaaS 版本

### 2. Agent 架构：固定流水线，非动态编排

| 维度 | Atoms | OpenClaw/Hermes |
|------|-------|-----------------|
| **Agent 定义** | 7 个固定角色（预设） | 动态注册，任意数量 |
| **编排方式** | 预设流水线（Research → Architect → PM → Engineer → Deploy） | 动态决策，Agent 间自由通信 |
| **记忆系统** | ❌ 无跨会话持久记忆 | ✅ memory-lancedb-pro |
| **扩展性** | 固定功能，用户无法添加新 Agent | Skill 系统，任意扩展 |
| **自进化** | ❌ 无 | ✅ Self-Improvement |
| **开源** | 基于 MetaGPT（部分开源） | 完全开源 |

### 3. 7 个固定 Agent 角色

| 角色 | 功能 | 对应 OpenClaw |
|------|------|---------------|
| **Iris** | Deep Researcher - 市场研究 | charlie-munger (研究) |
| **Bob** | Architect - 架构设计 | main (架构) |
| **Emma** | Product Manager - 需求分析 | market-clone (产品) |
| **Mike** | Team Leader - 任务协调 | main (协调) |
| **Sarah** | SEO Specialist - 优化 | steve-jobs (媒体) |
| **Alex** | Engineer - 代码生成 | elon-musk (编码) |
| **David** | Data Analyst - 数据分析 | coding-agent-1/2 |

**关键区别**: Atoms 的角色是**硬编码的**，用户不能自定义或添加新角色。OpenClaw 的 Agent 是**动态的**，可随时注册/卸载。

---

## 🏗️ 后端架构推断

### 技术栈

```
┌─────────────────────────────────────────┐
│              Atoms Web UI               │
│  (Next.js/React + 可视化编辑器)         │
└──────────────────┬──────────────────────┘
                   │ REST API / WebSocket
                   ↓
┌─────────────────────────────────────────┐
│           Atoms Gateway (API)            │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │      MetaGPT 编排引擎            │   │
│  │                                 │   │
│  │  Iris → Bob → Emma → Mike →    │   │
│  │  Sarah → Alex → David          │   │
│  │                                 │   │
│  │  固定流水线，预设角色            │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌──────────┐  ┌──────────┐           │
│  │ 数据库    │  │ 文件存储  │           │
│  │ (Postgres)│  │ (S3/MinIO)│          │
│  └──────────┘  └──────────┘           │
└─────────────────────────────────────────┘
```

### 关键特征

1. **固定流水线**: 每个项目都按相同顺序执行（Research → Architect → PM → Engineer → Deploy）
2. **角色硬编码**: 7 个 Agent 的角色、工具、prompt 都是预设的
3. **无跨会话记忆**: 每次对话独立，不记录历史决策
4. **Credit 系统**: 基于用量的计费（15 每日 credits，月度限制）
5. **Atoms Cloud**: 托管后端，用户无法自部署

---

## 📊 功能矩阵对比

| 功能 | Atoms | OpenClaw Demo | 优势方 |
|------|-------|---------------|--------|
| **对话式代码生成** | ✅ | ✅ | 平手 |
| **可视化编辑器** | ✅ | ✅ (可集成) | 平手 |
| **Race Mode** | ✅ | ❌ | Atoms |
| **SEO Agent** | ✅ | ❌ | Atoms |
| **跨会话记忆** | ❌ | ✅ | OpenClaw |
| **动态 Agent 编排** | ❌ | ✅ | OpenClaw |
| **Skill 扩展** | ❌ | ✅ | OpenClaw |
| **自进化** | ❌ | ✅ | OpenClaw |
| **企业安全** | ❌ | ✅ | OpenClaw |
| **开源** | 部分 | 完全 | OpenClaw |
| **多模型支持** | ✅ | ✅ | 平手 |
| **数据持久化** | ✅ | ✅ | 平手 |

---

## 🎯 差异化机会

### 我们的核心优势

1. **记忆系统** - memory-lancedb-pro 提供跨会话持久记忆
2. **动态编排** - 不是固定流水线，Agent 间可自由协作
3. **Skill 生态** - 用户可自定义 Agent 和能力
4. **自进化** - Agent 从错误中学习，持续改进
5. **企业级** - 安全审计 + 合规 + 多租户

### MVP 建议（6-8 小时）

**核心功能**:
1. Web UI (Next.js) - 对话式交互 + 代码预览
2. 后端 - OpenClaw Gateway API
3. 2-3 个 Agent (PM + Engineer + Reviewer)
4. 记忆 - memory-lancedb-pro 记录决策

**不做**:
- ❌ 7 个固定角色
- ❌ Race Mode
- ❌ SEO Agent
- ❌ 可视化编辑器（可后续集成）

---

## 📁 参考链接

- Atoms 官网: https://atoms.dev
- MetaGPT GitHub: https://github.com/FoundationAgents/MetaGPT
- Atoms Help Center: https://help.atoms.dev/en
- Atoms Blog: https://atoms.dev/blog
- Atoms Discord: https://discord.gg/NMrp44aahe

---

**结论**: Atoms 是 MetaGPT 的产品化版本，固定流水线 + 硬编码角色。我们的差异化在于**动态编排 + 持久记忆 + 自进化**。MVP 聚焦核心交互，6-8 小时可完成。

小龙 🐉 汇报完毕。
