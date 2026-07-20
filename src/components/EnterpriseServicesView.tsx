import React, { useState } from 'react';
import { Service } from '../types';
import { INITIAL_SERVICES } from '../data';
import { 
  CheckCircle, ArrowRight, HelpCircle, ShieldAlert, FileCheck, 
  Calendar, Award, Sparkles, Phone, ChevronDown, CheckCircle2
} from 'lucide-react';

interface EnterpriseServicesViewProps {
  onBackToHome: () => void;
  onNavigateToContact: (topic: any) => void;
}

export default function EnterpriseServicesView({ onBackToHome, onNavigateToContact }: EnterpriseServicesViewProps) {
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const toggleFaq = (faqId: string) => {
    if (expandedFaq === faqId) {
      setExpandedFaq(null);
    } else {
      setExpandedFaq(faqId);
    }
  };

  // Process mapping for visual timeline
  const getServiceColor = (id: string) => {
    if (id === 'service-strategy') return 'indigo';
    if (id === 'service-co-create') return 'blue';
    return 'emerald';
  };

  return (
    <div id="enterprise-services-view" className="space-y-16 py-6">
      
      {/* Header section with high-contrast elegant presentation */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-indigo-600 font-mono tracking-widest uppercase bg-indigo-50 px-2.5 py-1 rounded-full">
          B2B DIGITAL TRANSFORMATION
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          将大模型前沿势能，转化为真实物理世界的 <span className="text-indigo-600">ROI 增长</span>
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-2xl mx-auto">
          拒绝虚无的“PPT概念”和廉价套壳，我为您提供可体验、可验证的闭环大模型全套实施服务。协助董事会、管理层理清路径，小步快跑，快速建立降本增效标杆。
        </p>
      </div>

      {/* Services Bento Grid / Flow */}
      <div className="space-y-12">
        {INITIAL_SERVICES.map((service, idx) => {
          const color = getServiceColor(service.id);
          const bgBadge = color === 'indigo' ? 'bg-indigo-50 text-indigo-700' : color === 'blue' ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700';
          const bgBullet = color === 'indigo' ? 'text-indigo-600' : color === 'blue' ? 'text-blue-600' : 'text-emerald-600';
          const btnClass = color === 'indigo' ? 'bg-indigo-600 hover:bg-indigo-700' : color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700';

          return (
            <div 
              key={service.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 hover:shadow-xl transition relative overflow-hidden"
            >
              {/* Left Column: Core Meta (Col span 5) */}
              <div className="lg:col-span-5 space-y-5 text-left">
                <div className="space-y-1">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${bgBadge}`}>
                    服务类型 0{idx + 1}
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">{service.name}</h2>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">适用对象 Target</span>
                    <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-relaxed">{service.targetUser}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">痛点突破 Solve</span>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{service.problem}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-3 text-xs border-t border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">交付时效 Duration</span>
                    <span className="font-bold text-slate-800">{service.duration}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">合作模式 Model</span>
                    <span className="font-bold text-slate-800">{service.cooperationModel}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigateToContact('企业AI合作')}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-5 text-white font-bold text-sm rounded-xl transition cursor-pointer shadow-md ${btnClass}`}
                >
                  <Calendar size={15} />
                  <span>预约此项合作咨询</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Right Column: Process & Deliverables (Col span 7) */}
              <div className="lg:col-span-7 space-y-6 text-left lg:border-l lg:border-slate-100 lg:pl-8">
                
                {/* Deliverables checklist */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">标准可验证产出 Deliverables</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <FileCheck size={16} className={`${bgBullet} shrink-0 mt-0.5`} />
                        <span className="text-xs text-slate-700 leading-normal font-semibold">{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Milestones / Timeline Process */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">实施路线与流转 Steps</span>
                  <div className="relative border-l-2 border-slate-100 ml-2.5 pl-5 space-y-4 text-xs">
                    {service.process.map((pStep, pIdx) => (
                      <div key={pIdx} className="relative">
                        {/* Dot */}
                        <div className={`absolute -left-[27px] top-0.5 w-3 h-3 rounded-full border-2 border-white bg-indigo-500 shadow-sm`} />
                        <p className="text-slate-600 font-medium">{pStep}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Structured FAQs */}
      <section className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 md:p-8 space-y-8 text-left">
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle size={20} className="text-indigo-600" />
            企业合作 FAQ (Cooperation Questions)
          </h3>
          <p className="text-xs text-slate-500">
            关于大模型敏捷落地、合规防幻觉与商业化指标评估的常见疑问解答
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {INITIAL_SERVICES.flatMap(s => s.faq).map((faqItem, fIdx) => {
            const isExpanded = expandedFaq === `faq-${fIdx}`;
            return (
              <div 
                key={fIdx}
                className="bg-white border border-slate-200 rounded-2xl p-4 cursor-pointer hover:border-slate-300 transition"
                onClick={() => toggleFaq(`faq-${fIdx}`)}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-slate-900">{faqItem.q}</span>
                  <ChevronDown 
                    size={15} 
                    className={`text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
                  />
                </div>
                {isExpanded && (
                  <p className="text-xs text-slate-500 leading-relaxed mt-3 pt-3 border-t border-slate-100">
                    {faqItem.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Action footer */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 text-center space-y-6">
        <h3 className="text-2xl font-extrabold tracking-tight">需要定制化的行业解决方案？</h3>
        <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
          点击下方按钮进入联系合作表单，输入您的具体公司、联系方式与核心困难，我将在 24 小时内向您发送初判建议，或安排一场半小时的免费视频评估。
        </p>
        <button
          onClick={() => onNavigateToContact('企业AI合作')}
          className="inline-flex items-center gap-1.5 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-lg"
        >
          <Phone size={13} />
          <span>前往预约 / 提交意向表单</span>
          <ArrowRight size={13} />
        </button>
      </div>

    </div>
  );
}
