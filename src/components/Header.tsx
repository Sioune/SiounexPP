import React from 'react';
import { Terminal, ShieldAlert, Cpu, Layers } from 'lucide-react';

interface HeaderProps {
  currentView: 'home' | 'profile' | 'projects' | 'ai-products' | 'services' | 'insights' | 'contact' | 'admin' | 'project-detail';
  onNavigate: (view: 'home' | 'profile' | 'projects' | 'ai-products' | 'services' | 'insights' | 'contact' | 'admin') => void;
  leadsCount: number;
}

export default function Header({ currentView, onNavigate, leadsCount }: HeaderProps) {
  return (
    <header id="main-navigation-header" className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="p-2 bg-indigo-600 rounded-lg text-white group-hover:bg-indigo-500 transition-colors">
              <Cpu size={18} />
            </div>
            <div>
              <span className="font-bold tracking-tight text-white block">Siounex Zhao</span>
              <span className="text-[10px] font-mono tracking-widest text-indigo-400 block uppercase">AI practice portfolio</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="hidden xl:flex items-center space-x-1">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                currentView === 'home'
                  ? 'bg-slate-800 text-white border-b-2 border-indigo-500 rounded-b-none'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              首页
            </button>
            <button
              onClick={() => onNavigate('profile')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                currentView === 'profile'
                  ? 'bg-slate-800 text-white border-b-2 border-indigo-500 rounded-b-none'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              关于我
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                currentView === 'projects' || currentView === 'project-detail'
                  ? 'bg-slate-800 text-white border-b-2 border-indigo-500 rounded-b-none'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              项目作品
            </button>
            <button
              onClick={() => onNavigate('ai-products')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                currentView === 'ai-products'
                  ? 'bg-slate-800 text-white border-b-2 border-indigo-500 rounded-b-none'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              AI 产品
            </button>
            <button
              onClick={() => onNavigate('services')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                currentView === 'services'
                  ? 'bg-slate-800 text-white border-b-2 border-indigo-500 rounded-b-none'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              企业服务
            </button>
            <button
              onClick={() => onNavigate('insights')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                currentView === 'insights'
                  ? 'bg-slate-800 text-white border-b-2 border-indigo-500 rounded-b-none'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              观点与方法
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                currentView === 'contact'
                  ? 'bg-slate-800 text-white border-b-2 border-indigo-500 rounded-b-none'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              联系合作
            </button>
          </nav>

          {/* Right Accents */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-slate-800 text-slate-500 border border-slate-800/80 uppercase tracking-widest">
              SYSTEM // ONLINE
            </span>
          </div>
        </div>

        {/* Mobile Nav Links - scrollable for fit */}
        <div className="xl:hidden flex items-center justify-start overflow-x-auto gap-3 border-t border-slate-800/50 py-2 text-xs text-slate-400 font-medium whitespace-nowrap scrollbar-none">
          <button
            onClick={() => onNavigate('home')}
            className={`px-2 py-0.5 shrink-0 ${currentView === 'home' ? 'text-indigo-400 font-bold' : ''}`}
          >
            首页
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className={`px-2 py-0.5 shrink-0 ${currentView === 'profile' ? 'text-indigo-400 font-bold' : ''}`}
          >
            关于我
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className={`px-2 py-0.5 shrink-0 ${currentView === 'projects' || currentView === 'project-detail' ? 'text-indigo-400 font-bold' : ''}`}
          >
            项目作品
          </button>
          <button
            onClick={() => onNavigate('ai-products')}
            className={`px-2 py-0.5 shrink-0 ${currentView === 'ai-products' ? 'text-indigo-400 font-bold' : ''}`}
          >
            AI 产品
          </button>
          <button
            onClick={() => onNavigate('services')}
            className={`px-2 py-0.5 shrink-0 ${currentView === 'services' ? 'text-indigo-400 font-bold' : ''}`}
          >
            企业服务
          </button>
          <button
            onClick={() => onNavigate('insights')}
            className={`px-2 py-0.5 shrink-0 ${currentView === 'insights' ? 'text-indigo-400 font-bold' : ''}`}
          >
            观点与方法
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className={`px-2 py-0.5 shrink-0 ${currentView === 'contact' ? 'text-indigo-400 font-bold' : ''}`}
          >
            联系合作
          </button>
        </div>
      </div>
    </header>
  );
}
