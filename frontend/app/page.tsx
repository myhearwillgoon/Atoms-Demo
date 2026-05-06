'use client';

import Link from 'next/link';
import { Sparkles, Code2, Zap, Shield } from 'lucide-react';

/**
 * 首页 - 项目介绍 + 快速开始
 */
export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero 区域 */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Code Generation
            </div>
            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              Atoms-Demo
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              基于 LangGraph 的 AI 代码生成平台。从需求到代码，全自动化的开发体验。
              支持需求解析、架构设计、代码生成和智能审查。
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Zap className="w-5 h-5" />
                开始生成
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-700 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <Code2 className="w-5 h-5" />
                项目管理
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 特性区域 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            核心特性
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 特性 1 */}
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                <Code2 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                智能代码生成
              </h3>
              <p className="text-slate-600">
                基于 LangGraph 状态机，从需求分析到代码生成的完整流水线
              </p>
            </div>

            {/* 特性 2 */}
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                实时进度反馈
              </h3>
              <p className="text-slate-600">
                SSE 实时流推送，随时查看 Agent 工作进度和生成结果
              </p>
            </div>

            {/* 特性 3 */}
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                本地存储 + 记忆
              </h3>
              <p className="text-slate-600">
                项目文件本地存储，记忆系统记录用户偏好和历史决策
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 工作流程 */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            工作流程
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {[
                { step: '1', title: '需求分析', desc: 'Agent 解析用户需求，提取关键信息' },
                { step: '2', title: '架构设计', desc: '根据需求设计项目架构和文件结构' },
                { step: '3', title: '代码生成', desc: '逐个生成代码文件并保存到本地' },
                { step: '4', title: '代码审查', desc: '审查生成代码，输出质量报告' },
              ].map((item, i) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div className="pt-1">
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                  {i < 3 && (
                    <div className="absolute left-5 mt-12 w-0.5 h-6 bg-slate-300" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 text-slate-400 text-center">
        <p>Atoms-Demo v0.1.0 — AI-Powered Code Generation Platform</p>
      </footer>
    </div>
  );
}
