import React, { useState } from 'react';
import { Mail, Phone, MapPin, Download, Briefcase, GraduationCap, ChevronRight, QrCode, FileText, CheckCircle2 } from 'lucide-react';
import { CareerNode } from '../types';

interface ProfileViewProps {
  careerHistory: CareerNode[];
  onNavigate: (view: 'home' | 'profile' | 'projects' | 'admin') => void;
}

export default function ProfileView({ careerHistory, onNavigate }: ProfileViewProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      // Create and download a simple simulated resume text file
      const blob = new Blob([
        `赵元章 (Siounex) - CAIO / AI事业部总经理 简历存档\n\n` +
        `教育背景:\n- 中欧国际工商学院 (CEIBS) - 数字化领导力 MBA\n- 复旦大学 - 计算机科学与技术\n\n` +
        `核心成就:\n1. 成功交付 20+ 个集团AI深度改造项目\n2. OPC智能履约调度控制台年节省直接履约成本 ¥15M+\n3. 搭建 50+ 人 AI 战略及算法中台研发中心\n`
      ], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = '赵元章_Siounex_AI事业部负责人_中英文简历.txt';
      link.click();
      URL.revokeObjectURL(url);
    }, 1200);
  };

  const skills = [
    { cat: 'AI/大模型', items: ['Agent多代理协作', 'LLM Fine-tuning/微调', '多模态RAG', '时空规划算法', '深度强化学习'] },
    { cat: '战略与商业化', items: ['数字化转型战略', 'AI ROI测算框架', '敏捷高管培训', '产品矩阵定义', '成本优化规划'] },
    { cat: '组织与研发管理', items: ['敏捷架构 (CoE)', '跨职能团队管理 (50+人)', 'CI/CD自主回归', '高并发微服务'] }
  ];

  return (
    <div id="profile-view-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-8 items-start">
      {/* LEFT SIDEBAR */}
      <aside id="profile-left-sidebar" className="lg:col-span-4 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        {/* Basic Info */}
        <div className="text-center space-y-3 pb-6 border-b border-gray-100">
          <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-indigo-50 bg-slate-100 shadow">
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600"
              alt="Zhao Yuanzhang Siounex Headshot"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">赵元章 / Siounex</h2>
            <p className="text-xs font-semibold text-indigo-600 mt-1 uppercase tracking-wider">AI事业部总经理 / CAIO / AI业务负责人</p>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto">
            “以商业ROI和闭环成效为导向，结合前沿大模型与时空算法，设计并落地复杂的企业决策大脑。”
          </p>
        </div>

        {/* Contact Specs */}
        <div className="space-y-3.5 text-xs text-slate-700">
          <div className="flex items-center gap-3">
            <Mail className="text-slate-400" size={15} />
            <a href="mailto:siounexzhao@gmail.com" className="hover:text-indigo-600 font-mono">siounexzhao@gmail.com</a>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-slate-400" size={15} />
            <span className="font-mono">+86 186-2158-XXXX (上海/深圳)</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-slate-400" size={15} />
            <span>中国 · 上海 (张江高科 / 全球支持)</span>
          </div>
        </div>

        {/* WeChat QR Code Section */}
        <div className="bg-slate-50 border border-gray-100 rounded-2xl p-4 flex items-center gap-4">
          <div className="p-2 bg-white rounded-lg border border-gray-100 shadow-sm text-slate-900">
            <QrCode size={48} className="text-indigo-600" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-gray-900">添加个人微信</div>
            <div className="text-[10px] text-gray-500 font-mono">Siounex_Zhao (赵元章)</div>
            <div className="text-[10px] text-indigo-600 font-semibold">扫码或搜索添加，即刻沟通</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow transition disabled:opacity-50"
          >
            <Download size={13} />
            <span>{downloading ? '生成中...' : '下载PDF简历'}</span>
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
          >
            <span>观摩全部项目</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {/* Education Credentials */}
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
            <GraduationCap className="text-indigo-600" size={14} />
            教育资质 (Education)
          </h4>
          <div className="space-y-3.5">
            <div className="flex gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5" />
              <div>
                <div className="text-xs font-bold text-gray-900">中欧国际工商学院 (CEIBS)</div>
                <div className="text-[10px] text-gray-500">数字化敏捷领导力 MBA 课程 | 高级管理者项目</div>
              </div>
            </div>
            <div className="flex gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5" />
              <div>
                <div className="text-xs font-bold text-gray-900">复旦大学 (Fudan University)</div>
                <div className="text-[10px] text-gray-500">计算机科学与技术学士 / 算法实验室优秀成员</div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Tag Cloud */}
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="text-indigo-600" size={14} />
            专业能力矩阵 (Competency)
          </h4>
          <div className="space-y-3">
            {skills.map((cat, i) => (
              <div key={i} className="space-y-1">
                <span className="text-[10px] font-semibold text-gray-400 block">{cat.cat}</span>
                <div className="flex flex-wrap gap-1">
                  {cat.items.map((item, j) => (
                    <span key={j} className="px-2 py-0.5 rounded bg-slate-50 border border-gray-100 text-[10px] font-medium text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main id="profile-main-area" className="lg:col-span-8 space-y-8">
        {/* Career 30s Snapshot Bento */}
        <section id="career-snapshot-bento" className="space-y-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <span className="w-3 h-3 bg-indigo-600 rounded"></span>
            30秒职业概览 (CAIO & AI 业务负责人画像)
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Strategy Card */}
            <div className="bg-gradient-to-br from-indigo-50/50 to-white border border-indigo-100/30 rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold text-indigo-700 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                战略规划与顶层设计
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                将集团高层商业目标转换为可量化的算法约束与 AI 实施矩阵。提供成熟的 **ROI 测算框架** 和大模型混动云部署规范，实现前瞻科技与企业风组合规的双优。
              </p>
            </div>

            {/* Product Card */}
            <div className="bg-gradient-to-br from-blue-50/50 to-white border border-blue-100/30 rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                智能产品闭环定义
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                深度把控核心产品（如多代理Agent协作控制台、高频舆情量化系统）的生命周期。首创 **“人机协作回退机制”**，保障高并发、实地噪音物理履约中的 100% 稳定性。
              </p>
            </div>

            {/* Management Card */}
            <div className="bg-gradient-to-br from-emerald-50/50 to-white border border-emerald-100/30 rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                大团队规模化交付
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                带领 50+ 建制的 AI 核心中心（涵盖前沿算法科学家、NLP/CV专家、后端开发及商业顾问），协同实现多行业 20+ 个集团级重点智能化转型项目的稳定按时履约。
              </p>
            </div>

            {/* Organization Card */}
            <div className="bg-gradient-to-br from-purple-50/50 to-white border border-purple-100/30 rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold text-purple-700 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                敏捷组织 AI 赋能
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                规划并搭建去中心化的 AI 核心工作组（AI CoE）。推动千人级敏捷工作流，并主编企业内部 AI 安全合规规范，使内部跨部门沟通与事务自主响应效率提升 35% 以上。
              </p>
            </div>
          </div>
        </section>

        {/* Career Timeline */}
        <section id="career-timeline-details" className="space-y-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <span className="w-3 h-3 bg-indigo-600 rounded"></span>
            职业实战履历 Timeline
          </h3>

          <div className="relative border-l-2 border-slate-100 ml-4 pl-6 space-y-8">
            {careerHistory.map((node) => (
              <div key={node.id} className="relative group">
                {/* Timeline Dot Indicator */}
                <span className="absolute -left-[31px] top-1.5 bg-white border-2 border-indigo-600 w-4.5 h-4.5 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:scale-110 transition duration-300">
                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full group-hover:bg-white" />
                </span>

                {/* Main Card */}
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-50 pb-3 mb-4">
                    <div>
                      <h4 className="text-md sm:text-lg font-extrabold text-slate-900">{node.role}</h4>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">{node.company}</div>
                    </div>
                    <span className="inline-block px-2.5 py-1 text-[11px] font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-100/40 rounded-full sm:self-start">
                      {node.period}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {node.description}
                  </p>

                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">核心交付成果与产出亮点：</div>
                    <div className="space-y-2">
                      {node.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex gap-2.5 text-xs text-slate-700 leading-relaxed">
                          <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={14} />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
