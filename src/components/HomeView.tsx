import React, { useState } from 'react';
import { Sparkles, ArrowRight, Activity, Users, DollarSign, Award, Send } from 'lucide-react';
import ContactForm from './ContactForm';
import { Lead } from '../types';

interface HomeViewProps {
  onAddLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => void;
  onNavigate: (view: 'home' | 'profile' | 'projects' | 'ai-products' | 'services' | 'insights' | 'contact' | 'admin') => void;
  setSelectedProjectFilter?: (filter: string) => void;
}

export default function HomeView({ onAddLead, onNavigate, setSelectedProjectFilter }: HomeViewProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Lead['topic']>('企业AI合作');

  const openContact = (topic: Lead['topic']) => {
    setSelectedTopic(topic);
    setShowContactModal(true);
  };

  const handleExperienceAI = () => {
    if (setSelectedProjectFilter) {
      setSelectedProjectFilter('all');
    }
    onNavigate('projects');
  };

  return (
    <div id="home-view-container" className="space-y-16 py-8">
      {/* Hero Section */}
      <section id="hero-slogan-section" className="relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-900 p-8 md:p-12 lg:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-indigo-900),transparent_45%)] opacity-35" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-900/10 rounded-full blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles size={12} className="animate-spin" />
              <span>首席人工智能官 CAIO / AI 业务总经理</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              用 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-emerald-400">AI</span> 把战略变成产品，<br />
              把产品变成 <span className="relative inline-block text-white">
                业务。
                <span className="absolute left-0 right-0 bottom-1 h-2 bg-indigo-500/35 -z-10 rounded"></span>
              </span>
            </h1>

            <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl">
              赵元章 (Siounex)，专注于将尖端大模型技术（Agent、多模态、决策智能）深度注入真实物理实体与复杂企业流转中。不仅提供技术路线，更为集团商业重塑、效率变革负责，追求可量化的业务 ROI 增长。
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-lg hover:shadow-xl transition cursor-pointer"
              >
                <span>立即探讨 AI 转型合作</span>
                <ArrowRight size={14} />
              </button>
              <button
                onClick={() => onNavigate('profile')}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-sm rounded-xl border border-slate-800 hover:border-slate-700 transition cursor-pointer"
              >
                查看职业履历
              </button>
            </div>
          </div>

          {/* Right Visual Column: Connected Competencies Graph */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-80 h-80 flex items-center justify-center">
              {/* Pulsing Concentric Circles */}
              <div className="absolute inset-0 border border-indigo-500/5 rounded-full scale-[1.05] animate-pulse" />
              <div className="absolute inset-4 border border-blue-500/10 rounded-full scale-[0.95]" />
              <div className="absolute inset-10 border border-slate-800 rounded-full" />

              {/* Central Portrait Card */}
              <div className="relative z-20 w-44 h-44 rounded-full p-1.5 bg-gradient-to-tr from-indigo-500 via-blue-500 to-emerald-500 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 relative">
                  <img
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600"
                    alt="Siounex Zhao Portrait"
                    className="w-full h-full object-cover object-top filter grayscale hover:grayscale-0 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle inner overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                </div>
              </div>

              {/* Node Badge 1: AI Product Dev */}
              <div onClick={() => onNavigate('ai-products')} className="absolute -top-1 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-indigo-500/30 text-white text-[11px] font-semibold tracking-wide font-mono shadow-xl hover:border-indigo-400 transition cursor-pointer">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                AI 产品沙盒目录
              </div>

              {/* Node Badge 2: Strategic Mgt */}
              <div onClick={() => onNavigate('services')} className="absolute top-1/2 -translate-y-1/2 -left-6 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-blue-500/30 text-white text-[11px] font-semibold tracking-wide font-mono shadow-xl hover:border-blue-400 transition cursor-pointer">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                企业 AI 实施服务
              </div>

              {/* Node Badge 3: Empowerment */}
              <div onClick={() => onNavigate('insights')} className="absolute top-1/2 -translate-y-1/2 -right-6 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-emerald-500/30 text-white text-[11px] font-semibold tracking-wide font-mono shadow-xl hover:border-emerald-400 transition cursor-pointer">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                观点与方法论专栏
              </div>

              {/* Node Badge 4: Training */}
              <div onClick={() => onNavigate('contact')} className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-purple-500/30 text-white text-[11px] font-semibold tracking-wide font-mono shadow-xl hover:border-purple-400 transition cursor-pointer">
                <span className="w-2 h-2 rounded-full bg-purple-500" />
                合作意向直接登记
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quantitative Proof Section */}
      <section id="metrics-proof-section" className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">实战结果指标证明 (Quantitative Proof)</h2>
          <p className="text-sm text-gray-500">不空谈大模型幻觉，用扎实的数据证明 AI 真实赋能业务成效</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 text-left">
          <div className="bg-slate-50 border border-gray-100 rounded-2xl p-5 md:p-6 hover:shadow-md transition">
            <div className="text-indigo-600 mb-3"><Activity size={24} /></div>
            <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">20+ 个</div>
            <div className="text-xs font-semibold text-slate-700 mt-1">核心标杆项目落地</div>
            <p className="text-slate-400 text-[11px] mt-1">覆盖供应链、金融及企业效率中台多领域</p>
          </div>

          <div className="bg-slate-50 border border-gray-100 rounded-2xl p-5 md:p-6 hover:shadow-md transition">
            <div className="text-blue-600 mb-3"><Award size={24} /></div>
            <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">5+ 线上</div>
            <div className="text-xs font-semibold text-slate-700 mt-1">规模级 AI 主力产品</div>
            <p className="text-slate-400 text-[11px] mt-1">每日承载百万级流转调度与分析</p>
          </div>

          <div className="bg-slate-50 border border-gray-100 rounded-2xl p-5 md:p-6 hover:shadow-md transition">
            <div className="text-emerald-600 mb-3"><DollarSign size={24} /></div>
            <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">¥15M+</div>
            <div className="text-xs font-semibold text-slate-700 mt-1">年降本或业务新增量</div>
            <p className="text-slate-400 text-[11px] mt-1">多维度算法闭环及高频人工调度替代</p>
          </div>

          <div className="bg-slate-50 border border-gray-100 rounded-2xl p-5 md:p-6 hover:shadow-md transition">
            <div className="text-purple-600 mb-3"><Users size={24} /></div>
            <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono">98%</div>
            <div className="text-xs font-semibold text-slate-700 mt-1">用户主观好评满意度</div>
            <p className="text-slate-400 text-[11px] mt-1">人机协作回退机制，确保生产环境稳定</p>
          </div>
        </div>
      </section>

      {/* Path Selection Cards */}
      <section id="path-selection-section" className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">请选择您的沟通路径 (Select Your Path)</h2>
          <p className="text-sm text-gray-500">点击符合您当前身份/诉求的卡片，即刻开启针对性内容探讨</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Path 1: Recruiter */}
          <div className="flex flex-col justify-between bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-500/50 hover:shadow-lg transition group">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700">我是猎头 / 用工单位</span>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">寻找 AI 转型总指挥 / CAIO</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                期望物色一位既懂商业和业务闭环、又能带领 50+ 研发团队完成重度线下场景 AI 变革的领导者。进入结构化表单下载 PDF 简历。
              </p>
              <ul className="text-xs text-slate-700 space-y-1.5 border-t border-gray-100 pt-3">
                <li className="flex items-center gap-1.5">✓ <b>Fudan/CEIBS</b> 复合学历背景</li>
                <li className="flex items-center gap-1.5">✓ 10年+ 数字化及AI产品高层经验</li>
                <li className="flex items-center gap-1.5">✓ 专享中英文高规格 PDF 简历下载</li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="mt-6 w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition cursor-pointer"
            >
              <span>进入职业机会登记</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Path 2: Enterprise Partnership */}
          <div className="flex flex-col justify-between bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-500/50 hover:shadow-lg transition group">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700">我是企业决策人 / 寻找AI合作</span>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition">寻找企业级大模型闭环实施方案</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                期望在公司的客服、供应链、风控等高价值核心环节进行 AI 落地提效。查阅 AI 诊断、定制共创和运营陪跑服务大纲与报价。
              </p>
              <ul className="text-xs text-slate-700 space-y-1.5 border-t border-gray-100 pt-3">
                <li className="flex items-center gap-1.5">✓ 提供企业 GenAI 落地三大核心产品</li>
                <li className="flex items-center gap-1.5">✓ 提供标准交付时效、FAQ及案例关联</li>
                <li className="flex items-center gap-1.5">✓ 预约 30分钟 视频诊断对齐</li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="mt-6 w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 transition cursor-pointer"
            >
              <span>查看企业服务及报价</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Path 3: Experience AI */}
          <div className="flex flex-col justify-between bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-500/50 hover:shadow-lg transition group">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700">我想体验AI产品</span>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition">观摩体验 AI 实地模拟控制台</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                作为同行或测评人，期望直观了解赵元章设计的产品水准。前往产品目录了解各分类应用之痛点，跳转体验外部沙箱产品。
              </p>
              <ul className="text-xs text-slate-700 space-y-1.5 border-t border-gray-100 pt-3">
                <li className="flex items-center gap-1.5">✓ <b>4大主导产品</b> 沙盒及Changelog</li>
                <li className="flex items-center gap-1.5">✓ UTM追踪及安全隐私合规标准提示</li>
                <li className="flex items-center gap-1.5">✓ 开放测试、概念验证等全生命状态</li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('ai-products')}
              className="mt-6 w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition cursor-pointer"
            >
              <span>浏览 AI 创新产品沙盒</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </section>

      {/* Embedded Quick Form / Footer CTA */}
      <section id="embedded-cta-section" className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2 space-y-4">
          <h3 className="text-xl font-bold text-slate-950">对我的实践感兴趣？立刻进行留言</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            任何留言均会实时登记至我的<b>后台系统控制面板 (Admin Console)</b>。猎头、高校交流及合作方，可在顶部进入 [Admin控制台] - [线索管理] 亲自模拟 AI 回信或查看线索实时排序。
          </p>
          <div className="text-xs text-slate-400 font-mono">
            工作邮箱: siounexzhao@gmail.com | 微信: Siounex_Zhao
          </div>
        </div>
        <div className="md:w-1/2 w-full">
          <ContactForm onAddLead={onAddLead} defaultTopic={selectedTopic} />
        </div>
      </section>

      {/* Modal for Card click popup */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-xl w-full">
            <ContactForm 
              onAddLead={onAddLead} 
              defaultTopic={selectedTopic} 
              onClose={() => setShowContactModal(false)} 
            />
          </div>
        </div>
      )}
    </div>
  );
}
