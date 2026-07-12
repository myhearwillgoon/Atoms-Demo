# Atoms-Demo

> AI 驱动的代码生成平台 - MVP 原型

<p align="center">
  <img src="https://img.shields.io/badge/Status-MVP-orange.svg" alt="Status"/>
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python"/>
  <img src="https://img.shields.io/badge/Next.js-14-black.svg" alt="Next.js"/>
  <img src="https://img.shields.io/badge/LangGraph-State%20Machine-green.svg" alt="LangGraph"/>
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License"/>
</p>

基于 **LangGraph** 状态机的 AI 代码生成平台，支持从需求解析到代码生成的完整流水线。

## 🏗️ 架构

```
Atoms-Demo/
├── frontend/          # Next.js 14 前端 (App Router + TailwindCSS)
├── backend/           # Python + LangGraph 后端
│   ├── main.py        # FastAPI 入口
│   ├── config.py      # 配置管理
│   ├── agents/        # LangGraph 状态机 + 节点
│   ├── services/      # 业务逻辑 (生成管道、存储、记忆)
│   └── api/           # API 路由 (生成、项目、SSE)
├── data/              # 本地项目数据存储
├── memory/            # 记忆系统存储
├── docs/              # 文档
└── README.md
```

### Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14 + TailwindCSS | React SSR/SSG with modern UI |
| **Backend** | Python + FastAPI | REST API + SSE streaming |
| **Orchestration** | LangGraph | State machine for code generation pipeline |
| **Storage** | Local filesystem | Project data persistence |
| **Memory** | Custom memory layer | Context retention across sessions |

### Architecture Flow (Mermaid)

```mermaid
flowchart LR
    UI["Next.js Frontend"] -->|"HTTP/SSE"| API["FastAPI Backend"]
    API -->|"state transition"| LG["LangGraph State Machine"]

    subgraph LangGraph Pipeline
        LG -->|"parse"| REQ["Requirement Parser"]
        REQ -->|"analyze"| PLAN["Planning Node"]
        PLAN -->|"generate"| CODE["Code Generation Node"]
        CODE -->|"validate"| VAL["Validation Node"]
        VAL -->|"store"| STOR["Storage Service"]
        VAL -->|"iterate"| PLAN
    end

    STOR -->|"persist"| DATA["Local Data Store"]
    LG -->|"context"| MEM["Memory Layer"]
```

## 🚀 快速开始

### 1. 环境准备

```bash
# 复制环境变量模板
cp .env.example .env
# 编辑 .env 填入你的 API Key
```

### 2. 启动后端

```bash
cd backend

# 使用 uv 安装依赖
uv pip install -e .

# 启动服务
python main.py
# 或: uvicorn main:app --reload --port 8000
```

后端将在 `http://localhost:8000` 启动，API 文档: `http://localhost:8000/docs`

### 3. 启动前端

```bash
cd frontend

# 安装依赖
npm install
# 或: yarn install

# 启动开发服务器
npm run dev
```

前端将在 `http://localhost:3000` 启动

## 🔌 API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/health` | 健康检查 |
| `POST` | `/api/generate` | 启动代码生成 |
| `GET` | `/api/projects` | 获取项目列表 |
| `GET` | `/api/projects/{id}` | 获取项目详情 |
| `DELETE` | `/api/projects/{id}` | 删除项目 |
| `GET` | `/api/stream/{id}` | SSE 实时流 |

## 🔄 工作流程

```
需求输入 → 需求分析 → 架构设计 → 代码生成 → 代码审查 → 完成
           (analyze)   (design)    (generate)   (review)
```

每个节点完成后通过 SSE 推送进度到前端。

## 📦 技术栈

- **前端**: Next.js 14 + TypeScript + TailwindCSS
- **后端**: Python + FastAPI + LangGraph
- **存储**: 本地文件夹 (JSON)
- **实时**: Server-Sent Events (SSE)
- **记忆**: memory-lancedb-pro (待集成)

## 📝 开发计划

- [x] T5.1 - 项目初始化
- [ ] T5.2 - Agent 核心引擎 (LLM 接入)
- [ ] T5.3 - 代码生成管道
- [ ] T5.4 - 本地文件系统存储
- [ ] T5.5 - 前端 UI - 生成页面
- [ ] T5.6 - 前端 UI - 项目管理
- [ ] T5.7 - 记忆系统集成
- [ ] T5.8 - 实时交互 (SSE)
- [ ] T5.9 - MVP 测试 + 文档

## 📄 License

MIT
