import React, { useState, useEffect } from 'react';
import { Project, Lead } from '../types';
import { ArrowLeft, Play, RefreshCw, Send, AlertTriangle, ShieldCheck, TrendingUp, BarChart2, Radio, CheckSquare, Zap, Terminal } from 'lucide-react';
import ContactForm from './ContactForm';

interface ProjectDetailViewProps {
  project: Project;
  onBack: () => void;
  onAddLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => void;
}

export default function ProjectDetailView({ project, onBack, onAddLead }: ProjectDetailViewProps) {
  const [showContactModal, setShowContactModal] = useState(false);

  // LOGISTICS PLATFORM SANDBOX STATE (OPC Platform)
  const [logisticsLogs, setLogisticsLogs] = useState<string[]>([
    '[System] OPC 智能控制大脑初始化完毕。',
    '[Algorithm] 时空流式引擎正常运行，当前空驶率：18.5%'
  ]);
  const [activeVehicles, setActiveVehicles] = useState([
    { id: '沪A-3298', status: '正常配送', load: '82%', destination: '张江枢纽', route: '线路 #3' },
    { id: '粤B-9021', status: '正常配送', load: '90%', destination: '福田仓库', route: '线路 #1' },
    { id: '京Q-8812', status: '受恶劣天气预警影响', load: '65%', destination: '通州分拣中心', route: '线路 #9' }
  ]);
  const [anomalies, setAnomalies] = useState<string[]>([
    '京Q-8812：因气象预报大雾，原规划【高速主干路】可能存在超时风险（概率 78%）。'
  ]);
  const [isSolvingLogistics, setIsSolvingLogistics] = useState(false);

  // NEURAL TRADE SANDBOX STATE
  const [stockPrice, setStockPrice] = useState(100);
  const [priceHistory, setPriceHistory] = useState<number[]>([98, 99, 98.5, 100, 101, 100.5, 100]);
  const [tradingSignal, setTradingSignal] = useState<'BUY' | 'SELL' | 'HOLD'>('HOLD');
  const [newsFeed, setNewsFeed] = useState([
    { title: '科技板块财报超预期，海外买单强劲', sentiment: 0.85, impact: '正向' },
    { title: '央行公布最新逆回购操作，市场资金流动性充足', sentiment: 0.60, impact: '正向' }
  ]);
  const [tradeLogs, setTradeLogs] = useState<string[]>([
    '[Neural Trade] 实时行情抓取中...',
    '[Fin-BERT] 当前多模态财经舆情指数：0.72 (看多倾向)'
  ]);

  // AUTOMATED QA AGENT STATE
  const [qaLogs, setQaLogs] = useState<string[]>([
    '[CI Runner] CI 构建成功，触发 UI 智能遍历...',
    '[QA Agent] 正在对登录、下单、结账场景进行 DOM 结构解析。'
  ]);
  const [qaStatus, setQaStatus] = useState<'IDLE' | 'RUNNING' | 'BROKEN' | 'HEALING' | 'SUCCESS'>('IDLE');

  // Trigger Logistics Agent Dispatching
  const runLogisticsDispatch = () => {
    if (isSolvingLogistics) return;
    setIsSolvingLogistics(true);
    setLogisticsLogs(prev => [
      ...prev,
      '[Agent] 智能规划中心启动异常决策。',
      '[Agent] 分析气象云图及拥堵时间段，锁定备用绕行方案。',
      '[Agent] 向司机 京Q-8812 推送高德时空重分配规划。'
    ]);

    setTimeout(() => {
      setActiveVehicles(prev =>
        prev.map(v =>
          v.id === '京Q-8812'
            ? { ...v, status: '备选绕行中', route: '线路 #9-B (AI规划)' }
            : v
        )
      );
      setAnomalies([]);
      setLogisticsLogs(prev => [
        ...prev,
        '[Algorithm] 路径重新收敛！预计缩短延迟 35 分钟。空驶率降至 13.8%。',
        '[System] 警报清除！所有物流车辆处于最优时序节点。'
      ]);
      setIsSolvingLogistics(false);
    }, 2000);
  };

  // Trigger News Injection for Finance simulation
  const injectNews = (type: 'POSITIVE' | 'NEGATIVE') => {
    let newNews = { title: '', sentiment: 0, impact: '' };
    if (type === 'POSITIVE') {
      newNews = { title: 'AI 芯片龙头公布惊人财报，硬件需求再度爆发', sentiment: 0.95, impact: '强烈看多' };
      setTradingSignal('BUY');
    } else {
      newNews = { title: '全球大宗商品供应链突发中断预警，通胀预期抬头', sentiment: -0.88, impact: '强烈看空' };
      setTradingSignal('SELL');
    }

    setNewsFeed(prev => [newNews, ...prev.slice(0, 3)]);
    setTradeLogs(prev => [
      `[News Parser] 捕获重磅新闻: ${newNews.title}`,
      `[Fin-BERT] 情感分数评定: ${newNews.sentiment} (${newNews.impact})`,
      `[Consensus Network] 指标达成共识！变更交易状态为【${type === 'POSITIVE' ? '做多买入' : '做空对冲'}】`,
      ...prev
    ]);

    // Update stock price simulation
    setStockPrice(prev => {
      const delta = type === 'POSITIVE' ? 12 : -15;
      const nextPrice = Math.max(10, prev + delta);
      setPriceHistory(h => [...h.slice(1), nextPrice]);
      return nextPrice;
    });
  };

  // Trigger QA Pipeline Self-healing
  const runQAPipeline = () => {
    setQaStatus('RUNNING');
    setQaLogs([
      '[CI Runner] 检测到代码库前端组件重构。',
      '[QA Agent] 正在对登录、下单、结账场景进行 DOM 结构解析...',
      '[QA Agent] 警告: button#checkout-btn 未找到！'
    ]);

    setTimeout(() => {
      setQaStatus('BROKEN');
      setQaLogs(prev => [
        ...prev,
        '[Error] 传统回归脚本执行中断！测试用例 #3 (结账付款) 失败。'
      ]);
    }, 1500);
  };

  const healQAPipeline = () => {
    setQaStatus('HEALING');
    setQaLogs(prev => [
      ...prev,
      '[Self-Heal] 自愈 Agent 介入。',
      '[Self-Heal] 分析页面 DOM 重构前后差异树，识别到原 button#checkout-btn 已重命名为 button#checkout-v2-main。',
      '[Self-Heal] AI 定位高可信度匹配：99.4%。语义功能吻合。',
      '[Self-Heal] 正在动态重写 Python/Playwright 回归脚本...'
    ]);

    setTimeout(() => {
      setQaStatus('SUCCESS');
      setQaLogs(prev => [
        ...prev,
        '[Self-Heal] 自动化回归脚本修复重写完毕！',
        '[Verify] 重新运行测试用例 #3 ... 通过！',
        '[System] 测试流水线彻底自愈，CI 状态变绿！代码已合并！'
      ]);
    }, 2500);
  };

  return (
    <div id="project-detail-panel" className="space-y-8 py-6">
      {/* Back Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-50 border border-gray-200 cursor-pointer transition"
        >
          <ArrowLeft size={14} />
          <span>返回项目列表</span>
        </button>
        <span className="text-xs font-mono text-gray-400">研判报告代码: SI-{project.id.toUpperCase()}</span>
      </div>

      {/* Case Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span key={i} className="px-2.5 py-1 text-[11px] font-medium text-indigo-700 bg-indigo-50 border border-indigo-100/40 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
          {project.title}
        </h1>
        <p className="text-md text-gray-500 font-medium">
          {project.subtitle}
        </p>
      </div>

      {/* Key Quantitative Metrics Bento */}
      <section id="detail-metrics-bento" className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 border border-slate-100 rounded-2xl p-5">
        {project.stats.map((stat, idx) => (
          <div key={idx} className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span>
            <div className="text-2xl sm:text-3xl font-black text-slate-950 font-mono tracking-tight">{stat.value}</div>
          </div>
        ))}
      </section>

      {/* INTERACTIVE EXPERIENCE SIMULATOR SANDBOX (Very high visual craft) */}
      {project.isExperienceable && (
        <section id="interactive-simulation-sandbox" className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          {/* Header Banner */}
          <div className="bg-slate-900 px-6 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-widest">Interactive Simulator // 智能沙盒体验</span>
            </div>
            <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-wider">人机协同决策演示面板</span>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* OPC Logistics Platform Simulation */}
            {project.id === 'opc-platform' && (
              <>
                {/* Simulator Map UI */}
                <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-4 space-y-4 border border-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-[11px] text-gray-400 font-semibold uppercase">物流调度可视化沙网</span>
                    <span className="text-[10px] bg-slate-800 text-indigo-300 font-mono px-2 py-0.5 rounded">
                      时空重匹配系统：正常
                    </span>
                  </div>

                  {/* Visual Map Grid */}
                  <div className="bg-slate-950 rounded-xl h-44 relative border border-slate-900 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 opacity-15" style={{
                      backgroundImage: 'radial-gradient(circle, #4f46e5 1px, transparent 1px)',
                      backgroundSize: '16px 16px'
                    }} />
                    
                    {/* Map Nodes representing hubs and vehicles */}
                    <div className="absolute top-1/4 left-1/4 w-3.5 h-3.5 bg-indigo-500 rounded-full flex items-center justify-center animate-pulse">
                      <span className="absolute -inset-1 rounded-full border border-indigo-400 animate-ping opacity-75" />
                    </div>
                    <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-blue-500 rounded-full" />
                    <div className="absolute top-1/3 right-1/4 w-3.5 h-3.5 bg-emerald-500 rounded-full" />

                    {/* Path line connections */}
                    <svg className="absolute inset-0 w-full h-full opacity-35" pointerEvents="none">
                      <path d="M 80 44 L 180 80 L 250 120" stroke="#4f46e5" strokeWidth="2" strokeDasharray="4 2" fill="none" />
                      <path d="M 250 120 L 150 140" stroke="#10b981" strokeWidth="2" fill="none" />
                    </svg>

                    {/* Active vehicle tags on map */}
                    <div className="absolute top-1/5 left-[10%] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono text-gray-300">
                      🚚 沪A-3298
                    </div>
                    <div className="absolute bottom-1/5 right-[20%] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-mono text-gray-300">
                      🚚 粤B-9021
                    </div>
                    
                    {anomalies.length > 0 && (
                      <div className="absolute top-[40%] right-[35%] px-1.5 py-0.5 rounded bg-red-950/90 border border-red-500/30 text-[9px] font-mono text-red-300 animate-bounce">
                        ⚠️ 京Q-8812 (大雾延迟)
                      </div>
                    )}
                  </div>

                  {/* Active Vehicle Status List */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">实时在线运输车组 (AGV / Trucks)</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {activeVehicles.map(v => (
                        <div key={v.id} className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex flex-col justify-between space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-gray-200">{v.id}</span>
                            <span className={`w-2 h-2 rounded-full ${v.status === '受恶劣天气预警影响' ? 'bg-red-500' : 'bg-emerald-500'}`} />
                          </div>
                          <div className="text-[10px] text-slate-400">{v.status}</div>
                          <div className="text-[9px] font-mono text-slate-500 flex justify-between">
                            <span>装载率: {v.load}</span>
                            <span>{v.route}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Control Panel / Console Logs */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  {/* Anomalies alert container */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <AlertTriangle className="text-amber-500" size={14} />
                        异常信息诊断 (Anomalies)
                      </span>
                      {anomalies.length > 0 ? (
                        <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg leading-relaxed">
                          {anomalies[0]}
                        </p>
                      ) : (
                        <div className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-lg flex items-center gap-2">
                          <ShieldCheck size={14} />
                          <span>全链路状态绿灯！无未处理派送延误。</span>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="pt-2">
                      <button
                        onClick={runLogisticsDispatch}
                        disabled={anomalies.length === 0 || isSolvingLogistics}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs rounded-xl shadow-lg transition cursor-pointer"
                      >
                        <RefreshCw size={12} className={isSolvingLogistics ? 'animate-spin' : ''} />
                        <span>{isSolvingLogistics ? '大模型正在规划绕行中...' : '大模型协同决策：一键全网重新指引'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Realtime Terminal Console */}
                  <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 h-28 overflow-y-auto font-mono text-[9px] text-slate-300 space-y-1">
                    <div className="text-slate-500 border-b border-slate-900 pb-1 mb-1 flex justify-between items-center">
                      <span>CMD_CONSOLE_LOG // 控制台日志</span>
                      <span>ACTIVE</span>
                    </div>
                    {logisticsLogs.map((log, i) => (
                      <div key={i} className="leading-tight">
                        <span className="text-indigo-400">&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* NEURAL TRADE SIMULATION */}
            {project.id === 'neural-trade' && (
              <>
                {/* Sentiment RSS Stream */}
                <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-4 space-y-4 border border-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-[11px] text-gray-400 font-semibold uppercase flex items-center gap-1.5">
                      <Radio size={12} className="text-emerald-500 animate-pulse" />
                      高频财经多模态舆情流 (Realtime Fin-News Feed)
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400">
                      Fin-BERT 情绪解析引擎
                    </span>
                  </div>

                  <div className="space-y-2">
                    {newsFeed.map((news, idx) => (
                      <div key={idx} className="bg-slate-950 p-2.5 border border-slate-900 rounded-xl flex items-center justify-between gap-4">
                        <div className="space-y-1">
                          <h5 className="text-[11px] font-bold text-gray-200">{news.title}</h5>
                          <div className="text-[9px] text-slate-500">
                            数据源：全球大宗商品爬虫网 5秒前
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            news.sentiment > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                          }`}>
                            情绪: {news.sentiment > 0 ? `+${news.sentiment}` : news.sentiment}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mini Stock Chart Mock */}
                  <div className="bg-slate-950 rounded-xl p-3 border border-slate-900 space-y-2">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>模拟交易行情波段 (NASDAQ)</span>
                      <span className="font-mono text-white font-bold flex items-center gap-1">
                        <TrendingUp size={10} className="text-emerald-400" />
                        当前价格: ${stockPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-end justify-between h-14 pt-2 px-4 gap-1.5">
                      {priceHistory.map((val, idx) => (
                        <div key={idx} className="flex-1 bg-slate-900 rounded-t h-full flex flex-col justify-end">
                          <div
                            className="w-full bg-gradient-to-t from-emerald-500/40 to-emerald-400 rounded-t transition-all duration-500"
                            style={{ height: `${(val / 120) * 100}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quantitative Signal Operations */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <BarChart2 className="text-indigo-400" size={14} />
                        共识判定信号 (consensus Signal)
                      </span>

                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-center space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Current Action</span>
                        <div className={`text-2xl font-black font-mono tracking-wider ${
                          tradingSignal === 'BUY' ? 'text-emerald-400 animate-pulse' : tradingSignal === 'SELL' ? 'text-red-400 animate-pulse' : 'text-slate-400'
                        }`}>
                          {tradingSignal === 'BUY' ? '▲ BUY / 做多买入' : tradingSignal === 'SELL' ? '▼ SELL / 做空对冲' : '■ HOLD / 观望持仓'}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">手动注入突发地缘政治/财经事件：</span>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => injectNews('POSITIVE')}
                            className="py-2 px-3 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-400 rounded-lg text-xs font-bold transition cursor-pointer"
                          >
                            ▲ 注入利好新闻
                          </button>
                          <button
                            onClick={() => injectNews('NEGATIVE')}
                            className="py-2 px-3 bg-red-950/80 hover:bg-red-900 border border-red-500/30 text-red-400 rounded-lg text-xs font-bold transition cursor-pointer"
                          >
                            ▼ 注入利空突发
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trading Terminal Console */}
                  <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 h-28 overflow-y-auto font-mono text-[9px] text-slate-300 space-y-1">
                    {tradeLogs.map((log, i) => (
                      <div key={i} className="leading-tight">
                        <span className="text-indigo-400">&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* AUTOMATED QA AGENT SIMULATION */}
            {project.id === 'automated-qa' && (
              <>
                {/* Pipeline Code Panel */}
                <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-4 space-y-4 border border-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-[11px] text-gray-400 font-semibold uppercase flex items-center gap-1.5">
                      <CheckSquare className="text-indigo-400" size={13} />
                      CI/CD Pipeline Sandbox
                    </span>
                    <span className="text-[10px] bg-slate-800 text-indigo-300 font-mono px-2 py-0.5 rounded">
                      Sandbox Status: {qaStatus}
                    </span>
                  </div>

                  <div className="bg-slate-950 rounded-xl p-4 border border-slate-900 font-mono text-xs text-slate-300 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-1 mb-2 text-[10px] text-slate-500">
                      <span>test_checkout_flow.py</span>
                      <span>Playwright</span>
                    </div>
                    <div>
                      <span className="text-blue-400">def</span> <span className="text-emerald-400">test_payment</span>(page):
                    </div>
                    <div className="pl-4 text-slate-400">
                      page.goto(<span className="text-amber-300">"https://shop.siounex.com/checkout"</span>)
                    </div>
                    <div className="pl-4 flex items-center justify-between">
                      <span>
                        page.click(<span className={`${qaStatus === 'HEALING' || qaStatus === 'SUCCESS' ? 'text-emerald-400 font-bold' : qaStatus === 'BROKEN' ? 'text-red-400 font-bold line-through' : 'text-amber-300'}`}>
                          {qaStatus === 'HEALING' || qaStatus === 'SUCCESS' ? '"button#checkout-v2-main"' : '"button#checkout-btn"'}
                        </span>)
                      </span>
                      {qaStatus === 'BROKEN' && (
                        <span className="text-[9px] bg-red-950 text-red-300 px-1.5 py-0.5 rounded border border-red-500/20 animate-pulse">
                          No such element!
                        </span>
                      )}
                    </div>
                    <div className="pl-4 text-slate-400">
                      assert page.is_visible(<span className="text-amber-300">"#success-payment-badge"</span>)
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={runQAPipeline}
                      disabled={qaStatus === 'RUNNING' || qaStatus === 'HEALING'}
                      className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Zap size={12} />
                      <span>模拟前端重构 (打破测试流水线)</span>
                    </button>
                  </div>
                </div>

                {/* Healing trigger */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Terminal className="text-emerald-400" size={14} />
                        自愈代理机制 (Self-Healing Agent)
                      </span>

                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-center space-y-2">
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono block">Status Indicator</span>
                        {qaStatus === 'IDLE' && <div className="text-md font-bold text-slate-400">等待初始化...</div>}
                        {qaStatus === 'RUNNING' && <div className="text-md font-bold text-indigo-400 animate-pulse">流水线探索运行中...</div>}
                        {qaStatus === 'BROKEN' && <div className="text-md font-bold text-red-500 animate-bounce">🚨 测试跑崩！大底自愈契机触发</div>}
                        {qaStatus === 'HEALING' && <div className="text-md font-bold text-amber-400 animate-pulse">⚙️ AI 正在重构自愈脚本...</div>}
                        {qaStatus === 'SUCCESS' && <div className="text-md font-bold text-emerald-400 flex items-center justify-center gap-1.5">✓ 流水线彻底合规通过！</div>}
                      </div>

                      <div className="pt-1">
                        <button
                          onClick={healQAPipeline}
                          disabled={qaStatus !== 'BROKEN'}
                          className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs rounded-xl shadow-lg transition cursor-pointer"
                        >
                          激活自愈 Agent：一键定位自适应修复
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Terminal Console */}
                  <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 h-28 overflow-y-auto font-mono text-[9px] text-slate-300 space-y-1">
                    {qaLogs.map((log, i) => (
                      <div key={i} className="leading-tight">
                        <span className="text-indigo-400">&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Main Narrative Content Sections */}
      <div id="narrative-content-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left deep content sections */}
        <main className="lg:col-span-8 space-y-8">
          {/* Section 1: Overview & Pain Points */}
          <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded"></span>
              1. 项目背景与垂直痛点 (Background & Pain Points)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {project.background}
            </p>
          </section>

          {/* Section 2: Personal Role & Strategic Decision */}
          <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded"></span>
              2. 个人角色与高层战略研判 (Personal Role & Strategy)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {project.role}
            </p>
          </section>

          {/* Section 3: AI Integration & System Topology */}
          <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded"></span>
              3. AI 技术的融合细节与集成 (AI Integration)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {project.aiIntegration}
            </p>
          </section>

          {/* Section 4: Process & Key Evidence */}
          <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded"></span>
              4. 关键推进过程与事实证据 (Process & Evidence)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {project.process}
            </p>
          </section>

          {/* Section 5: Reflection & Methodology */}
          <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded"></span>
              5. 复盘反思与实践方法论 (Reflection & Methodology)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {project.reflection}
            </p>
          </section>
        </main>

        {/* Right sidebar deliverables block */}
        <aside className="lg:col-span-4 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">交付成果物清单 (Deliverables)</h4>
            <div className="space-y-3">
              {project.deliverables.map((item, idx) => (
                <div key={idx} className="bg-slate-50 border border-gray-100 p-3 rounded-xl flex gap-2 text-xs text-slate-700 leading-relaxed">
                  <span className="text-indigo-600 font-bold font-mono">0{idx + 1}.</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <button
              onClick={() => setShowContactModal(true)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-bold rounded-xl transition cursor-pointer"
            >
              <span>探讨同类方案合作</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Back to Top / Contact Popup */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-xl w-full">
            <ContactForm 
              onAddLead={onAddLead} 
              defaultTopic="企业AI合作" 
              onClose={() => setShowContactModal(false)} 
            />
          </div>
        </div>
      )}
    </div>
  );
}
