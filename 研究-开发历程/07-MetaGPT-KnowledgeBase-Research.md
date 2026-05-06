# MetaGPT + 知识库集成调研报告

**日期**: 2026-05-05  
**分析师**: 小龙 🐉  
**目的**: 寻找 MetaGPT + 知识库的现有集成方案，避免重复造轮子

---

## 🔍 搜索方法

使用 Tavily AI API 搜索以下关键词：
- MetaGPT knowledge base integration GitHub repository
- MetaGPT RAG document upload custom data
- metagpt extend knowledge base custom documents
- metagpt memory knowledge base plugin
- metagpt fork knowledge base RAG extension github
- metagpt custom knowledge base plugin community
- metagpt enterprise version knowledge base
- metagpt mgx.dev knowledge base feature

---

## 📊 搜索结果总结

### 1. MetaGPT 官方知识库功能

| 功能 | 状态 | 说明 |
|------|------|------|
| **Memory (短期记忆)** | ✅ 内置 | 基于 Message 列表的简单记忆，按时间检索 |
| **知识库/RAG** | ❌ 无官方支持 | 官方文档和 ROADMAP 均未提及 |
| **文档上传** | ❌ 无 | 原生不支持用户上传自定义文档 |
| **向量检索** | ❌ 无 | 仅支持简单的时间序列检索 |

**结论**: MetaGPT 原生**没有**知识库功能，只有简单的短期记忆（Message 列表）。

### 2. 社区 Fork/扩展

| 项目 | Stars | 说明 | 知识库支持 |
|------|-------|------|-----------|
| **FoundationAgents/MetaGPT** | 45K+ | 官方仓库 | ❌ 无 |
| **Creator54/metagpt-runner** | N/A | 简单包装器 | ❌ 无 |
| **violettance/metagpt** | N/A | Web 应用生成探索 | ❌ 无 |
| **stephen-devops/metaGPT_Volopa_OOP** | N/A | 业务扩展 | ❌ 无 |
| **NytePlus/Code-Cube** | N/A | 集成 MetaGPT + ChatGLM | ❌ 无 |

**结论**: 社区 Fork 主要关注**功能扩展**（Web UI、业务集成），**没有**专门做知识库集成的。

### 3. 相关项目（非 MetaGPT 直接集成）

| 项目 | 说明 | 与 MetaGPT 关系 |
|------|------|----------------|
| **Dify** | 开源 LLM 应用开发平台，内置知识库 | 独立项目，可结合 |
| **LangChain** | LLM 应用框架，支持 RAG | 可结合 MetaGPT |
| **LlamaIndex** | 数据索引框架，支持 RAG | 可结合 MetaGPT |
| **MemGPT** | 内存管理系统 | 概念类似，但不同项目 |
| **Aitino** | AI Agent 编排平台 | 独立项目 |

---

## 🎯 核心发现

### MetaGPT 的 Memory 系统

```python
# MetaGPT 的 Memory 实现（简化版）
class Memory:
    def __init__(self):
        self.storage = []  # 简单的 Message 列表
    
    def add(self, msg: Message):
        self.storage.append(msg)
    
    def get(self, k=0) -> list[Message]:
        """返回最近的 k 条记忆"""
        return self.storage[-k:] if k > 0 else self.storage
```

**局限性**:
1. **仅支持时间检索** — 只能按时间顺序获取，不支持语义检索
2. **无持久化** — 会话结束记忆丢失
3. **无向量索引** — 不支持语义相似度搜索
4. **无知识库** — 不支持用户上传自定义文档

---

## 💡 我们的机会

### 差异化机会巨大

| 维度 | MetaGPT 原生 | 我们的方案 |
|------|-------------|-----------|
| **知识库** | ❌ 无 | ✅ RAG + 用户上传文档 |
| **语义检索** | ❌ 无 | ✅ memory-lancedb-pro |
| **跨会话记忆** | ❌ 无 | ✅ 持久化存储 |
| **决策追溯** | ❌ 无 | ✅ 完整决策链 |
| **自进化** | ❌ 无 | ✅ Self-Improvement |

### 集成方案

```
┌─────────────────────────────────────────────┐
│         MetaGPT + 知识库集成架构              │
│                                             │
│  ┌──────────────┐    ┌──────────────────┐  │
│  │  MetaGPT     │    │  知识库模块       │  │
│  │  (代码生成)  │    │  (我们的差异化)   │  │
│  │              │    │                  │  │
│  │ - PM Agent   │    │ - RAG 索引       │  │
│  │ - Architect  │───→│ - 向量检索       │  │
│  │ - Engineer   │    │ - 用户文档上传   │  │
│  │              │    │ - 语义查询       │  │
│  └──────────────┘    └──────────────────┘  │
│         │                     │            │
│         └──────────┬──────────┘            │
│                    ↓                       │
│         ┌─────────────────────┐           │
│         │  memory-lancedb-pro │           │
│         │  (跨会话持久记忆)    │           │
│         └─────────────────────┘           │
└─────────────────────────────────────────────┘
```

### 技术选型

| 组件 | 推荐方案 | 理由 |
|------|----------|------|
| **RAG 框架** | LangChain / LlamaIndex | 成熟稳定，社区活跃 |
| **向量数据库** | LanceDB | 与 memory-lancedb-pro 兼容 |
| **嵌入模型** | text-embedding-v4 (silra.cn) | 中文支持好，成本低 |
| **文档解析** | Unstructured / PyPDF2 | 支持 PDF/Word/Excel |
| **元数据过滤** | LanceDB 原生支持 | 按用户/项目过滤 |

---

## 📋 实施路径

### Phase 1: 基础集成（2 周）

1. **搭建 RAG 管道**
   - 文档上传 → 解析 → 分块 → 嵌入 → 存储
   - 使用 LangChain + LanceDB

2. **MetaGPT 适配器**
   - 在 MetaGPT 的 Agent 执行前，从知识库检索相关文档
   - 将检索结果注入到 prompt 中

3. **API 封装**
   - `/api/upload` — 上传文档
   - `/api/query` — 语义查询
   - `/api/knowledge-base` — 知识库管理

### Phase 2: 记忆增强（2 周）

1. **memory-lancedb-pro 集成**
   - 跨会话记忆持久化
   - 决策链记录
   - 用户偏好学习

2. **知识库 + 记忆融合**
   - 用户文档 → 知识库
   - 交互历史 → 记忆
   - 统一检索接口

### Phase 3: 产品化（4 周）

1. **Web UI**
   - 文档上传界面
   - 知识库管理
   - 对话式查询

2. **部署优化**
   - Docker 容器化
   - 性能优化
   - 安全加固

---

## 🎯 结论

### 关键发现

1. **MetaGPT 原生无知识库** — 只有简单的短期记忆（Message 列表）
2. **社区无成熟集成** — 没有找到 MetaGPT + 知识库的现成方案
3. **我们的机会巨大** — 知识库 + 记忆系统是核心差异化

### 建议

1. **不要等 MetaGPT 官方支持** — 他们短期内不会加知识库
2. **自建 RAG 管道** — 使用 LangChain/LlamaIndex + LanceDB
3. **与 memory-lancedb-pro 融合** — 统一知识库和记忆系统
4. **优先做中文支持** — 传统行业用户主要用中文

---

**这个方向对吗？尤其是"自建 RAG 管道"的技术选型。** 🐉
