import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ProfileView from './components/ProfileView';
import ProjectsView from './components/ProjectsView';
import ProjectDetailView from './components/ProjectDetailView';
import AdminConsole from './components/AdminConsole';

// New PRD Pages
import AIProductsView from './components/AIProductsView';
import EnterpriseServicesView from './components/EnterpriseServicesView';
import InsightsView from './components/InsightsView';
import ContactView from './components/ContactView';

import { Project, CareerNode, Lead, MediaFile } from './types';
import { INITIAL_PROJECTS, CAREER_HISTORY, INITIAL_LEADS, INITIAL_MEDIA } from './data';
import { Terminal, Shield, Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  // Central Routing State
  const [currentView, setCurrentView] = useState<'home' | 'profile' | 'projects' | 'ai-products' | 'services' | 'insights' | 'contact' | 'admin' | 'project-detail'>('home');

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedProjectCategoryFilter, setSelectedProjectCategoryFilter] = useState<string>('all');

  // Shared Data States (Persisted in LocalStorage)
  const [projects, setProjects] = useState<Project[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);

  // Toast alert states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 1. Hydrate from localStorage on first load
  useEffect(() => {
    const savedProjects = localStorage.getItem('siounex_projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      setProjects(INITIAL_PROJECTS);
      localStorage.setItem('siounex_projects', JSON.stringify(INITIAL_PROJECTS));
    }

    const savedLeads = localStorage.getItem('siounex_leads');
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    } else {
      setLeads(INITIAL_LEADS);
      localStorage.setItem('siounex_leads', JSON.stringify(INITIAL_LEADS));
    }

    const savedMedia = localStorage.getItem('siounex_media');
    if (savedMedia) {
      setMediaFiles(JSON.parse(savedMedia));
    } else {
      setMediaFiles(INITIAL_MEDIA);
      localStorage.setItem('siounex_media', JSON.stringify(INITIAL_MEDIA));
    }
  }, []);

  // Listen to custom hash/query parameters to enter admin view securely
  useEffect(() => {
    const checkUrlForAdmin = () => {
      const isHashAdmin = window.location.hash === '#admin' || window.location.hash === '#/admin' || window.location.hash.includes('admin');
      const urlParams = new URLSearchParams(window.location.search);
      const isQueryAdmin = urlParams.get('admin') === 'true' || urlParams.get('admin') === '1' || urlParams.get('portal') === 'siounex';

      if (isHashAdmin || isQueryAdmin) {
        setCurrentView('admin');
        setSelectedProject(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    // Check immediately on mount & setup listeners
    checkUrlForAdmin();
    window.addEventListener('hashchange', checkUrlForAdmin);
    
    // Periodically inspect location in case native popstate or hashchange doesn't propagate inside nested iframes
    const interval = setInterval(checkUrlForAdmin, 1000);

    return () => {
      window.removeEventListener('hashchange', checkUrlForAdmin);
      clearInterval(interval);
    };
  }, []);

  // Utility toast messenger
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // 2. Navigation handler (scrolls to top for fluid feel)
  const handleNavigate = (view: 'home' | 'profile' | 'projects' | 'ai-products' | 'services' | 'insights' | 'contact' | 'admin') => {
    setCurrentView(view);
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setCurrentView('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 3. Central Mutator Operations
  const handleAddProject = (newProj: Project) => {
    const updated = [newProj, ...projects];
    setProjects(updated);
    localStorage.setItem('siounex_projects', JSON.stringify(updated));
    triggerToast(`[Success] 脱敏案例《${newProj.title}》已成功发布至前台，并搭载了演示沙网！`);
  };

  const handleDeleteProject = (id: string) => {
    const proj = projects.find(p => p.id === id);
    const updated = projects.filter(p => p.id !== id);
    setProjects(updated);
    localStorage.setItem('siounex_projects', JSON.stringify(updated));
    triggerToast(`[Down] 案例《${proj?.title || id}》已下架。`);
  };

  const handleAddLead = (rawLead: Omit<Lead, 'id' | 'date' | 'status'>) => {
    const newLead: Lead = {
      ...rawLead,
      id: `lead-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'New'
    };
    const updated = [newLead, ...leads];
    setLeads(updated);
    localStorage.setItem('siounex_leads', JSON.stringify(updated));
    triggerToast(`[System] 信息已发送！线索已自动同步登记至【Admin 控制台】。`);
  };

  const handleUpdateLeadNotes = (id: string, notes: string) => {
    const updated = leads.map(l => l.id === id ? { ...l, notes } : l);
    setLeads(updated);
    localStorage.setItem('siounex_leads', JSON.stringify(updated));
  };

  const handleUpdateLeadStatus = (id: string, status: Lead['status']) => {
    const updated = leads.map(l => l.id === id ? { ...l, status } : l);
    setLeads(updated);
    localStorage.setItem('siounex_leads', JSON.stringify(updated));
  };

  const handleSaveAiReply = (id: string, reply: string) => {
    const updated = leads.map(l => l.id === id ? { ...l, aiSuggestedReply: reply } : l);
    setLeads(updated);
    localStorage.setItem('siounex_leads', JSON.stringify(updated));
  };

  const handleAddMediaFile = (newFile: MediaFile) => {
    const updated = [newFile, ...mediaFiles];
    setMediaFiles(updated);
    localStorage.setItem('siounex_media', JSON.stringify(updated));
    triggerToast(`[Upload] 附件《${newFile.name}》已同步归档至系统媒体库！`);
  };

  const handleDeleteMediaFile = (id: string) => {
    const file = mediaFiles.find(f => f.id === id);
    const updated = mediaFiles.filter(f => f.id !== id);
    setMediaFiles(updated);
    localStorage.setItem('siounex_media', JSON.stringify(updated));
    triggerToast(`[Trash] 附件《${file?.name || id}》已被彻底粉碎。`);
  };

  // Calculate new leads for header notifications badge
  const newLeadsCount = useMemo(() => {
    return leads.filter(l => l.status === 'New').length;
  }, [leads]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans antialiased text-slate-800">
      
      {/* Top Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        leadsCount={newLeadsCount}
      />

      {/* Floating System-level Action Toasts (Very high visual craft) */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce max-w-sm">
          <div className="bg-slate-950 text-white border border-slate-800 px-4 py-3 rounded-2xl shadow-2xl flex items-start gap-3">
            <div className="p-1 bg-indigo-500 rounded text-white shrink-0 mt-0.5">
              <Terminal size={14} />
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 font-mono block">System Dispatch</span>
              <p className="text-xs text-slate-200 leading-normal">{toastMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        {currentView === 'home' && (
          <HomeView
            onAddLead={handleAddLead}
            onNavigate={handleNavigate}
            setSelectedProjectFilter={setSelectedProjectCategoryFilter}
          />
        )}

        {currentView === 'profile' && (
          <ProfileView
            careerHistory={CAREER_HISTORY}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'projects' && (
          <ProjectsView
            projects={projects}
            onSelectProject={handleSelectProject}
            onAddLead={handleAddLead}
            selectedCategoryFilter={selectedProjectCategoryFilter}
            setSelectedCategoryFilter={setSelectedProjectCategoryFilter}
          />
        )}

        {currentView === 'ai-products' && (
          <AIProductsView
            onBackToHome={() => handleNavigate('home')}
            onNavigateToContact={(topic) => handleNavigate('contact')}
          />
        )}

        {currentView === 'services' && (
          <EnterpriseServicesView
            onBackToHome={() => handleNavigate('home')}
            onNavigateToContact={(topic) => handleNavigate('contact')}
          />
        )}

        {currentView === 'insights' && (
          <InsightsView
            onBackToHome={() => handleNavigate('home')}
            onSelectProject={(projId) => {
              const matched = projects.find(p => p.id === projId);
              if (matched) {
                handleSelectProject(matched);
              } else {
                handleNavigate('projects');
              }
            }}
          />
        )}

        {currentView === 'contact' && (
          <ContactView
            onAddLead={handleAddLead}
            onNavigateToProjects={() => handleNavigate('projects')}
          />
        )}

        {currentView === 'project-detail' && (
          <ProjectDetailView
            project={selectedProject!}
            onBack={() => handleNavigate('projects')}
            onAddLead={handleAddLead}
          />
        )}

        {currentView === 'admin' && (
          <AdminConsole
            projects={projects}
            onAddProject={handleAddProject}
            onDeleteProject={handleDeleteProject}
            leads={leads}
            onUpdateLeadNotes={handleUpdateLeadNotes}
            onUpdateLeadStatus={handleUpdateLeadStatus}
            onSaveAiReply={handleSaveAiReply}
            mediaFiles={mediaFiles}
            onAddMediaFile={handleAddMediaFile}
            onDeleteMediaFile={handleDeleteMediaFile}
          />
        )}
      </div>

      {/* Global Brand Footer */}
      <footer id="global-brand-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-600 rounded text-white text-xs">
                <Terminal size={14} />
              </div>
              <span className="font-bold text-white tracking-tight">Siounex AI Practice Portfolio</span>
            </div>
            <p className="text-xs text-slate-500 max-w-md leading-relaxed">
              基于真实业务 ROI 指标而打造的中英文大模型数字化实践成果集，融合了前沿 Agent 体系、时序回归风控模型和智能运营大脑。
            </p>
          </div>

          <div className="md:col-span-6 md:text-right space-y-2">
            <div className="text-xs text-slate-500 font-mono">
              SECURE CONNECTIVITY // LOCALSTORAGE_SYNC_ENABLED
            </div>
            <div className="text-xs text-slate-300 font-mono">
              © 2026 赵元章 (Siounex) . Built with Google AI Studio & Gemini.
            </div>
            <p className="text-[10px] text-slate-600">
              所有案例、技术数据及人员头衔均已在安全框架下作脱敏合规审计处理。
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}
