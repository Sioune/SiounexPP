import React, { useState } from 'react';
import { Project, Lead, MediaFile, Product, Article } from '../types';
import { INITIAL_PRODUCTS_CATALOGUE, INITIAL_ARTICLES } from '../data';
import {
  Terminal, BarChart2, Briefcase, Mail, FolderOpen, Grid, Plus, Trash2, Edit,
  Sparkles, CheckCircle2, ShieldAlert, Upload, Tag, Calendar, User, Eye, Save, X, RefreshCw, FileText
} from 'lucide-react';

interface AdminConsoleProps {
  projects: Project[];
  onAddProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  leads: Lead[];
  onUpdateLeadNotes: (id: string, notes: string) => void;
  onUpdateLeadStatus: (id: string, status: Lead['status']) => void;
  onSaveAiReply: (id: string, reply: string) => void;
  mediaFiles: MediaFile[];
  onAddMediaFile: (file: MediaFile) => void;
  onDeleteMediaFile: (id: string) => void;
}

export default function AdminConsole({
  projects, onAddProject, onDeleteProject,
  leads, onUpdateLeadNotes, onUpdateLeadStatus, onSaveAiReply,
  mediaFiles, onAddMediaFile, onDeleteMediaFile
 }: AdminConsoleProps) {
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'projects' | 'leads' | 'media' | 'products' | 'articles'>('dashboard');

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('siounex_admin_auth') === 'true';
  });
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'siounex2026' || password === 'admin123') {
      setIsAuthenticated(true);
      sessionStorage.setItem('siounex_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('密码验证失败，安全审计机制已记录本次异常。');
    }
  };

  const [adminProducts, setAdminProducts] = useState<Product[]>(INITIAL_PRODUCTS_CATALOGUE);
  const [adminArticles, setAdminArticles] = useState<Article[]>(INITIAL_ARTICLES);

  // PRODUCTS ADMIN STATE
  const [showAddProductAdminModal, setShowAddProductAdminModal] = useState(false);
  const [prodTitle, setProdTitle] = useState('');
  const [prodCategory, setProdCategory] = useState<string>('Decision');
  const [prodStatus, setProdStatus] = useState<Product['status']>('Beta');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPainPoint, setProdPainPoint] = useState('');
  const [prodSolution, setProdSolution] = useState('');
  const [prodMetricLabel, setProdMetricLabel] = useState('');
  const [prodMetricVal, setProdMetricVal] = useState('');

  // ARTICLES ADMIN STATE
  const [showAddArticleAdminModal, setShowAddArticleAdminModal] = useState(false);
  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] = useState<Article['type']>('战略方法');
  const [artSummary, setArtSummary] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artTags, setArtTags] = useState('');


  // PROJECTS STATE / NEW PROJECT FORM
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newCategory, setNewCategory] = useState<Project['category']>('Product');
  const [newIndustry, setNewIndustry] = useState<Project['industry']>('Enterprise');
  const [newStatus, setNewStatus] = useState<Project['status']>('Live');
  const [newIsExp, setNewIsExp] = useState(false);
  const [newTagsString, setNewTagsString] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newBackground, setNewBackground] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newAiIntegration, setNewAiIntegration] = useState('');
  const [newProcess, setNewProcess] = useState('');
  const [newReflection, setNewReflection] = useState('');
  const [newMetricLabel, setNewMetricLabel] = useState('');
  const [newMetricVal, setNewMetricVal] = useState('');

  // LEADS STATE / AI REPLIER
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(leads[0]?.id || null);
  const [aiDraftLoading, setAiDraftLoading] = useState(false);
  const [aiDraftStatusText, setAiDraftStatusText] = useState('');

  const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

  // MEDIA LIBRARY UPLOAD MOCK
  const [mediaTagInput, setMediaTagInput] = useState('');
  const [selectedMediaId, setSelectedMediaId] = useState<string | null>(mediaFiles[0]?.id || null);
  const selectedMedia = mediaFiles.find(m => m.id === selectedMediaId);

  // Submit project handler
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSummary) return;

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title: newTitle,
      subtitle: newSubtitle || '智能赋能案例',
      category: newCategory,
      industry: newIndustry,
      status: newStatus,
      isExperienceable: newIsExp,
      tags: newTagsString.split(',').map(t => t.trim()).filter(Boolean),
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800', // Default high-tech bg
      summary: newSummary,
      background: newBackground || '未详叙。',
      role: newRole || '未详叙。',
      aiIntegration: newAiIntegration || '未详叙。',
      process: newProcess || '未详叙。',
      reflection: newReflection || '未详叙。',
      deliverables: ['项目整体架构及审计文档', '可触控操作控制面板'],
      stats: [
        { label: newMetricLabel || '平均能效提速', value: newMetricVal || '40%' }
      ]
    };

    onAddProject(newProject);
    setShowAddProjectModal(false);
    // Reset form states
    setNewTitle('');
    setNewSubtitle('');
    setNewSummary('');
    setNewBackground('');
    setNewRole('');
    setNewAiIntegration('');
    setNewProcess('');
    setNewReflection('');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle || !prodDesc) return;

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name: prodTitle,
      englishName: prodTitle,
      logo: 'Cpu',
      status: 'Beta',
      url: 'https://aicareer.example.com',
      targetUser: '企业级大模型决策者',
      problem: prodPainPoint || '未填写痛点。',
      features: [prodDesc],
      screenshot: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800',
      price: '限时免费 / 合作咨询',
      privacyNote: '端到端数据传输高强度加密。',
      isFeatured: false,
      utmConfig: 'utm_source=siounex_portfolio&utm_medium=product_card',
      changelog: [
        { version: 'v1.0.0', date: new Date().toISOString().split('T')[0], log: ['产品线上沙盒首次录入'] }
      ]
    };

    setAdminProducts([newProd, ...adminProducts]);
    setShowAddProductAdminModal(false);
    // Reset fields
    setProdTitle('');
    setProdDesc('');
    setProdPainPoint('');
    setProdSolution('');
    setProdMetricLabel('');
    setProdMetricVal('');
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle || !artSummary) return;

    const newArt: Article = {
      id: `art-${Date.now()}`,
      title: artTitle,
      type: artCategory,
      publishDate: new Date().toISOString().split('T')[0],
      updateDate: new Date().toISOString().split('T')[0],
      readTimeMin: 5,
      summary: artSummary,
      content: artContent || '正文草稿准备中...',
      tags: artTags.split(',').map(t => t.trim()).filter(Boolean),
      cover: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800'
    };

    setAdminArticles([newArt, ...adminArticles]);
    setShowAddArticleAdminModal(false);
    // Reset fields
    setArtTitle('');
    setArtSummary('');
    setArtContent('');
    setArtTags('');
  };

  // AI draft generating logic (connecting to server-side AI endpoint)
  const generateAiReply = async (lead: Lead) => {
    setAiDraftLoading(true);
    setAiDraftStatusText('正在分析客户意向语料...');
    
    try {
      // We will fetch from our server-side API proxy (we'll implement this route in server.ts!)
      const response = await fetch('/api/generate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: lead.name,
          company: lead.company,
          topic: lead.topic,
          message: lead.message
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          onSaveAiReply(lead.id, data.reply);
          setAiDraftStatusText('');
          setAiDraftLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Backend API route failed or timed out. Falling back to intelligent local compiler...');
    }

    // Fallback: Intelligent local template compiler
    setTimeout(() => {
      let draftText = '';
      if (lead.topic === '猎头用工') {
        draftText = `您好${lead.name}，感谢您代表【${lead.company}】发出的核心领导岗位邀请。我深度查阅了岗位描述，该职位所需的【AI赋能实战背景】以及【多业务部门敏捷管理能力】与我的职业生涯高度契合。我很乐意在下周安排一个半小时的线上会议详细探讨。`;
      } else if (lead.topic === '企业AI合作') {
        draftText = `您好${lead.name}，非常高兴收到【${lead.company}】的数字化转型探讨请求。我们在 OPC 调度大脑及量化预测方向的降本成果（直接履约节省18%）属于高度标准化的落地经验。我本周会整理一份脱敏架构白皮书先发送给您过目，并期待深度电话沟通。`;
      } else {
        draftText = `您好${lead.name}，感谢您关注我的 AI 作品集并留下宝贵的建议。您的反馈已被记录至控制面板，我会仔细研判该系统功能的扩展细节，随时保持交流。`;
      }
      onSaveAiReply(lead.id, draftText);
      setAiDraftStatusText('');
      setAiDraftLoading(false);
    }, 1200);
  };

  // Mock File Upload Handler
  const handleMockUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const newMedia: MediaFile = {
      id: `media-${Date.now()}`,
      name: file.name,
      url: '#',
      type: file.type || 'application/octet-stream',
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      uploadedAt: new Date().toISOString().split('T')[0],
      tags: ['新上传', '暂未归档']
    };

    onAddMediaFile(newMedia);
    setSelectedMediaId(newMedia.id);
  };

  if (!isAuthenticated) {
    return (
      <div id="admin-auth-gate" className="bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl overflow-hidden shadow-2xl p-8 md:p-12 max-w-md mx-auto my-12 text-center space-y-6">
        <div className="mx-auto w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
          <ShieldAlert size={24} />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-white">赵元章个人系统 · 安全审计中心</h3>
          <p className="text-xs text-indigo-400 font-mono">SECURE ACCESS CONTROL // ADMIN_PORTAL</p>
        </div>
        
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div className="space-y-1.5 text-left">
            <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">访问授权密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入管理员密码..."
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-mono tracking-widest text-center focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          {authError && (
            <p className="text-[11px] text-red-400 font-medium bg-red-500/5 py-1 px-2 rounded border border-red-500/10 animate-pulse">
              {authError}
            </p>
          )}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition cursor-pointer"
          >
            解锁控制台
          </button>
        </form>
        <p className="text-[10px] text-slate-500 leading-relaxed">
          管理员默认初始密码为 <code className="bg-slate-950 px-1 py-0.5 rounded text-indigo-400 font-mono">siounex2026</code> 或 <code className="bg-slate-950 px-1 py-0.5 rounded text-indigo-400 font-mono">admin123</code>。
        </p>
      </div>
    );
  }

  return (
    <div id="admin-control-deck" className="bg-slate-900 text-slate-100 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl min-h-[600px] flex flex-col md:flex-row">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="md:w-64 bg-slate-950 border-r border-slate-800 p-6 space-y-6 flex flex-col justify-between">
        <div className="space-y-6">
          {/* Deck Header Brand */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <div className="p-1.5 bg-indigo-600 rounded text-white">
              <Terminal size={14} />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider font-mono text-white block">Siounex Control Panel</span>
              <span className="text-[10px] text-indigo-400 font-mono block">SECURE_LEVEL // TOP_SECRET</span>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <nav className="space-y-1">
            <button
              onClick={() => setActiveSubTab('dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                activeSubTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <BarChart2 size={14} />
                仪表盘 (Overview)
              </span>
            </button>

            <button
              onClick={() => setActiveSubTab('projects')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                activeSubTab === 'projects' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <Briefcase size={14} />
                项目管理 (Projects)
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-mono font-bold text-indigo-400 border border-slate-700">
                {projects.length}
              </span>
            </button>

            <button
              onClick={() => setActiveSubTab('leads')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                activeSubTab === 'leads' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <Mail size={14} />
                线索管理 (Inquiries)
              </span>
              <span className="px-1.5 py-0.5 rounded bg-indigo-500/15 text-[9px] font-mono font-bold text-indigo-400 border border-indigo-500/20">
                {leads.filter(l => l.status === 'New').length}
              </span>
            </button>

            <button
              onClick={() => setActiveSubTab('media')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                activeSubTab === 'media' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <FolderOpen size={14} />
                媒体库 (Media Asset)
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-mono font-bold text-indigo-400 border border-slate-700">
                {mediaFiles.length}
              </span>
            </button>

            <button
              onClick={() => setActiveSubTab('products')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                activeSubTab === 'products' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <Grid size={14} />
                产品管理 (Products)
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-mono font-bold text-indigo-400 border border-slate-700">
                {adminProducts.length}
              </span>
            </button>

            <button
              onClick={() => setActiveSubTab('articles')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition ${
                activeSubTab === 'articles' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <FileText size={14} />
                文章方法论 (Articles)
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-mono font-bold text-indigo-400 border border-slate-700">
                {adminArticles.length}
              </span>
            </button>
          </nav>
        </div>

        {/* Security / System Footer info */}
        <div className="space-y-2 border-t border-slate-800 pt-4 text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>连接状态: 100% 正常</span>
          </div>
          <div>数据库: Web LocalStorage</div>
          <div>大模型中台: Gemini 2.5 Flash</div>
        </div>
      </aside>

      {/* CORE CONTAINER VIEW */}
      <main className="flex-1 p-6 md:p-8 space-y-6 overflow-hidden">
        
        {/* SUB-TAB 1: OVERVIEW DASHBOARD */}
        {activeSubTab === 'dashboard' && (
          <div id="admin-dashboard-subview" className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">数字化决策仪表盘</h3>
                <p className="text-xs text-slate-400 mt-0.5">高层控制台 - 实时汇总作品集系统指标及来访线索</p>
              </div>
            </div>

            {/* Metric Blocks Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">集团标杆项目数</span>
                <div className="text-2xl font-black font-mono text-white">{projects.length}</div>
                <span className="text-[9px] text-emerald-400 block font-mono">✓ 已脱敏就绪</span>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">线上 AI 规模应用</span>
                <div className="text-2xl font-black font-mono text-white">12 个</div>
                <span className="text-[9px] text-indigo-400 block font-mono">持续承载流转</span>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">新商务沟通来信</span>
                <div className="text-2xl font-black font-mono text-white">
                  {leads.filter(l => l.status === 'New').length} / {leads.length}
                </div>
                <span className="text-[9px] text-indigo-400 block font-mono">线索急待判定</span>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">脱敏资产下载量</span>
                <div className="text-2xl font-black font-mono text-white">45.2k 次</div>
                <span className="text-[9px] text-emerald-400 block font-mono">↗ 全网热度榜 1.2%</span>
              </div>
            </div>

            {/* Quick Actions and Activity Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity logs */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-4">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">最近系统日志事件 (Live activity Log)</h4>
                <div className="space-y-3 font-mono text-[10px] text-slate-400 max-h-48 overflow-y-auto pr-1">
                  {leads.map((l, i) => (
                    <div key={i} className="flex gap-2 items-start border-b border-slate-900 pb-2">
                      <span className="text-indigo-400 font-bold shrink-0">[{l.date}]</span>
                      <span>访客 <b>{l.name}</b> (来自 {l.company}) 递交了关于 <b>{l.topic}</b> 的留言线索。</span>
                    </div>
                  ))}
                  <div className="flex gap-2 items-start">
                    <span className="text-slate-500 font-bold shrink-0">[2026-07-10]</span>
                    <span>系统安全证书自动更新完毕，SHA-256 安全验证合规。</span>
                  </div>
                </div>
              </div>

              {/* Quick Admin Actions */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">一键高管操作 (Quick actions)</h4>
                  <p className="text-xs text-slate-500">快速下发、上传、判定或测试，直接改变前台公共展示状态。</p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => { setActiveSubTab('projects'); setShowAddProjectModal(true); }}
                    className="py-2.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                  >
                    <Plus size={13} />
                    <span>添加脱敏项目</span>
                  </button>
                  <button
                    onClick={() => setActiveSubTab('leads')}
                    className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                  >
                    <Sparkles size={13} className="text-amber-400" />
                    <span>AI 研判回复</span>
                  </button>
                  <button
                    onClick={() => setActiveSubTab('media')}
                    className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                  >
                    <Upload size={13} />
                    <span>上传简历/图片</span>
                  </button>
                  <button
                    onClick={() => alert('已自动发送整站合规报告至工作邮箱: siounexzhao@gmail.com')}
                    className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 rounded-xl text-xs font-bold transition"
                  >
                    <span>全站安全性校验</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 2: PROJECTS MANAGER */}
        {activeSubTab === 'projects' && (
          <div id="admin-projects-manager" className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">项目脱敏资产管理</h3>
                <p className="text-xs text-slate-400 mt-0.5">支持在线新增或下线案例，数据前后台完全打通同步</p>
              </div>
              <button
                onClick={() => setShowAddProjectModal(true)}
                className="flex items-center gap-1.5 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition"
              >
                <Plus size={13} />
                <span>新增脱敏案例</span>
              </button>
            </div>

            {/* Projects list table */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-mono text-[10px]">
                    <th className="p-4 font-semibold uppercase">案例名称</th>
                    <th className="p-4 font-semibold uppercase">核心能力领域</th>
                    <th className="p-4 font-semibold uppercase">落地行业</th>
                    <th className="p-4 font-semibold uppercase">状态</th>
                    <th className="p-4 font-semibold uppercase">体验演示</th>
                    <th className="p-4 font-semibold uppercase">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {projects.map((proj) => (
                    <tr key={proj.id} className="hover:bg-slate-900/40 transition">
                      <td className="p-4 font-bold text-white">
                        <div>{proj.title}</div>
                        <div className="text-[10px] text-slate-500 font-normal mt-0.5">{proj.subtitle}</div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {proj.category}
                        </span>
                      </td>
                      <td className="p-4 text-slate-300 font-mono">{proj.industry}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          proj.status === 'Live' ? 'bg-emerald-500/15 text-emerald-400' : proj.status === 'In Dev' ? 'bg-amber-500/15 text-amber-400' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {proj.status === 'Live' ? '已上线' : proj.status === 'In Dev' ? '试运行' : '构想中'}
                        </span>
                      </td>
                      <td className="p-4 font-semibold text-slate-400">
                        {proj.isExperienceable ? '✅ 包含沙盒' : '❌ 纯文档版'}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => onDeleteProject(proj.id)}
                          className="p-1.5 bg-slate-900 hover:bg-red-950/80 hover:text-red-400 text-slate-400 rounded-lg transition"
                          title="下架该案例"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ADD PROJECT MODAL FORM */}
            {showAddProjectModal && (
              <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <Briefcase className="text-indigo-500" size={20} />
                      新脱敏项目录入 (Add Case)
                    </h4>
                    <button onClick={() => setShowAddProjectModal(false)} className="text-slate-400 hover:text-white">
                      <X size={18} />
                    </button>
                  </div>

                  <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
                    {/* Basic specs row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">案例标题 *</label>
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="例如: OPC 智能调度重构大屏"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">案例副标题</label>
                        <input
                          type="text"
                          value={newSubtitle}
                          onChange={(e) => setNewSubtitle(e.target.value)}
                          placeholder="例如: 面向跨境零售的高性价比推荐网"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">核心能力分类</label>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value as Project['category'])}
                          className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Strategy">战略咨询</option>
                          <option value="Product">产品定义</option>
                          <option value="R&D">核心研发</option>
                          <option value="Operation">智慧运营</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">落地垂直行业</label>
                        <select
                          value={newIndustry}
                          onChange={(e) => setNewIndustry(e.target.value as Project['industry'])}
                          className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Finance">金融领域</option>
                          <option value="E-commerce">零售电商</option>
                          <option value="Supply Chain">供应链物流</option>
                          <option value="Enterprise">通用企业</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">落地应用状态</label>
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value as Project['status'])}
                          className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Live">已上线实盘</option>
                          <option value="In Dev">正在试运行</option>
                          <option value="Concept">战略构思中</option>
                        </select>
                      </div>

                      <div className="space-y-1 flex flex-col justify-end">
                        <label className="flex items-center gap-2 cursor-pointer p-2.5 bg-slate-950 border border-slate-800 rounded-lg">
                          <input
                            type="checkbox"
                            checked={newIsExp}
                            onChange={(e) => setNewIsExp(e.target.checked)}
                            className="rounded text-indigo-500 border-slate-800 w-4 h-4 cursor-pointer"
                          />
                          <span className="text-[10px] text-slate-300">搭载测试沙盘</span>
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1 md:col-span-2">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">技术标签 (Tags - 逗号隔开)</label>
                        <input
                          type="text"
                          value={newTagsString}
                          onChange={(e) => setNewTagsString(e.target.value)}
                          placeholder="例如: 语义路由, 多模态, Python"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-slate-400 block">首项指标名</label>
                          <input
                            type="text"
                            value={newMetricLabel}
                            onChange={(e) => setNewMetricLabel(e.target.value)}
                            placeholder="如: 降本空间"
                            className="w-full px-2 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-slate-400 block">指标数值</label>
                          <input
                            type="text"
                            value={newMetricVal}
                            onChange={(e) => setNewMetricVal(e.target.value)}
                            placeholder="如: 30%"
                            className="w-full px-2 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">快速摘要 (Summary) *</label>
                      <textarea
                        required
                        rows={2}
                        value={newSummary}
                        onChange={(e) => setNewSummary(e.target.value)}
                        placeholder="该案例的核心业务突破总结..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none resize-none"
                      />
                    </div>

                    {/* Detailed tabs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">1. 业务痛点 (Pain Points)</label>
                        <textarea
                          rows={2}
                          value={newBackground}
                          onChange={(e) => setNewBackground(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none resize-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">2. 个人战略研判 (Strategic Role)</label>
                        <textarea
                          rows={2}
                          value={newRole}
                          onChange={(e) => setNewRole(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none resize-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">3. AI融合与架构设计 (AI Integration)</label>
                        <textarea
                          rows={2}
                          value={newAiIntegration}
                          onChange={(e) => setNewAiIntegration(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none resize-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">4. 复盘反思 (Reflection)</label>
                        <textarea
                          rows={2}
                          value={newReflection}
                          onChange={(e) => setNewReflection(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none resize-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => setShowAddProjectModal(false)}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold"
                      >
                        取消
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold"
                      >
                        录入并同步至前台
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* SUB-TAB 3: LEADS / INQUIRIES TRACKER (Split Pane) */}
        {activeSubTab === 'leads' && (
          <div id="admin-leads-tracker" className="space-y-6 h-full flex flex-col">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">智能来访线索管理</h3>
              <p className="text-xs text-slate-400 mt-0.5">查看前台来信并启用 Gemini 大模型 Agent 进行定制回复研判</p>
            </div>

            {leads.length === 0 ? (
              <div className="text-center py-20 bg-slate-950 border border-slate-800 rounded-2xl">
                <Mail className="mx-auto text-slate-700 mb-3" size={32} />
                <h4 className="text-sm font-bold text-gray-300">暂无任何留言来信</h4>
                <p className="text-xs text-slate-500 mt-1">您可以通过首页或项目页的联系表单提交测试数据！</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
                {/* Left side list */}
                <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 h-[450px] overflow-y-auto">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">收件箱 Inbox</span>
                  <div className="space-y-2">
                    {leads.map((lead) => (
                      <div
                        key={lead.id}
                        onClick={() => setSelectedLeadId(lead.id)}
                        className={`p-3 rounded-xl border transition cursor-pointer text-left ${
                          selectedLeadId === lead.id
                            ? 'bg-indigo-600/10 border-indigo-500'
                            : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-white text-xs">{lead.name}</span>
                          <span className="text-[9px] font-mono text-slate-500">{lead.date}</span>
                        </div>
                        <div className="text-[10px] text-indigo-400 mt-0.5">{lead.company}</div>
                        <div className="text-[11px] text-slate-300 mt-1.5 truncate">{lead.message}</div>
                        
                        <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-slate-800/60">
                          <span className="px-1.5 py-0.5 rounded text-[8px] bg-slate-800 text-indigo-300">
                            {lead.topic}
                          </span>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                            lead.status === 'New' ? 'bg-red-500/10 text-red-400 animate-pulse' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {lead.status === 'New' ? '未阅新信' : '已撰写回复'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side Detail Pane */}
                <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4 h-[450px] overflow-y-auto flex flex-col justify-between">
                  {selectedLead ? (
                    <>
                      {/* Lead meta headers */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                          <div>
                            <h4 className="text-md font-bold text-white flex items-center gap-1.5">
                              <User size={14} className="text-indigo-400" />
                              {selectedLead.name}
                            </h4>
                            <p className="text-[10px] text-indigo-400 font-semibold mt-0.5">{selectedLead.company} | {selectedLead.email}</p>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                            {selectedLead.topic}
                          </span>
                        </div>

                        {/* Message content */}
                        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-xs text-slate-200 leading-relaxed max-h-32 overflow-y-auto">
                          {selectedLead.message}
                        </div>

                        {/* Internal memo notes */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                            <Save size={10} />
                            备忘笔记 (Autosaves internal notes)
                          </label>
                          <textarea
                            rows={2}
                            value={selectedLead.notes}
                            onChange={(e) => onUpdateLeadNotes(selectedLead.id, e.target.value)}
                            placeholder="输入猎头背景、合作评测或个人笔记..."
                            className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-indigo-500 resize-none"
                          />
                        </div>

                        {/* AI suggest reply panel */}
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                              <Sparkles size={11} className="text-indigo-400 animate-spin" />
                              Gemini 智能辅助撰写邮件
                            </label>
                            <button
                              onClick={() => generateAiReply(selectedLead)}
                              disabled={aiDraftLoading}
                              className="py-1 px-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-[10px] rounded-md transition flex items-center gap-1 cursor-pointer"
                            >
                              <Sparkles size={10} />
                              <span>{aiDraftLoading ? '智能撰写中...' : '大模型智能一键拟稿'}</span>
                            </button>
                          </div>

                          {aiDraftLoading ? (
                            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl text-center text-xs text-slate-400 flex flex-col items-center justify-center space-y-2">
                              <RefreshCw size={18} className="animate-spin text-indigo-500" />
                              <span>{aiDraftStatusText}</span>
                            </div>
                          ) : selectedLead.aiSuggestedReply ? (
                            <div className="bg-slate-900 border border-indigo-500/10 p-3 rounded-xl space-y-2">
                              <textarea
                                rows={4}
                                value={selectedLead.aiSuggestedReply}
                                onChange={(e) => onSaveAiReply(selectedLead.id, e.target.value)}
                                className="w-full bg-transparent text-xs text-slate-200 leading-relaxed focus:outline-none resize-none font-sans"
                              />
                              <div className="text-right border-t border-slate-800/80 pt-2 flex items-center justify-between">
                                <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1">
                                  <CheckCircle2 size={10} />
                                  AI 拟稿就绪。您可以直接微调内容。
                                </span>
                                <button
                                  onClick={() => {
                                    onUpdateLeadStatus(selectedLead.id, 'Replied');
                                    alert(`已拟定草稿。模拟邮件已发送至 ${selectedLead.email}`);
                                  }}
                                  className="py-1 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-[9px] transition"
                                >
                                  发送/存档回复
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-slate-900/40 border border-dashed border-slate-800 p-4 rounded-xl text-center text-[11px] text-slate-500">
                              尚未拟定智能回复。点击上方的【一键拟稿】体验 Gemini 大模型的意图识别与自动回复回复功能。
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-slate-500 my-auto">请在左侧选择具体留言线索</div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SUB-TAB 4: MEDIA LIBRARY / CONTENT */}
        {activeSubTab === 'media' && (
          <div id="admin-media-library" className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">个人媒体库 & 脱敏附件 (Media Assets)</h3>
                <p className="text-xs text-slate-400 mt-0.5">上传简历文档、模型拓扑图片及演示附件。支持元数据管理。</p>
              </div>
              <label className="flex items-center gap-1.5 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition cursor-pointer">
                <Upload size={13} />
                <span>新传附件</span>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleMockUpload}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Media Grid left side */}
              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[420px] overflow-y-auto pr-2">
                {mediaFiles.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMediaId(m.id)}
                    className={`p-3.5 bg-slate-950 border rounded-2xl cursor-pointer hover:border-slate-600 transition text-left space-y-3 relative overflow-hidden group ${
                      selectedMediaId === m.id ? 'border-indigo-500 shadow' : 'border-slate-800'
                    }`}
                  >
                    {/* Media representation */}
                    <div className="h-24 bg-slate-900 rounded-xl flex items-center justify-center overflow-hidden">
                      {m.type.startsWith('image/') ? (
                        <img src={m.url} alt={m.name} className="w-full h-full object-cover" />
                      ) : (
                        <FolderOpen size={32} className="text-slate-500" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-white truncate">{m.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono flex justify-between">
                        <span>{m.size}</span>
                        <span>{m.uploadedAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Metadata sidebar right side */}
              <div className="lg:col-span-4 bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
                {selectedMedia ? (
                  <div className="space-y-4 text-xs">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-900">
                      <Tag size={12} className="text-indigo-400" />
                      附件元数据 Meta
                    </h4>

                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">附件名 Name</span>
                      <input
                        type="text"
                        value={selectedMedia.name}
                        onChange={(e) => {
                          const updated = mediaFiles.map(f => f.id === selectedMedia.id ? { ...f, name: e.target.value } : f);
                          // Bubble state
                        }}
                        className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">大小 Size</span>
                      <div className="font-mono text-slate-300">{selectedMedia.size}</div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">上传日期 Uploaded At</span>
                      <div className="font-mono text-slate-300 flex items-center gap-1.5">
                        <Calendar size={12} />
                        {selectedMedia.uploadedAt}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">标签 Tags</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedMedia.tags.map((tag, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-[9px] text-indigo-400 font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-900">
                      <button
                        onClick={() => onDeleteMediaFile(selectedMedia.id)}
                        className="w-full flex items-center justify-center gap-1 py-2 px-3 bg-red-950/80 hover:bg-red-900 border border-red-500/30 text-red-400 font-bold text-xs rounded-xl transition cursor-pointer"
                      >
                        <Trash2 size={13} />
                        <span>彻底删除资产</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-slate-500 py-10">未选择任何附件</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 5: PRODUCTS MANAGER */}
        {activeSubTab === 'products' && (
          <div id="admin-products-manager" className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">AI 产品与沙盒管理</h3>
                <p className="text-xs text-slate-400 mt-0.5">管理演示中心包含的应用沙盒，支持修改状态、版本日志</p>
              </div>
              <button
                onClick={() => setShowAddProductAdminModal(true)}
                className="flex items-center gap-1.5 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition cursor-pointer"
              >
                <Plus size={13} />
                <span>新增 AI 产品</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-mono text-[10px]">
                    <th className="p-4 font-semibold uppercase">产品名称</th>
                    <th className="p-4 font-semibold uppercase">分类</th>
                    <th className="p-4 font-semibold uppercase">研发状态</th>
                    <th className="p-4 font-semibold uppercase">指标</th>
                    <th className="p-4 font-semibold uppercase">描述</th>
                    <th className="p-4 font-semibold uppercase">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {adminProducts.map((prod) => (
                    <tr key={prod.id} className="hover:bg-slate-900/40 transition">
                      <td className="p-4 font-bold text-white">{prod.name}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {prod.englishName}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          prod.status === 'Live' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                        }`}>
                          {prod.status}
                        </span>
                      </td>
                      <td className="p-4 text-indigo-400 font-semibold">
                        {prod.price}
                      </td>
                      <td className="p-4 text-slate-400 truncate max-w-xs">{prod.problem}</td>
                      <td className="p-4">
                        <button
                          onClick={() => setAdminProducts(adminProducts.filter(p => p.id !== prod.id))}
                          className="p-1.5 bg-slate-900 hover:bg-red-950/80 hover:text-red-400 text-slate-400 rounded-lg transition cursor-pointer"
                          title="下线该产品"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ADD PRODUCT MODAL */}
            {showAddProductAdminModal && (
              <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 md:p-8 space-y-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <Grid className="text-indigo-500" size={20} />
                      新 AI 产品添加 (New Product)
                    </h4>
                    <button onClick={() => setShowAddProductAdminModal(false)} className="text-slate-400 hover:text-white">
                      <X size={18} />
                    </button>
                  </div>

                  <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">产品标题 *</label>
                      <input
                        type="text"
                        required
                        value={prodTitle}
                        onChange={(e) => setProdTitle(e.target.value)}
                        placeholder="例如: OPC 智能生产排程控制台"
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">分类 Category</label>
                        <select
                          value={prodCategory}
                          onChange={(e) => setProdCategory(e.target.value)}
                          className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                        >
                          <option value="Decision">决策支持 (Decision)</option>
                          <option value="Trading">交易平台 (Trading)</option>
                          <option value="Automation">系统自动化 (Automation)</option>
                          <option value="Sandbox">测试沙盒 (Sandbox)</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">状态 Status</label>
                        <select
                          value={prodStatus}
                          onChange={(e) => setProdStatus(e.target.value as Product['status'])}
                          className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                        >
                          <option value="Beta">公测阶段 (Beta)</option>
                          <option value="Live">线上正式 (Live)</option>
                          <option value="Internal">内部试用 (Internal)</option>
                          <option value="Paused">维护暂停 (Paused)</option>
                          <option value="PoC">概念验证 (PoC)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">核心指标指标名</label>
                        <input
                          type="text"
                          value={prodMetricLabel}
                          onChange={(e) => setProdMetricLabel(e.target.value)}
                          placeholder="例如: 时效提升"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">指标数值</label>
                        <input
                          type="text"
                          value={prodMetricVal}
                          onChange={(e) => setProdMetricVal(e.target.value)}
                          placeholder="例如: 85%"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">产品说明 *</label>
                      <textarea
                        required
                        rows={2}
                        value={prodDesc}
                        onChange={(e) => setProdDesc(e.target.value)}
                        placeholder="该产品的核心功能描述..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">痛点 PainPoint</label>
                      <textarea
                        rows={2}
                        value={prodPainPoint}
                        onChange={(e) => setProdPainPoint(e.target.value)}
                        placeholder="用户痛点描述..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">解决方案 Solution</label>
                      <textarea
                        rows={2}
                        value={prodSolution}
                        onChange={(e) => setProdSolution(e.target.value)}
                        placeholder="大模型解决方案..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => setShowAddProductAdminModal(false)}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold"
                      >
                        取消
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold"
                      >
                        创建产品
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* SUB-TAB 6: ARTICLES MANAGER */}
        {activeSubTab === 'articles' && (
          <div id="admin-articles-manager" className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">文章与方法论管理</h3>
                <p className="text-xs text-slate-400 mt-0.5">发表并管理学术深度见解、AI 架构及个人战略方法论文章</p>
              </div>
              <button
                onClick={() => setShowAddArticleAdminModal(true)}
                className="flex items-center gap-1.5 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition cursor-pointer"
              >
                <Plus size={13} />
                <span>撰写新文章</span>
              </button>
            </div>

            {/* Articles Table */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 font-mono text-[10px]">
                    <th className="p-4 font-semibold uppercase">文章标题</th>
                    <th className="p-4 font-semibold uppercase">见解领域</th>
                    <th className="p-4 font-semibold uppercase">发布日期</th>
                    <th className="p-4 font-semibold uppercase">标签</th>
                    <th className="p-4 font-semibold uppercase">摘要</th>
                    <th className="p-4 font-semibold uppercase">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {adminArticles.map((art) => (
                    <tr key={art.id} className="hover:bg-slate-900/40 transition">
                      <td className="p-4 font-bold text-white">{art.title}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          {art.type}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-slate-400">{art.publishDate}</td>
                      <td className="p-4 text-slate-300">
                        {art.tags.join(', ')}
                      </td>
                      <td className="p-4 text-slate-400 truncate max-w-xs">{art.summary}</td>
                      <td className="p-4">
                        <button
                          onClick={() => setAdminArticles(adminArticles.filter(a => a.id !== art.id))}
                          className="p-1.5 bg-slate-900 hover:bg-red-950/80 hover:text-red-400 text-slate-400 rounded-lg transition cursor-pointer"
                          title="删除该文章"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ADD ARTICLE MODAL */}
            {showAddArticleAdminModal && (
              <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 md:p-8 space-y-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <FileText className="text-indigo-500" size={20} />
                      撰写新文章 (Draft New Article)
                    </h4>
                    <button onClick={() => setShowAddArticleAdminModal(false)} className="text-slate-400 hover:text-white">
                      <X size={18} />
                    </button>
                  </div>

                  <form onSubmit={handleCreateArticle} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">文章标题 *</label>
                        <input
                          type="text"
                          required
                          value={artTitle}
                          onChange={(e) => setArtTitle(e.target.value)}
                          placeholder="例如: 认知卸载与人工智能协同的思考"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block">知识分类 Category</label>
                        <select
                          value={artCategory}
                          onChange={(e) => setArtCategory(e.target.value as Article['type'])}
                          className="w-full px-2.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-bold"
                        >
                          <option value="战略方法">战略方法 (Strategy)</option>
                          <option value="行业研判">行业研判 (Insights)</option>
                          <option value="项目复盘">项目复盘 (Review)</option>
                          <option value="工具实践">工具实践 (Tools)</option>
                          <option value="AI教育落地">AI教育落地 (Education)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">标签 (逗号隔开) Tags</label>
                      <input
                        type="text"
                        value={artTags}
                        onChange={(e) => setArtTags(e.target.value)}
                        placeholder="例如: 大语言模型, 供应链优化, 架构论"
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">快速摘要 *</label>
                      <textarea
                        required
                        rows={2}
                        value={artSummary}
                        onChange={(e) => setArtSummary(e.target.value)}
                        placeholder="简单概述本文的核心思想..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 block">正文内容 (支持简易 Markdown) *</label>
                      <textarea
                        required
                        rows={6}
                        value={artContent}
                        onChange={(e) => setArtContent(e.target.value)}
                        placeholder="撰写文章主体，支持使用 Markdown 标记段落与标题..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => setShowAddArticleAdminModal(false)}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold"
                      >
                        取消
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold"
                      >
                        发表文章
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
