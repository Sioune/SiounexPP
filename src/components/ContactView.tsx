import React, { useState } from 'react';
import { Lead } from '../types';
import { 
  Send, CheckCircle, Download, FileText, ArrowRight, BookOpen,
  Briefcase, Users, MessageSquare, Mic, Phone, Mail, Building
} from 'lucide-react';

interface ContactViewProps {
  onAddLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => void;
  onNavigateToProjects: () => void;
}

export default function ContactView({ onAddLead, onNavigateToProjects }: ContactViewProps) {
  const [activeForm, setActiveForm] = useState<'career' | 'enterprise' | 'training' | 'media'>('enterprise');
  const [submitted, setSubmitted] = useState(false);
  const [submittedType, setSubmittedType] = useState<'career' | 'enterprise' | 'training' | 'media'>('enterprise');

  // Unified Form Inputs
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [contactInfo, setContactInfo] = useState(''); // Unified contact phone/wechat
  
  // Custom form inputs per category
  // 1. Career
  const [careerType, setCareerType] = useState('全职顾问');
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [expectedTime, setExpectedTime] = useState('');
  const [message, setMessage] = useState('');

  // 2. Enterprise
  const [currentProblem, setCurrentProblem] = useState('');
  const [expectedResult, setExpectedResult] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [timeRequirement, setTimeRequirement] = useState('');

  // 3. Training
  const [trainingTarget, setTrainingTarget] = useState('');
  const [trainingTopic, setTrainingTopic] = useState('');
  const [audienceCount, setAudienceCount] = useState('');
  const [trainingFormat, setTrainingFormat] = useState('线下工作坊');
  const [city, setCity] = useState('');
  const [trainingDate, setTrainingDate] = useState('');

  // 4. Media
  const [mediaType, setMediaType] = useState('深度专访');
  const [mediaTopic, setMediaTopic] = useState('');
  const [mediaFormat, setMediaFormat] = useState('图文发表');
  const [mediaAudience, setMediaAudience] = useState('');

  const resetForm = () => {
    setName('');
    setCompany('');
    setEmail('');
    setContactInfo('');
    setMessage('');
    setCurrentProblem('');
    setExpectedResult('');
    setBudgetRange('');
    setTeamSize('');
    setTimeRequirement('');
    setTrainingTarget('');
    setTrainingTopic('');
    setAudienceCount('');
    setCity('');
    setTrainingDate('');
    setMediaTopic('');
    setMediaAudience('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let leadTopic: Lead['topic'] = '其他';
    let compiledMessage = '';

    if (activeForm === 'career') {
      leadTopic = '猎头用工';
      compiledMessage = `【职业机会邀请】
机会类型: ${careerType}
期望岗位: ${jobTitle || '未指定'}
预计地点: ${location || '未指定'}
预计对接时间: ${expectedTime || '未指定'}
联系细节: ${contactInfo}
补充详情: ${message || '无'}`;
    } else if (activeForm === 'enterprise') {
      leadTopic = '企业AI合作';
      compiledMessage = `【企业AI合作需求】
当前业务痛点/问题: ${currentProblem}
期望交付结果: ${expectedResult}
预算区间: ${budgetRange || '未指定'}
团队规模: ${teamSize || '未指定'}
时间表要求: ${timeRequirement || '未指定'}
联系细节: ${contactInfo}`;
    } else if (activeForm === 'training') {
      leadTopic = '产品体验咨询';
      compiledMessage = `【培训/赋能邀约】
培训主题: ${trainingTopic}
培训对象: ${trainingTarget}
预计人数: ${audienceCount || '未指定'}
授课形式: ${trainingFormat}
目标城市: ${city || '未指定'}
预定日期: ${trainingDate || '未指定'}
联系细节: ${contactInfo}`;
    } else if (activeForm === 'media') {
      leadTopic = '其他';
      compiledMessage = `【媒体/演讲邀约】
邀约类型: ${mediaType}
沟通主题: ${mediaTopic}
媒体形式: ${mediaFormat}
覆盖受众: ${mediaAudience || '未指定'}
联系细节: ${contactInfo}`;
    }

    onAddLead({
      name,
      company,
      email,
      topic: leadTopic,
      message: compiledMessage,
      notes: `[前台直接登记] 访客通过 ${activeForm === 'career' ? '职业机会' : activeForm === 'enterprise' ? '企业合作' : activeForm === 'training' ? '培训邀约' : '媒体演讲'} 表单自主投递。`
    });

    setSubmittedType(activeForm);
    setSubmitted(true);
    resetForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="contact-view-container" className="max-w-4xl mx-auto py-6 space-y-12">
      
      {/* Page header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-indigo-600 font-mono tracking-widest uppercase bg-indigo-50 px-2 py-1 rounded">
          SECURE CONNECTIVITY GATEWAY
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">合作通道与线索对齐</h1>
        <p className="text-sm text-slate-500">
          根据您的利益诉求与身份类别，选择对应的结构化表单进行合作登记，我的智能后台系统将自动同步并触发相应资料下载。
        </p>
      </div>

      {/* Success screens tailored per form type (PRD 7.8, 15.4) */}
      {submitted ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-6 animate-fadeIn text-left max-w-2xl mx-auto">
          <div className="flex items-center gap-4 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
            <CheckCircle className="text-emerald-500 shrink-0" size={32} />
            <div>
              <h3 className="text-md font-bold text-slate-900">线索递交成功！已归档至 Admin 系统控制面板</h3>
              <p className="text-xs text-slate-500 mt-0.5">感谢您的留言。以下是系统针对您身份定制化匹配的高价值数字资产：</p>
            </div>
          </div>

          {/* Form specific responses as per PRD 7.8 */}
          {submittedType === 'career' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <FileText size={14} className="text-indigo-500" />
                  [猎头特权] 赵元章中英文 PDF 简历已就绪
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  您已经解开了系统专为猎头用工机构提供的中文版简历，您可以直接在线查看或下载：
                </p>
                <div className="pt-2">
                  <a 
                    href="#"
                    onClick={(e) => { e.preventDefault(); alert('简历下载已同步启动（模拟）！'); }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition"
                  >
                    <Download size={12} />
                    <span>下载中文版简历 (1.4 MB)</span>
                  </a>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 font-mono text-center">
                ESTIMATED REPLY TIME: &lt; 12 HOURS // 简历已同步抄送您的邮箱
              </p>
            </div>
          )}

          {submittedType === 'enterprise' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl space-y-3 border border-slate-100">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <BookOpen size={14} className="text-blue-500" />
                  [企业特权] 为您定制推荐的供应链/金融标杆案例
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  基于您提交的转型诉求，推荐您查阅我主导的万亿级供应链决策大脑《AI Native Delivery OS》案例，探讨强化路径规划的物理闭环：
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={onNavigateToProjects}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition cursor-pointer"
                  >
                    <span>观摩大屏案例详情</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 font-mono text-center">
                LINE-UP STATUS: ASSIGNED TO SIOUNEX DIRECTLY // 确认邮件已投递
              </p>
            </div>
          )}

          {submittedType === 'training' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Users size={14} className="text-emerald-500" />
                  [培训特权] 课程教学大纲与企业赋能方案已开启
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  您提交的培训邀约已被登记。系统为您推荐《企业高管/业务团队大模型实战演练课程提纲》，支持离线预览。
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => alert('方案大纲发送中（模拟）！已自动建立线索跟进状态')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition"
                  >
                    <span>阅览培训标准大纲</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {submittedType === 'media' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Mic size={14} className="text-purple-500" />
                  [媒体特权] 赵元章标准肖像与高管简介资料包下载
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  我们为您打包了演讲专用的标准高清肖像照、50字/100字/300字个人高规格简介、以及历史演讲大纲：
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => alert('媒体资料包 (ZIP) 模拟下载中')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-lg transition"
                  >
                    <Download size={12} />
                    <span>下载高清公关素材包 (8.2 MB)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="pt-6 text-center">
            <button
              onClick={() => setSubmitted(false)}
              className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer"
            >
              提交另一条合作线索
            </button>
          </div>
        </div>
      ) : (
        /* Form selection & inputs */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
          
          {/* Left Tabs selection sidebar */}
          <div className="md:col-span-4 space-y-2 bg-slate-100 p-2.5 rounded-2xl border border-slate-200/60">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-3 block mb-1">选择合作诉求 Form Category</span>
            
            <button
              onClick={() => { setActiveForm('enterprise'); resetForm(); }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition text-xs font-bold text-left ${
                activeForm === 'enterprise' 
                  ? 'bg-white text-blue-600 shadow-sm border border-blue-500/10' 
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              <Building size={16} />
              <div>
                <span>企业合作 / AI 诊断</span>
                <span className="text-[9px] text-slate-400 font-medium block mt-0.5">大模型降本增效/共创交付</span>
              </div>
            </button>

            <button
              onClick={() => { setActiveForm('career'); resetForm(); }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition text-xs font-bold text-left ${
                activeForm === 'career' 
                  ? 'bg-white text-indigo-600 shadow-sm border border-indigo-500/10' 
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              <Briefcase size={16} />
              <div>
                <span>职业机会 / 猎头用工</span>
                <span className="text-[9px] text-slate-400 font-medium block mt-0.5">高管职位聘约/顾问合作</span>
              </div>
            </button>

            <button
              onClick={() => { setActiveForm('training'); resetForm(); }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition text-xs font-bold text-left ${
                activeForm === 'training' 
                  ? 'bg-white text-emerald-600 shadow-sm border border-emerald-500/10' 
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              <Users size={16} />
              <div>
                <span>培训邀约 / 组织能效</span>
                <span className="text-[9px] text-slate-400 font-medium block mt-0.5">业务高管培训/工作坊</span>
              </div>
            </button>

            <button
              onClick={() => { setActiveForm('media'); resetForm(); }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition text-xs font-bold text-left ${
                activeForm === 'media' 
                  ? 'bg-white text-purple-600 shadow-sm border border-purple-500/10' 
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              <Mic size={16} />
              <div>
                <span>媒体合作 / 主题演讲</span>
                <span className="text-[9px] text-slate-400 font-medium block mt-0.5">行业采访/学术会议分享</span>
              </div>
            </button>
          </div>

          {/* Right actual input forms */}
          <div className="md:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Dynamic Header */}
              <div className="border-b border-slate-100 pb-3 mb-1">
                <h3 className="text-md font-extrabold text-slate-900 flex items-center gap-1.5">
                  {activeForm === 'enterprise' && <Building size={16} className="text-blue-500" />}
                  {activeForm === 'career' && <Briefcase size={16} className="text-indigo-500" />}
                  {activeForm === 'training' && <Users size={16} className="text-emerald-500" />}
                  {activeForm === 'media' && <Mic size={16} className="text-purple-500" />}
                  <span>
                    {activeForm === 'enterprise' && '发起企业 AI 转型项目合作'}
                    {activeForm === 'career' && '登记职业机会邀请 (CAIO / 负责人)'}
                    {activeForm === 'training' && '发起企业或高校 AI 赋能培训'}
                    {activeForm === 'media' && '发起学术大会演讲或媒体采访邀请'}
                  </span>
                </h3>
              </div>

              {/* Shared required core items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    联系人姓名 Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="请输入您的姓名"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    公司/机构/基金 Company <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="请输入您的所在机构/单位名称"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    工作邮箱 Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@company.com"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    联系电话 / 微信 WeChat <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="输入微信或手机，便于直接对接"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Form 1: Enterprise custom inputs */}
              {activeForm === 'enterprise' && (
                <div className="space-y-4 pt-1 animate-fadeIn">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      目前公司业务的痛点/现状 Current Problem <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={currentProblem}
                      onChange={(e) => setCurrentProblem(e.target.value)}
                      placeholder="请详述您的部门或流程在哪些关键环节效率低、耗人多，目前对大模型应用有哪些基础期望..."
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none resize-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      期望产品交付结果 Expected Deliverables <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={expectedResult}
                      onChange={(e) => setExpectedResult(e.target.value)}
                      placeholder="e.g. 搭建一个具备人机回退机制的客服Agent / OPC调度算法回测"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">预估预算区间 (选填)</label>
                      <select 
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full px-2 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      >
                        <option value="">未指定</option>
                        <option value="10万 - 30万人民币">10万 - 30万人民币</option>
                        <option value="30万 - 100万人民币">30万 - 100万人民币</option>
                        <option value="100万人民币以上">100万人民币以上</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">团队及算力规模 (选填)</label>
                      <input
                        type="text"
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                        placeholder="e.g. 10人研发 / 无GPU"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">交付时间时效要求 (选填)</label>
                      <input
                        type="text"
                        value={timeRequirement}
                        onChange={(e) => setTimeRequirement(e.target.value)}
                        placeholder="e.g. 3个月内MVP上线"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Form 2: Career custom inputs */}
              {activeForm === 'career' && (
                <div className="space-y-4 pt-1 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        合作机会类型 Opportunity Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={careerType}
                        onChange={(e) => setCareerType(e.target.value)}
                        className="w-full px-2 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      >
                        <option value="全职高管 (CAIO / 负责人)">全职高管 (CAIO / 负责人)</option>
                        <option value="企业高级转型顾问">企业高级转型顾问</option>
                        <option value="董事会独立董事外脑">董事会独立董事外脑</option>
                        <option value="兼职联创合作">兼职联创合作</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">邀请岗位职位 (选填)</label>
                      <input
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="e.g. AI事业部总经理 / 数字化中心VP"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">岗位工作地点 (选填)</label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. 上海浦东 / 深圳 / 远程"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">预计启动/对接时间 (选填)</label>
                      <input
                        type="text"
                        value={expectedTime}
                        onChange={(e) => setExpectedTime(e.target.value)}
                        placeholder="e.g. 本周线上初步约聊 / 下月入职"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">补充职位说明 & 股权薪酬机制 (选填)</label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="请输入关于核心团队管理权限、考核KPI以及具体薪水位等基本框架陈述..."
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Form 3: Training custom inputs */}
              {activeForm === 'training' && (
                <div className="space-y-4 pt-1 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        预计授课主题 Topic <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={trainingTopic}
                        onChange={(e) => setTrainingTopic(e.target.value)}
                        placeholder="e.g. 大模型决策落地 / 传统行业提效"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        培训受众群体 Target <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={trainingTarget}
                        onChange={(e) => setTrainingTarget(e.target.value)}
                        placeholder="e.g. 集团总监级高管 / 高校算法专业研究生"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">授课形式 Format</label>
                      <select
                        value={trainingFormat}
                        onChange={(e) => setTrainingFormat(e.target.value)}
                        className="w-full px-2 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      >
                        <option value="线下集中闭门工作坊">线下集中闭门工作坊</option>
                        <option value="线上公开视频直播授课">线上公开视频直播授课</option>
                        <option value="长期专题式线上辅导">长期专题式线上辅导</option>
                        <option value="企业1对1实战陪跑">企业1对1实战陪跑</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">预计人数 Size (选填)</label>
                      <input
                        type="text"
                        value={audienceCount}
                        onChange={(e) => setAudienceCount(e.target.value)}
                        placeholder="e.g. 40人左右"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">目标举办城市 (选填)</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. 北京 / 上海"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">预定授课日期 (选填)</label>
                      <input
                        type="text"
                        value={trainingDate}
                        onChange={(e) => setTrainingDate(e.target.value)}
                        placeholder="e.g. 下月中旬周末"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Form 4: Media custom inputs */}
              {activeForm === 'media' && (
                <div className="space-y-4 pt-1 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        媒体与演讲邀约类型 Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={mediaType}
                        onChange={(e) => setMediaType(e.target.value)}
                        className="w-full px-2 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      >
                        <option value="行业垂直深度专访">行业垂直深度专访</option>
                        <option value="大型论坛主旨演讲 (Keynote)">大型论坛主旨演讲 (Keynote)</option>
                        <option value="圆桌对话 / 学术分享会">圆桌对话 / 学术分享会</option>
                        <option value="其他内容共创合作">其他内容共创合作</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        分享/分享沟通主题 Topic <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={mediaTopic}
                        onChange={(e) => setMediaTopic(e.target.value)}
                        placeholder="e.g. OPC决策大脑在物理实体网路下的避坑指南"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">媒体发表及渠道形式</label>
                      <select
                        value={mediaFormat}
                        onChange={(e) => setMediaFormat(e.target.value)}
                        className="w-full px-2 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      >
                        <option value="微信公众号图文发表">微信公众号图文发表</option>
                        <option value="播客录制 (Podcast)">播客录制 (Podcast)</option>
                        <option value="纸质行业白皮书印发">纸质行业白皮书印发</option>
                        <option value="视频访谈 / 纪录片拍摄">视频访谈 / 纪录片拍摄</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">覆盖受众与预计曝光量 (选填)</label>
                      <input
                        type="text"
                        value={mediaAudience}
                        onChange={(e) => setMediaAudience(e.target.value)}
                        placeholder="e.g. 物流行业垂直读者 1万+ / VC投后高管"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Data Compliance & Privacy Shield Guarantee as per PRD 10.3 */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-start gap-2.5">
                <input
                  type="checkbox"
                  required
                  id="privacy-chk"
                  defaultChecked
                  className="mt-0.5"
                />
                <label htmlFor="privacy-chk" className="text-[10.5px] text-slate-500 leading-relaxed cursor-pointer select-none">
                  我已阅读并知悉 <b>Siounex 隐私合规条例</b>。系统对留言和联系方式严格进行不可逆非对称安全加密，仅管理员后台受权查看，绝不向任何第三方售卖或公开明文数据。<span className="text-red-500">*</span>
                </label>
              </div>

              {/* Action Submit button */}
              <div className="pt-2 text-right">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-lg hover:shadow-xl transition cursor-pointer"
                >
                  <Send size={11} />
                  <span>提交并触发特权下载</span>
                </button>
              </div>

            </form>
          </div>

        </div>
      )}

    </div>
  );
}
