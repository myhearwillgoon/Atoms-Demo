"""
FastAPI 应用入口
Atoms-Demo 后端服务
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from config import HOST, PORT
from api.generate import router as generate_router
from api.projects import router as projects_router
from api.sse import router as sse_router

# 创建 FastAPI 应用
app = FastAPI(
    title="Atoms-Demo API",
    description="AI 驱动的代码生成平台后端",
    version="0.1.0",
)

# 配置 CORS (允许前端跨域访问)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 开发环境，生产环境应限制
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(generate_router)
app.include_router(projects_router)
app.include_router(sse_router)


@app.get("/api/health")
async def health_check():
    """健康检查端点"""
    return {"status": "ok", "service": "atoms-demo-backend"}


@app.get("/")
async def root():
    """根路径 - 返回 API 信息"""
    return {
        "name": "Atoms-Demo API",
        "version": "0.1.0",
        "docs": "/docs",
        "health": "/api/health",
    }


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=HOST,
        port=PORT,
        reload=True,  # 开发环境启用热重载
    )
