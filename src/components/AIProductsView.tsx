import React, { useState } from 'react';
import { Product } from '../types';
import { INITIAL_PRODUCTS_CATALOGUE } from '../data';
import { 
  ExternalLink, ShieldCheck, CheckCircle2, Info, ArrowLeft,
  Briefcase, Sparkles, Layers, Cpu, FileText, ChevronRight, Lock
} from 'lucide-react';

interface AIProductsViewProps {
  onBackToHome: () => void;
  onNavigateToContact: (topic: any) => void;
}

export default function AIProductsView({ onBackToHome, onNavigateToContact }: AIProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Icon mapping helper
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase': return <Briefcase className="text-indigo-500" size={20} />;
      case 'Sparkles': return <Sparkles className="text-pink-500" size={20} />;
      case 'Layers': return <Layers className="text-blue-500" size={20} />;
      case 'Cpu': return <Cpu className="text-emerald-500" size={20} />;
      default: return <Cpu className="text-indigo-500" size={20} />;
    }
  };

  // Status styling map
  const getStatusBadge = (status: Product['status']) => {
    const map = {
      'Live': { bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', text: '已上线 Live' },
      'Beta': { bg: 'bg-blue-500/10 text-blue-400 border-blue-500/20', text: '公测中 Beta' },
      'Internal': { bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20', text: '内部试用' },
      'Paused': { bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20', text: '维护中 Paused' },
      'PoC': { bg: 'bg-purple-500/10 text-purple-400 border-purple-500/20', text: '概念验证 PoC' },
    };
    const style = map[status] || map['Live'];
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${style.bg}`}>
        {style.text}
      </span>
    );
  };

  // Categories helper
  const categories = [
    { id: 'all', name: '全部 AI 产品' },
    { id: 'career', name: '求职与职业' },
    { id: 'content', name: '内容生产' },
    { id: 'efficiency', name: '企业效率' },
    { id: 'creative', name: '创意与娱乐' }
  ];

  const getProductCategory = (id: string) => {
    if (id === 'product-career') return 'career';
    if (id === 'product-format') return 'content';
    if (id === 'product-research') return 'efficiency';
    if (id === 'product-comic') return 'creative';
    return 'efficiency';
  };

  const filteredProducts = INITIAL_PRODUCTS_CATALOGUE.filter(prod => {
    if (selectedCategory === 'all') return true;
    return getProductCategory(prod.id) === selectedCategory;
  });

  const handleExternalJump = (prod: Product) => {
    // Record UTM tracing simulation as per PRD 8.3 & 12.2
    const finalUrl = `${prod.url}?${prod.utmConfig}`;
    const confirmed = window.confirm(`【跳转提示】您即将前往外部 AI 产品体验站：\n\n域名: ${prod.url}\n携带参数: ${prod.utmConfig}\n\n是否继续跳转？`);
    if (confirmed) {
      window.open(finalUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div id="ai-products-view" className="space-y-12 py-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <button 
              onClick={onBackToHome}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition mr-1"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-xs font-bold text-indigo-600 font-mono tracking-widest uppercase bg-indigo-50 px-2 py-1 rounded">
              AI RUNTIME SOLUTIONS
            </span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">AI 创新产品沙盒目录</h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            我主导设计和开发的智能化产品。所有项目均提供真实的 AI 节点接口、用例追踪和数据隐私保障，供您直接测试与业务对接。
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0 self-start md:self-center">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedCategory === cat.id 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProducts.map(prod => (
          <div 
            key={prod.id} 
            className="flex flex-col justify-between bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-xl transition group relative overflow-hidden"
          >
            {/* Ambient Background Glow for Featured */}
            {prod.isFeatured && (
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -z-10" />
            )}

            <div className="space-y-5">
              {/* Top Row: Logo & Status */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm group-hover:scale-105 transition">
                    {getIcon(prod.logo)}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                      {prod.name}
                      {prod.isFeatured && (
                        <span className="px-1.5 py-0.5 rounded bg-pink-500/10 text-pink-500 text-[8px] font-bold">精选</span>
                      )}
                    </h3>
                    <p className="text-xs font-mono text-slate-400">{prod.englishName}</p>
                  </div>
                </div>
                {getStatusBadge(prod.status)}
              </div>

              {/* Core statement */}
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">痛点针对 Focus</span>
                <p className="text-xs text-slate-600 font-medium bg-slate-50 border border-slate-100 p-2.5 rounded-xl leading-relaxed">
                  {prod.problem}
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">功能矩阵 Features</span>
                <ul className="text-xs text-slate-700 space-y-1.5">
                  {prod.features.slice(0, 2).map((feat, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-indigo-500 font-bold shrink-0 mt-0.5">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[9px] font-mono text-slate-400 block uppercase">Fee Structure</span>
                <span className="text-xs font-bold text-slate-800">{prod.price}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedProduct(prod)}
                  className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  详细规格
                </button>
                <button
                  onClick={() => handleExternalJump(prod)}
                  className="flex items-center gap-1.5 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  <span>立即体验</span>
                  <ExternalLink size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Safety & Trust banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-2">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Lock size={18} className="text-indigo-400" />
            数据隐私与免责标准 (Data & Compliance Assurance)
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
            所有产品及演示模块均经过严格的脱敏审计。我们采用本地沙箱与独立云服务双层隔离，承诺绝不搜集、存储和传输客户个人资产、财务账号、密钥明文等涉密信息，您可以放心地在模拟控制台调试。
          </p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <button 
            onClick={() => onNavigateToContact('产品体验咨询')}
            className="py-2.5 px-5 bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs rounded-xl transition cursor-pointer"
          >
            获取定制产品共创评估
          </button>
        </div>
      </section>

      {/* Detail Modal Popup */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 md:p-8 space-y-6 shadow-2xl relative my-8">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 p-1.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-900 transition"
            >
              <ArrowLeft size={18} className="rotate-90" />
            </button>

            {/* Title block */}
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                {getIcon(selectedProduct.logo)}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-black text-slate-900">{selectedProduct.name}</h2>
                  {getStatusBadge(selectedProduct.status)}
                </div>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">{selectedProduct.englishName}</p>
              </div>
            </div>

            {/* Specs Block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left border-t border-b border-slate-100 py-6">
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">适用群体 Target User</span>
                  <p className="text-xs text-slate-700 font-semibold mt-1">{selectedProduct.targetUser}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">资费结构 Pricing</span>
                  <p className="text-xs text-slate-700 font-semibold mt-1">{selectedProduct.price}</p>
                </div>
              </div>
              
              <div className="space-y-1 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck size={11} className="text-emerald-500" />
                  数据合规与安全
                </span>
                <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                  {selectedProduct.privacyNote}
                </p>
              </div>
            </div>

            {/* Core Features list fully */}
            <div className="space-y-2 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">核心技术特性 Features</span>
              <div className="grid grid-cols-1 gap-2.5">
                {selectedProduct.features.map((feat, index) => (
                  <div key={index} className="flex items-start gap-2.5 p-3 bg-slate-50/50 hover:bg-slate-50 rounded-xl border border-slate-100/80 transition">
                    <CheckCircle2 size={14} className="text-indigo-500 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-normal">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Change log */}
            <div className="space-y-2 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">更新日志 Changelog</span>
              <div className="space-y-3">
                {selectedProduct.changelog.map((log, i) => (
                  <div key={i} className="text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-center justify-between border-b border-slate-200/50 pb-1.5 mb-1.5">
                      <span className="font-bold text-slate-800">{log.version}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{log.date}</span>
                    </div>
                    <ul className="space-y-1 text-slate-500 pl-1">
                      {log.log.map((line, li) => (
                        <li key={li} className="list-disc list-inside text-[11px]">{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer row */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedProduct(null)}
                className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs transition cursor-pointer"
              >
                关闭
              </button>
              <button
                onClick={() => {
                  setSelectedProduct(null);
                  handleExternalJump(selectedProduct);
                }}
                className="flex items-center gap-1.5 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition cursor-pointer"
              >
                <span>立即前往体验</span>
                <ExternalLink size={12} />
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
