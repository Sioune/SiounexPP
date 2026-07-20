import React, { useState, useMemo } from 'react';
import { Project, Lead } from '../types';
import { Filter, Eye, Layers, Lock, FileSpreadsheet, Sparkles, PlusCircle } from 'lucide-react';
import ContactForm from './ContactForm';

interface ProjectsViewProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onAddLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => void;
  selectedCategoryFilter?: string;
  setSelectedCategoryFilter?: (filter: string) => void;
}

export default function ProjectsView({
  projects,
  onSelectProject,
  onAddLead,
  selectedCategoryFilter = 'all',
  setSelectedCategoryFilter
}: ProjectsViewProps) {
  // Filters state
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [onlyExperienceable, setOnlyExperienceable] = useState<boolean>(false);
  const [showContactModal, setShowContactModal] = useState<boolean>(false);
  
  // Interactive "Load More" state
  const [expandedProjectsCount, setExpandedProjectsCount] = useState<number>(3); 
  const [hasLoadedExtra, setHasLoadedExtra] = useState<boolean>(false);
  const [localProjects, setLocalProjects] = useState<Project[]>(projects);

  // Synchronize initial projects
  React.useEffect(() => {
    setLocalProjects(projects);
  }, [projects]);

  const handleLoadMore = () => {
    if (!hasLoadedExtra) {
      // Simulate adding two new high-fidelity cases when "Load More" is clicked!
      const extraProjects: Project[] = [
        {
          id: 'smart-retail-crm',
          title: 'Smart Retail AI-CRM 智能客服导购中台',
          subtitle: '基于LLM与企业知识库的线上金牌导购系统，支持千店千面部署',
          category: 'Product',
          industry: 'E-commerce',
          status: 'Live',
          isExperienceable: true,
          tags: ['智能导购', '知识图谱', '多模态RAG', '语义搜索'],
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800',
          summary: '打通线上电商与线下ERP，利用大语言模型代替人工在线答疑和个性化搭配推介，单店离线转化率提升14%。',
          background: '零售企业面临客服人员流失率高、新员工业务不熟、私域流量流失等问题。需要一款能低门槛输出专业黄金销售语录的智能大脑。',
          role: '担任技术及产品总负责人，打通多语言商品画像与语义搜索引擎，在20家品牌示范店进行了为期半年的A/B测试。',
          aiIntegration: '通过语义大模型解析消费者购买意向，结合专属知识图谱进行结构化商品推荐；运用混合增强生成 (RAG) 技术确保客服回复零幻觉、零安全隐患。',
          process: '构建品牌导购语料知识库 -> 蒸馏与轻量化微调模型 -> 对接多品牌零售 CRM 插件上线。',
          reflection: '大模型做消费端导购必须确保绝对的高情商与事实严谨性。通过定制专属奖励模型的强化学习（RLHF），大幅改善了AI的口吻温和度与推销合理性。',
          deliverables: [
            '品牌AI导购多维推荐沙箱',
            '千店千面专属企业 RAG 知识管理台',
            '全场景 AI 模拟质检审核工具'
          ],
          stats: [
            { label: '线上成单转化率', value: '⬆️ 14.5%' },
            { label: '平均对话轮数', value: '8.4轮' },
            { label: '人工运营成本节省', value: '45%' }
          ]
        },
        {
          id: 'enterprise-risk-audit',
          title: 'Fin-Compliance Audit System 金融合规智核系统',
          subtitle: '基于生成式AI的金融审计和异常洗钱风控分析大脑',
          category: 'Strategy',
          industry: 'Finance',
          status: 'Live',
          isExperienceable: false,
          tags: ['风控安全', '合同合规', '图神经网络', '审计Agent'],
          image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800',
          summary: '自主研发大语言模型辅助法务与审计审核流水线，支持十万页复杂合同与流水交叉比对，识别隐藏洗钱链路。',
          background: '传统银行反洗钱与内审主要依赖写死的规则过滤，误报率极高（>95%），导致人工审核团队尾大不掉，急需智能化语义级线索研判。',
          role: '担任集团风控部门技术领头人，协助算法团队开发特有语义解析网络，制定全生命周期金融合同语义审计标准。',
          aiIntegration: '使用结合了图神经网络 (GNN) 关联特征与 LLM 规则推理的智能 Agent，可一键完成从实体抽取、关系推理、到多层关联方穿透审核，自动撰写完整的反洗钱研判报告。',
          process: '模型构建 -> 流动图关联穿透算法集成 -> 万页合同压力审计试运行。',
          reflection: '合规安全审计需要极高的“证据链可回溯性”。我们在系统架构中坚持设计了“双重归因树展示”，确保 AI 给出的每一句研判结论都能通过精确的高亮原文索引锚定到其出处。',
          deliverables: [
            '金融合同实体与异常交易关联穿透审计控制台',
            '符合银保监会标准的 AI 审计工作报告自动排版引擎',
            '多层次隐私脱敏隔离网关'
          ],
          stats: [
            { label: '内审漏报率控制在', value: '0.01%以下' },
            { label: '单份审计耗时由', value: '3天 ➡️ 10分钟' },
            { label: '风控研判误报降低', value: '62%' }
          ]
        }
      ];
      setLocalProjects(prev => [...prev, ...extraProjects]);
      setHasLoadedExtra(true);
    }
    setExpandedProjectsCount(prev => prev + 3);
  };

  // Filter logic
  const filteredProjects = useMemo(() => {
    return localProjects.filter(p => {
      // Category filter
      if (selectedCategoryFilter !== 'all' && p.category !== selectedCategoryFilter) {
        return false;
      }
      // Industry filter
      if (selectedIndustry !== 'all' && p.industry !== selectedIndustry) {
        return false;
      }
      // Status filter
      if (selectedStatus !== 'all' && p.status !== selectedStatus) {
        return false;
      }
      // Experienceable filter
      if (onlyExperienceable && !p.isExperienceable) {
        return false;
      }
      return true;
    });
  }, [localProjects, selectedCategoryFilter, selectedIndustry, selectedStatus, onlyExperienceable]);

  // Paginated visible projects
  const visibleProjects = useMemo(() => {
    return filteredProjects.slice(0, expandedProjectsCount);
  }, [filteredProjects, expandedProjectsCount]);

  return (
    <div id="projects-archive-view" className="space-y-12 py-8">
      {/* Search Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">项目实践作品集 (Projects Archive)</h2>
        <p className="text-sm text-gray-500">
          基于赵元章真实主导实施的 AI 转型经验脱敏沉淀。支持按能力维度、垂直行业及落地成效多维筛选，可实地进入模拟控制台。
        </p>
      </div>

      {/* FILTER CONTROLS BAR */}
      <section id="projects-filter-bar" className="bg-slate-50 border border-gray-200/60 rounded-2xl p-5 space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 border-b border-gray-100 pb-2 uppercase tracking-wider">
          <Filter size={14} className="text-indigo-600" />
          <span>多维精准筛选体系</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Capacity Type Filter */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">按核心能力分类</label>
            <div className="flex flex-wrap gap-1">
              {[
                { label: '全部', val: 'all' },
                { label: '战略咨询', val: 'Strategy' },
                { label: '产品定义', val: 'Product' },
                { label: '核心研发', val: 'R&D' },
                { label: '智慧运营', val: 'Operation' }
              ].map(opt => (
                <button
                  key={opt.val}
                  onClick={() => setSelectedCategoryFilter && setSelectedCategoryFilter(opt.val)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                    selectedCategoryFilter === opt.val
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Industry Filter */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">按垂直垂直行业</label>
            <div className="flex flex-wrap gap-1">
              {[
                { label: '全部', val: 'all' },
                { label: '金融领域', val: 'Finance' },
                { label: '零售电商', val: 'E-commerce' },
                { label: '供应链物流', val: 'Supply Chain' },
                { label: '通用企业', val: 'Enterprise' }
              ].map(opt => (
                <button
                  key={opt.val}
                  onClick={() => setSelectedIndustry(opt.val)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                    selectedIndustry === opt.val
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">按落地应用状态</label>
            <div className="flex flex-wrap gap-1">
              {[
                { label: '全部', val: 'all' },
                { label: '已上线实盘', val: 'Live' },
                { label: '正在试运行', val: 'In Dev' },
                { label: '战略构想中', val: 'Concept' }
              ].map(opt => (
                <button
                  key={opt.val}
                  onClick={() => setSelectedStatus(opt.val)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                    selectedStatus === opt.val
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Experienceable Toggle */}
          <div className="space-y-1.5 flex flex-col justify-end">
            <label className="flex items-center gap-2 cursor-pointer p-2 bg-white border border-gray-200 rounded-lg text-[11px] font-semibold text-slate-700 hover:bg-slate-50 transition">
              <input
                type="checkbox"
                checked={onlyExperienceable}
                onChange={(e) => setOnlyExperienceable(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              <span>只看包含【实操体验模拟】案例</span>
            </label>
          </div>
        </div>

        {/* Real-time Status Badge */}
        <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
          <span>共找到 {filteredProjects.length} 个符合要求的实战成果案例</span>
          <span>筛选机制: 客户端自适应即时响应机制已启用</span>
        </div>
      </section>

      {/* PROJECTS GRID */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-2xl border border-gray-100">
          <Layers className="mx-auto text-gray-300 mb-3" size={40} />
          <h4 className="text-md font-bold text-gray-900">暂无符合当前筛选条件的项目</h4>
          <p className="text-xs text-gray-500 mt-1">您可以试着切换或清除某些筛选条件，或者点击下方按钮向我索取脱敏报告。</p>
        </div>
      ) : (
        <div id="projects-grid-container" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((p) => (
            <article
              key={p.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between group"
            >
              {/* Media Block with hover effects */}
              <div className="relative h-48 bg-slate-900 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                {/* Left Category Indicator */}
                <span className="absolute top-3 left-3 px-2 py-1 rounded bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-indigo-300 uppercase tracking-widest font-mono border border-indigo-500/20">
                  {p.category === 'Strategy' ? '战略' : p.category === 'Product' ? '产品' : p.category === 'R&D' ? '研发' : '运营'}
                </span>

                {/* Right Status Indicator */}
                <span className={`absolute top-3 right-3 px-2 py-1 rounded text-[10px] font-bold shadow-sm uppercase tracking-wider ${
                  p.status === 'Live'
                    ? 'bg-emerald-500 text-white'
                    : p.status === 'In Dev'
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-600 text-white'
                }`}>
                  {p.status === 'Live' ? '线上实盘' : p.status === 'In Dev' ? '试运行' : '战略构思'}
                </span>

                {/* Key Stat Overlay (Very professional) */}
                {p.stats && p.stats.length > 0 && (
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/75 border border-emerald-500/20 px-2 py-0.5 rounded backdrop-blur-md">
                      {p.stats[0].label}: <b>{p.stats[0].value}</b>
                    </span>
                    {p.isExperienceable && (
                      <span className="text-[10px] font-bold text-white bg-indigo-600 border border-indigo-400/30 px-2 py-0.5 rounded flex items-center gap-1">
                        <Eye size={10} />
                        可体验
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Contents Block */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                    {p.industry === 'Finance' ? '金融科技' : p.industry === 'E-commerce' ? '跨境电商' : p.industry === 'Supply Chain' ? '智能物流/供应链' : '企业解决方案'}
                  </div>
                  <h3 className="text-md font-bold text-slate-900 group-hover:text-indigo-600 transition tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                    {p.summary}
                  </p>
                </div>

                {/* Tag list */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {p.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-50 border border-gray-100 text-[10px] font-medium text-slate-600">
                      #{tag}
                    </span>
                  ))}
                  {p.tags.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-50 text-[10px] text-gray-400">
                      +{p.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Action Trigger */}
                <div className="border-t border-gray-100 pt-4 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectProject(p)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition"
                  >
                    <Eye size={13} />
                    <span>查看深度研判案例</span>
                  </button>
                  {p.isExperienceable ? (
                    <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl" title="该案例内置可触控大盘沙箱">
                      <Sparkles size={14} className="animate-pulse" />
                    </span>
                  ) : (
                    <span className="p-2 bg-gray-50 text-gray-400 rounded-xl" title="脱敏状态，需线下授信查阅">
                      <Lock size={14} />
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* LOAD MORE & BOTTOM CTA BAR */}
      <div id="projects-footer-cta-zone" className="flex flex-col items-center justify-center space-y-8 pt-4">
        {filteredProjects.length > expandedProjectsCount && (
          <button
            onClick={handleLoadMore}
            className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-300 hover:border-indigo-500 hover:text-indigo-600 text-gray-700 font-bold text-xs rounded-full shadow-sm hover:shadow transition"
          >
            <PlusCircle size={14} />
            <span>加载更多经典案例 (Load More)</span>
          </button>
        )}

        {/* General portfolio request card */}
        <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 md:p-8 border border-slate-800 text-center max-w-2xl w-full space-y-4 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,var(--color-indigo-900),transparent_50%)] opacity-20" />
          <div className="relative z-10 space-y-3">
            <h3 className="text-xl font-extrabold tracking-tight">需要线下深入沟通或索取【高权限脱敏案例合集】？</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              出于企业合规和上市公司数据红线，部分核心系统拓扑图、完整的微调微服务架构和完整反洗钱研判证据网无法线上直接对外展示。
            </p>
            <div className="pt-2">
              <button
                onClick={() => setShowContactModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow transition"
              >
                <FileSpreadsheet size={14} />
                <span>立即在线申请脱敏 PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Popup */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-xl w-full">
            <ContactForm 
              onAddLead={onAddLead} 
              defaultTopic="产品体验咨询" 
              onClose={() => setShowContactModal(false)} 
            />
          </div>
        </div>
      )}
    </div>
  );
}
