import React, { useState } from 'react';
import { Article } from '../types';
import { INITIAL_ARTICLES } from '../data';
import { 
  ArrowLeft, Calendar, Clock, BookOpen, Send, CheckCircle, 
  ExternalLink, ChevronRight, Tag, Bookmark, Sparkles 
} from 'lucide-react';

interface InsightsViewProps {
  onBackToHome: () => void;
  onSelectProject: (projectId: string) => void;
}

export default function InsightsView({ onBackToHome, onSelectProject }: InsightsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  
  // Newsletter subscription state
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Filter helper
  const filteredArticles = INITIAL_ARTICLES.filter(art => {
    if (selectedCategory === 'all') return true;
    return art.type === selectedCategory;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setSubscribed(true);
    setEmailInput('');
  };

  // Simple Markdown to JSX renderer to ensure React 19 compatibility without external packages
  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('## ')) {
        return (
          <h2 key={idx} className="text-xl font-bold text-slate-900 tracking-tight mt-8 mb-4 border-b border-slate-100 pb-2">
            {trimmed.substring(3)}
          </h2>
        );
      }
      if (trimmed.startsWith('- **')) {
        const rest = trimmed.substring(4);
        const splitIdx = rest.indexOf('**');
        if (splitIdx !== -1) {
          const boldPart = rest.substring(0, splitIdx);
          const plainPart = rest.substring(splitIdx + 2);
          return (
            <li key={idx} className="text-slate-700 text-sm leading-relaxed my-2 pl-4 list-disc list-inside">
              <strong>{boldPart}</strong>{plainPart}
            </li>
          );
        }
      }
      if (trimmed.startsWith('1. **')) {
        const rest = trimmed.substring(5);
        const splitIdx = rest.indexOf('**');
        if (splitIdx !== -1) {
          const boldPart = rest.substring(0, splitIdx);
          const plainPart = rest.substring(splitIdx + 2);
          return (
            <div key={idx} className="text-slate-700 text-sm leading-relaxed my-2.5 pl-2">
              <span className="font-bold text-indigo-600 mr-1.5">{pIdx(trimmed)}.</span>
              <strong>{boldPart}</strong>{plainPart}
            </div>
          );
        }
      }
      if (trimmed === '---') {
        return <hr key={idx} className="my-8 border-slate-200" />;
      }
      if (trimmed.length > 0) {
        return (
          <p key={idx} className="text-slate-700 text-sm leading-relaxed my-4 text-justify">
            {trimmed}
          </p>
        );
      }
      return <div key={idx} className="h-2" />;
    });
  };

  const pIdx = (trimmed: string) => {
    const match = trimmed.match(/^(\d+)/);
    return match ? match[1] : '1';
  };

  const categoryOptions = [
    { id: 'all', name: '全部文章' },
    { id: '行业研判', name: '行业研判' },
    { id: '项目复盘', name: '项目复盘' },
    { id: '工具实践', name: '工具实践' },
    { id: '战略方法', name: '战略方法' },
    { id: 'AI教育落地', name: 'AI教育落地' }
  ];

  return (
    <div id="insights-view" className="space-y-12 py-6">
      
      {/* 1. Article Reader Screen */}
      {selectedArticle ? (
        <div className="max-w-3xl mx-auto space-y-8 text-left">
          {/* Back Action */}
          <button
            onClick={() => {
              setSelectedArticle(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
          >
            <ArrowLeft size={13} />
            <span>返回文章列表</span>
          </button>

          {/* Article Header Meta */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">
                {selectedArticle.type}
              </span>
              <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10.5px]">
                <Calendar size={11} />
                <span>发布：{selectedArticle.publishDate}</span>
                <span className="text-slate-300">•</span>
                <Clock size={11} />
                <span>阅读 {selectedArticle.readTimeMin} 分钟</span>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              {selectedArticle.title}
            </h1>

            <p className="text-xs text-slate-500 bg-slate-50 border-l-4 border-indigo-500 p-3 rounded-r-xl italic leading-relaxed">
              <strong>摘要：</strong>{selectedArticle.summary}
            </p>
          </div>

          {/* Article Cover Image */}
          <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden border border-slate-200">
            <img 
              src={selectedArticle.cover} 
              alt={selectedArticle.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body Content */}
          <div className="prose max-w-none prose-slate">
            {renderMarkdown(selectedArticle.content)}
          </div>

          {/* Footer CTA & Project Connection as per PRD 7.7 */}
          {selectedArticle.relatedProjectId && (
            <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest font-mono">Case Connection</span>
                <h4 className="text-sm font-bold text-slate-900">本文提到的代表项目已支持在线体验与沙盒调试</h4>
                <p className="text-[11px] text-slate-500">深入观摩该系统在物理重场景下的具体派单与强化算法成果</p>
              </div>
              <button
                onClick={() => onSelectProject(selectedArticle.relatedProjectId!)}
                className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition cursor-pointer shrink-0"
              >
                <span>直达此项目详情</span>
                <ExternalLink size={12} />
              </button>
            </div>
          )}

          {/* Reader author block */}
          <div className="border-t border-slate-100 pt-8 mt-12 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 bg-slate-50">
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600" 
                alt="Siounex Zhao" 
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">赵元章 (Siounex)</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">大模型实战经营者，致力于通过算法闭环交付量化 ROI 成果。</p>
            </div>
          </div>
        </div>
      ) : (
        /* 2. Article Catalog Screen */
        <div className="space-y-12">
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 text-left">
            <div className="space-y-2">
              <span className="text-xs font-bold text-indigo-600 font-mono tracking-widest uppercase bg-indigo-50 px-2 py-1 rounded">
                INSIGHTS & METHODOLOGIES
              </span>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">观点与战略方法</h1>
              <p className="text-sm text-slate-500 max-w-xl">
                我在大模型落地、物流调度算法、个人效率重塑和敏捷产品定义中的一手复盘。
              </p>
            </div>

            {/* Filter tags */}
            <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0">
              {categoryOptions.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedCategory(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedCategory === opt.id 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            
            {/* Left Col span 2: Articles loop */}
            <div className="md:col-span-2 space-y-6">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl">
                  <p className="text-sm text-slate-500">该分类下暂无已发布的文章，敬请期待！</p>
                </div>
              ) : (
                filteredArticles.map(art => (
                  <div 
                    key={art.id}
                    onClick={() => {
                      setSelectedArticle(art);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex flex-col sm:flex-row gap-5 bg-white border border-slate-200 hover:border-indigo-500/30 hover:shadow-lg rounded-2xl p-4 transition cursor-pointer group"
                  >
                    {/* Cover thumbnail */}
                    <div className="w-full sm:w-40 h-28 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                      <img 
                        src={art.cover} 
                        alt={art.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>

                    {/* Content text meta */}
                    <div className="flex-1 flex flex-col justify-between py-0.5 space-y-2">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-extrabold uppercase bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded">
                            {art.type}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">{art.publishDate}</span>
                        </div>
                        <h3 className="text-md font-bold text-slate-900 group-hover:text-indigo-600 transition leading-snug">
                          {art.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {art.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1">
                        <span className="flex items-center gap-1">
                          <BookOpen size={11} />
                          {art.readTimeMin} 分钟阅读
                        </span>
                        <span className="text-indigo-500 font-semibold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                          阅读全文
                          <ChevronRight size={10} />
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right Col span 1: Sticky Sidebar newsletter & topics */}
            <div className="space-y-6">
              {/* Subscription card */}
              <div className="bg-slate-900 text-white border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold flex items-center gap-1.5">
                    <Bookmark size={14} className="text-indigo-400" />
                    精选专栏 & 动态订阅
                  </h4>
                  <p className="text-xs text-slate-400 leading-normal">
                    订阅我在大模型战略、算法重写、企业提效方面的最新研判周报。
                  </p>
                </div>

                {subscribed ? (
                  <div className="bg-indigo-950/50 border border-indigo-500/20 p-3 rounded-xl text-center space-y-1 animate-pulse">
                    <CheckCircle className="text-indigo-400 mx-auto" size={18} />
                    <span className="text-xs font-bold text-indigo-300 block">订阅成功！</span>
                    <p className="text-[10px] text-slate-500">感谢您的关注，周报将在发布时同步投递。</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-2">
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="您的工作邮箱 (e.g. name@company.com)"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500 placeholder-slate-600"
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      <Send size={11} />
                      <span>确认订阅</span>
                    </button>
                  </form>
                )}
                <div className="text-[10px] text-slate-500 font-mono text-center">
                  SECURE VERIFICATION // NO SPAM GUARANTEED
                </div>
              </div>

              {/* Topics block */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">热度主题词 Clouds</span>
                <div className="flex flex-wrap gap-1.5">
                  {['大模型Agent', '物流运营控制(OPC)', '强化学习', '时序模型', 'ROI测算', '微调蒸馏', '数据合规', '自愈用例'].map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-1 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 rounded text-[10.5px] text-slate-600 font-medium transition cursor-default"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
