// app/page.js
'use client';

import { useState, useMemo } from 'react';
import { initialStartups, upcomingEvents } from '../data';
import { 
  Layers, FolderKey, CalendarDays, TrendingUp, ArrowRight, ArrowLeft,
  Building2, Search, Filter, Plus, X, Users, Lightbulb, Wallet, Edit3, 
  Save, ShieldCheck, Zap, Hubot, HelpCircle, Mail, ChevronDown, Compass, Sparkles
} from 'lucide-react';

export default function Home() {
  // Page Navigation State ('landing' or 'dashboard')
  const [viewMode, setViewMode] = useState('landing');
  
  // Custom Themes Selector System ('dark', 'light', 'classic')
  const [theme, setTheme] = useState('dark');

  // Dashboard Core State Management
  const [startups, setStartups] = useState(initialStartups);
  const [events] = useState(upcomingEvents);
  const [activeTab, setActiveTab] = useState('pipeline');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals Toggles
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingStartup, setEditingStartup] = useState(null);
  const [newStartup, setNewStartup] = useState({
    name: '', tagline: '', description: '', founder: '', industry: 'SaaS', fundingGoal: ''
  });

  // Dynamic Metrics Recalculations
  const platformStats = useMemo(() => {
    const total = startups.length;
    const funded = startups.filter(s => s.stage === 'Funding Secured').length;
    const totalRaised = startups.reduce((acc, curr) => acc + curr.raised, 0);
    return { total, funded, totalRaised };
  }, [startups]);

  const filteredStartups = useMemo(() => {
    return startups.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.founder.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesIndustry = industryFilter === 'All' || s.industry === industryFilter;
      return matchesSearch && matchesIndustry;
    });
  }, [startups, searchQuery, industryFilter]);

  const advanceStage = (id, e) => {
    e.stopPropagation();
    setStartups(prev => prev.map(s => {
      if (s.id === id) {
        if (s.stage === 'Ideation') return { ...s, stage: 'MVP Built' };
        if (s.stage === 'MVP Built') return { ...s, stage: 'Funding Secured', raised: s.fundingGoal };
      }
      return s;
    }));
  };

  const handleCreateStartup = (e) => {
    e.preventDefault();
    const created = {
      ...newStartup,
      id: `st-${Date.now()}`,
      stage: 'Ideation',
      raised: 0,
      fundingGoal: Number(newStartup.fundingGoal) || 0,
      metrics: { members: 1, pitchScore: 85 }
    };
    setStartups(prev => [created, ...prev]);
    setIsRegisterModalOpen(false);
    setNewStartup({ name: '', tagline: '', description: '', founder: '', industry: 'SaaS', fundingGoal: '' });
  };

  const handleOpenEditModal = (startup) => {
    setEditingStartup({ ...startup });
    setIsEditModalOpen(true);
  };

  const handleSaveEdits = (e) => {
    e.preventDefault();
    setStartups(prev => prev.map(s => {
      if (s.id === editingStartup.id) {
        const updatedRaised = editingStartup.stage === 'Funding Secured' ? editingStartup.fundingGoal : (s.stage === 'Funding Secured' && editingStartup.stage !== 'Funding Secured' ? 0 : editingStartup.raised);
        return {
          ...editingStartup,
          fundingGoal: Number(editingStartup.fundingGoal) || 0,
          raised: Number(updatedRaised) || 0
        };
      }
      return s;
    }));
    setIsEditModalOpen(false);
    setEditingStartup(null);
  };

  const getIndustryColor = (industry) => {
    if (industry === 'SaaS') return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    if (industry === 'FinTech') return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
  };

  // Theme Design System Configurations Map
  const themeStyles = {
    dark: {
      bg: 'bg-[#0b0f19] text-slate-200',
      panel: 'bg-[#070a13]',
      card: 'bg-slate-950/40 border-slate-800/80 text-slate-300',
      header: 'bg-[#0b0f19]/70 border-slate-800/40',
      accentText: 'text-indigo-400',
      btnPrimary: 'bg-indigo-600 hover:bg-indigo-500 text-white'
    },
    light: {
      bg: 'bg-slate-50 text-slate-800',
      panel: 'bg-white shadow-sm border-r border-slate-200',
      card: 'bg-white border-slate-200 shadow-sm text-slate-600',
      header: 'bg-white/80 border-slate-200',
      accentText: 'text-indigo-600 font-bold',
      btnPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
    },
    classic: {
      bg: 'bg-zinc-900 text-amber-100/90 font-serif',
      panel: 'bg-stone-950 border-r border-stone-800',
      card: 'bg-stone-900/60 border-stone-800 text-stone-300',
      header: 'bg-zinc-900/90 border-stone-800',
      accentText: 'text-amber-500 font-semibold italic',
      btnPrimary: 'bg-amber-600 hover:bg-amber-700 text-stone-950 font-bold rounded-none'
    }
  };

  const currentStyle = themeStyles[theme];

  // FAQ State Toggle Matrix
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className={`min-h-screen selection:bg-indigo-500/30 transition-colors duration-300 ${currentStyle.bg}`}>
      
      {/* --- UNIVERSAL FLOATING TOP BAR (THEME CONTROLLER) --- */}
      <div className={`w-full py-3 px-8 flex justify-between items-center z-50 relative border-b ${theme == 'dark' ? 'bg-slate-950/90 border-slate-900' : theme == 'light' ? 'bg-white border-slate-200 shadow-sm' : 'bg-stone-950 border-stone-900'}`}>
        <div className="flex items-center space-x-2" onClick={() => setViewMode('landing')}>
          <div className="bg-gradient-to-tr from-indigo-600 to-violet-500 p-1.5 rounded-lg cursor-pointer">
            <TrendingUp className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-black tracking-wider text-white cursor-pointer">INCUTRACK</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-[10px] uppercase tracking-widest font-black text-slate-400 mr-2">Theme Matrix:</span>
          {['dark', 'light', 'classic'].map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all border ${theme === t ? 'bg-indigo-600 text-white border-transparent' : 'bg-transparent border-slate-700/40 text-slate-400 hover:text-slate-200'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* =========================================================
          VIEWPORT CONDITION 1: MARKETING & PLATFORM LANDING PAGE
          ========================================================= */}
      {viewMode === 'landing' && (
        <div className="animate-fade-in pb-20">
          
          {/* 1. HERO ARCHITECTURE */}
          <header className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 text-center space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-4 animate-pulse">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Next-Gen Campus Incubation OS Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
              Empowering Ideas From <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Ideation to Venture Capital Capitalization
              </span>
            </h1>
            
            <p className="max-w-xl mx-auto text-sm md:text-base text-slate-400 font-medium leading-relaxed">
              IncuTrack unified structural environment manages startup workflows, tracks cap table infusions, evaluation mechanics, and connects student cohorts fluidly.
            </p>

            <div className="pt-6">
              <button
                onClick={() => setViewMode('dashboard')}
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-xl shadow-indigo-600/20 border-t border-indigo-400/30 transition-all hover:scale-[1.02]"
              >
                <span>Explore Hub Dashboard</span>
                <Compass className="h-4 w-4" />
              </button>
            </div>

            {/* MOCKUP INTERFACE GRAPHIC EMBED */}
            <div className="mt-14 relative rounded-2xl border border-slate-800 bg-slate-950/40 p-4 shadow-2xl backdrop-blur-md max-w-4xl mx-auto overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent z-10" />
              <div className="flex items-center space-x-2 pb-3 border-b border-slate-900 text-left">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                <span className="text-[10px] text-slate-600 font-mono pl-4">https://incutrack.iic.ecosystem/pipeline_matrix</span>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-4 opacity-75 group-hover:opacity-100 transition-opacity duration-500">
                <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-left space-y-2">
                  <div className="h-2 w-12 bg-indigo-500/20 rounded"></div>
                  <div className="h-3 w-24 bg-slate-700 rounded"></div>
                  <div className="h-2 w-full bg-slate-800 rounded"></div>
                </div>
                <div className="p-4 bg-slate-900/60 rounded-xl border border-indigo-500/30 text-left space-y-2 relative">
                  <div className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-indigo-400 animate-ping"></div>
                  <div className="h-2 w-16 bg-cyan-500/20 rounded"></div>
                  <div className="h-3 w-28 bg-slate-700 rounded"></div>
                  <div className="h-2 w-5/6 bg-slate-800 rounded"></div>
                </div>
                <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-left space-y-2">
                  <div className="h-2 w-14 bg-emerald-500/20 rounded"></div>
                  <div className="h-3 w-20 bg-slate-700 rounded"></div>
                  <div className="h-2 w-full bg-slate-800 rounded"></div>
                </div>
              </div>
            </div>
          </header>

          {/* 2. KEY BENEFITS SEGMENT */}
          <section className="max-w-6xl mx-auto px-6 py-16 border-t border-slate-900">
            <div className="text-center max-w-lg mx-auto mb-12">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">Ecosystem Architecture Capabilities</h2>
              <p className="text-xs text-slate-400 mt-1">Engineered to streamline corporate student-led venture operations metrics</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Dynamic Pipeline Controls", icon: Layers, desc: "Track, drag, and manage enterprise venture stages from raw ideation milestones up to validated capital infusion metrics seamlessly." },
                { title: "Vaulted Pitch Management", icon: FolderKey, desc: "A secure analytical space housing operational profiles, cap structures, classification configurations, and executive summaries." },
                { title: "Unified Arena Scheduler", icon: CalendarDays, desc: "Never lose track of networking, hackathons, or pitching metrics with localized real-time context feeds built internally." }
              ].map((benefit, i) => {
                const Icon = benefit.icon;
                return (
                  <div key={i} className="p-6 rounded-2xl bg-slate-950/30 border border-slate-900 hover:border-slate-800 transition-all text-left space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{benefit.title}</h3>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">{benefit.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. HOW IT WORKS SYSTEM FLOW */}
          <section className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-900 bg-gradient-to-b from-transparent to-slate-950/10">
            <div className="text-center max-w-lg mx-auto mb-12">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">Operational Progression Vector</h2>
              <p className="text-xs text-slate-400 mt-1">Understanding the workflow matrix path inside IncuTrack</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {[
                { step: "01", name: "Register Profile", details: "Input details, sector tags, taglines, and initial fiscal funding milestones inside the administrative register modal structure." },
                { step: "02", name: "Iterate & Advance", details: "Monitor prototype verification metrics or utilize custom CRUD control overlays to re-arrange multi-directional data state structures manually." },
                { step: "03", name: "Capital Infusion", details: "Unlock completed execution stats once investment is achieved, automatically compiling platform-wide performance dashboards." }
              ].map((item, i) => (
                <div key={i} className="relative group text-left space-y-2">
                  <div className="text-4xl font-black text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors font-mono">{item.step}</div>
                  <h4 className="text-sm font-black text-white uppercase tracking-wider">{item.name}</h4>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">{item.details}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. ABOUT US DESCRIPTION */}
          <section className="max-w-4xl mx-auto px-6 py-16 border-t border-slate-900 text-center space-y-4">
            <h2 className="text-xl font-black text-white uppercase tracking-wider">About Our Infrastructure</h2>
            <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
              IncuTrack functions as the specialized structural hub engineered for the Innovation & Incubation Cell ecosystem. Designed to scale transparency, refine validation bottlenecks, and offer granular insights over evolving business layouts, we empower ambitious teams to move with technical precision.
            </p>
          </section>

          {/* 5. FAQs MODULE */}
          <section className="max-w-3xl mx-auto px-6 py-12 border-t border-slate-900">
            <h2 className="text-xl font-black text-white text-center uppercase tracking-wider mb-8">Frequently Answered Parameters</h2>
            <div className="space-y-3">
              {[
                { q: "Can I transition a startup backward into previous pipeline phases?", a: "Yes. By clicking directly on any entity card inside the Pipeline module, administrators trigger the full Profile Custom CRUD overlay, which handles manual state reassignment fluidly." },
                { q: "How are platform stats and total infusions calculated?", a: "The system leverages optimized structural reactive selectors across the localized dataset arrays, rendering automatic real-time metric computations with absolute calculation safety." },
                { q: "Can multiple team contacts be designated under one profile?", a: "Currently, primary founder entities anchor the entity profiles, but internal text summaries allow custom descriptions for complex structured teams." }
              ].map((faq, idx) => (
                <div key={idx} className="border border-slate-900 bg-slate-950/20 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-5 py-4 flex justify-between items-center text-left hover:bg-slate-900/20 transition-colors"
                  >
                    <span className="text-xs font-bold text-slate-200">{faq.q}</span>
                    <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-xs text-slate-400 font-medium leading-relaxed border-t border-slate-900/40 pt-2 bg-slate-950/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 6. CRITICAL CONTACT & SUPPORT FOOTER */}
          <footer className="max-w-2xl mx-auto px-6 pt-12 text-center border-t border-slate-900 space-y-4">
            <div className="inline-flex p-3 bg-indigo-500/5 rounded-full border border-indigo-500/10 text-indigo-400">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Ecosystem Corporate Helpdesk</h3>
            <p className="text-xs text-slate-400 font-medium">Have inquiries regarding deployment parameters or corporate partnerships?</p>
            <div className="text-xs font-mono font-bold bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl inline-block text-indigo-400">
              ashutoshforcorporate@gmail.com
            </div>
          </footer>

        </div>
      )}

      {/* =========================================================
          VIEWPORT CONDITION 2: THE ACTUAL SECONDARY DASHBOARD APP
          ========================================================= */}
      {viewMode === 'dashboard' && (
        <div className="flex h-[93vh] overflow-hidden animate-fade-in">
          
          {/* --- SIDEBAR PANEL --- */}
          <aside className={`w-66 flex flex-col justify-between z-20 ${currentStyle.panel}`}>
            <div>
              <div className="p-6 border-b border-slate-800/40 flex items-center space-x-3 bg-gradient-to-b from-indigo-950/10 to-transparent">
                <div className="bg-gradient-to-tr from-indigo-600 to-violet-500 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-black tracking-wider text-white">INCUTRACK</h1>
                  <p className="text-[11px] font-bold text-indigo-400/80 tracking-widest uppercase">IIC Ecosystem</p>
                </div>
              </div>

              <nav className="p-4 space-y-1">
                {[
                  { id: 'pipeline', label: 'The Pipeline', icon: Layers },
                  { id: 'vault', label: 'Pitch Deck Vault', icon: FolderKey },
                  { id: 'arena', label: 'The Event Arena', icon: CalendarDays }
                ].map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group ${activeTab === tab.id ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md border-t border-indigo-400/20' : 'text-slate-400 hover:bg-slate-900/60'}`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-4 border-t border-slate-800/40 bg-slate-950/40">
              <button 
                onClick={() => setViewMode('landing')}
                className="w-full mb-3 flex items-center justify-center space-x-1 py-1.5 rounded-lg text-[11px] bg-slate-900 hover:bg-slate-800 text-slate-400 font-bold border border-slate-800 transition-colors"
              >
                <ArrowLeft className="h-3 w-3" />
                <span>Return to Overview</span>
              </button>
              
              <div className="flex items-center space-x-3 p-2.5 bg-slate-900/40 border border-slate-800/80 rounded-xl">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-xs tracking-wider text-white">AP</div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-200 truncate">Ashutosh Palai</p>
                  <p className="text-[10px] text-emerald-400 font-bold tracking-wide uppercase">Hub Admin</p>
                </div>
              </div>
            </div>
          </aside>

          {/* --- DASHBOARD CONTENT CORE --- */}
          <main className="flex-1 overflow-y-auto flex flex-col relative">
            
            {/* TOP STATUS HEADER WITH CONTROLS */}
            <header className={`px-8 py-6 border-b flex flex-wrap items-center justify-between gap-4 sticky top-0 z-10 backdrop-blur-xl ${currentStyle.header}`}>
              <div>
                <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                  {activeTab.replace('-', ' ')}
                </h2>
                <p className="text-xs text-slate-400 font-medium">Real-time status tracking and parameter monitoring matrix</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search startups or founders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 w-60 text-xs bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200"
                  />
                </div>
                <button 
                  onClick={() => setIsRegisterModalOpen(true)}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${currentStyle.btnPrimary}`}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Register Startup</span>
                </button>
              </div>
            </header>

            {/* METRICS BAR */}
            <section className="px-8 pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: 'Ecosystem Portfolios', val: platformStats.total, icon: Lightbulb, color: 'text-indigo-400 bg-indigo-500/5 border-indigo-500/10' },
                { label: 'Capital Pipeline Infused', val: `₹${(platformStats.totalRaised / 1000000).toFixed(1)}M`, icon: Wallet, color: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10' },
                { label: 'Exited/Funded Status', val: platformStats.funded, icon: Users, color: 'text-cyan-400 bg-cyan-500/5 border-cyan-500/10' }
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className={`p-4 rounded-xl border flex items-center justify-between ${stat.color}`}>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{stat.label}</p>
                      <p className="text-xl font-black text-white mt-1">{stat.val}</p>
                    </div>
                    <Icon className="h-5 w-5 opacity-80" />
                  </div>
                );
              })}
            </section>

            {/* VIEWS RENDERING */}
            <div className="p-8 flex-1">
              
              {/* RESTORED SECTION 1: KANBAN MODULE */}
              {activeTab === 'pipeline' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                  {['Ideation', 'MVP Built', 'Funding Secured'].map((col) => (
                    <div key={col} className="bg-[#070a13]/60 border border-slate-800/50 rounded-2xl p-4 flex flex-col max-h-[68vh]">
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800/40">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{col}</span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-slate-900 text-slate-300 border border-slate-800">
                          {filteredStartups.filter(s => s.stage === col).length}
                        </span>
                      </div>

                      <div className="space-y-4 overflow-y-auto pr-1 custom-scrollbar">
                        {filteredStartups.filter(s => s.stage === col).map(startup => (
                          <div 
                            key={startup.id} 
                            onClick={() => handleOpenEditModal(startup)}
                            className="bg-slate-950/40 border border-slate-800/80 hover:border-indigo-500/50 rounded-xl p-4 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.15)] group relative overflow-hidden cursor-pointer"
                          >
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 border border-slate-700 p-1 rounded-md text-slate-400 hover:text-white">
                              <Edit3 className="h-3 w-3" />
                            </div>

                            <div className="flex justify-between items-start mb-2 pr-4">
                              <h4 className="font-bold text-white text-sm group-hover:text-indigo-400 transition-colors">{startup.name}</h4>
                              <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded border ${getIndustryColor(startup.industry)}`}>
                                {startup.industry}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-2 mb-4 font-medium leading-relaxed">{startup.tagline}</p>
                            
                            <div className="flex items-center justify-between pt-3 border-t border-slate-800/40 text-[10px] text-slate-500 font-semibold">
                              <div>Founder: <span className="text-slate-300">{startup.founder}</span></div>
                              {col !== 'Funding Secured' && (
                                <button 
                                  onClick={(e) => advanceStage(startup.id, e)}
                                  className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white transition-all font-bold border border-indigo-500/20"
                                >
                                  <span>Advance</span>
                                  <ArrowRight className="h-2.5 w-2.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* RESTORED SECTION 2: PITCH VAULT */}
              {activeTab === 'vault' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2 items-center pb-4 border-b border-slate-800/40">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mr-2 flex items-center gap-1">
                      <Filter className="h-3 w-3" /> Industries:
                    </span>
                    {['All', 'SaaS', 'FinTech', 'DeepTech'].map((ind) => (
                      <button
                        key={ind}
                        onClick={() => setIndustryFilter(ind)}
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold border transition-all ${industryFilter === ind ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'}`}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredStartups.map(startup => (
                      <div 
                        key={startup.id} 
                        onClick={() => handleOpenEditModal(startup)}
                        className="bg-slate-950/30 border border-slate-800/80 hover:border-indigo-500/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between shadow-lg relative cursor-pointer group"
                      >
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-800 px-2 py-1 rounded-lg text-xs font-bold text-indigo-400 flex items-center gap-1">
                          <Edit3 className="h-3 w-3" /> Edit Profile
                        </div>

                        <div>
                          <div className="flex justify-between items-start mb-3 pr-20">
                            <div>
                              <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded border ${getIndustryColor(startup.industry)}`}>
                                {startup.industry}
                              </span>
                              <h3 className="text-base font-black text-white mt-2 tracking-tight">{startup.name}</h3>
                            </div>
                            <span className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 font-bold tracking-wide uppercase">{startup.stage}</span>
                          </div>
                          <p className="text-xs text-slate-400 mb-6 leading-relaxed font-medium">{startup.description}</p>
                        </div>

                        <div className="pt-4 border-t border-slate-800/60 grid grid-cols-2 gap-4 text-xs bg-gradient-to-b from-transparent to-slate-950/10 rounded-b-xl">
                          <div>
                            <p className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Funding Target</p>
                            <p className="text-sm font-black text-slate-200 mt-0.5">₹{startup.fundingGoal.toLocaleString('en-IN')}</p>
                          </div>
                          <div>
                            <p className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Committed Funding</p>
                            <p className="text-sm font-black text-emerald-400 mt-0.5">₹{startup.raised.toLocaleString('en-IN')}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* RESTORED SECTION 3: THE EVENT ARENA */}
              {activeTab === 'arena' && (
                <div className="max-w-2xl mx-auto space-y-6">
                  {events.map((event, idx) => (
                    <div key={event.id} className="relative pl-8 pb-4 group last:pb-0">
                      {idx !== events.length - 1 && (
                        <span className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-slate-800/80"></span>
                      )}
                      <span className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-slate-700 flex items-center justify-center z-10 group-hover:border-indigo-500 transition-all">
                        <span className="w-1.5 h-1.5 bg-slate-600 rounded-full group-hover:bg-indigo-400"></span>
                      </span>

                      <div className="bg-slate-950/20 border border-slate-800/80 rounded-2xl p-5 transition-all duration-300 shadow-md">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center space-x-3">
                            <h3 className="text-sm font-black text-white">{event.title}</h3>
                            <span className="text-[9px] px-2 py-0.5 rounded border border-slate-700 bg-slate-900 font-bold tracking-widest uppercase text-slate-400">{event.type}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 bg-slate-900/80 border border-slate-800 px-2.5 py-1 rounded-lg font-semibold">
                            {event.date} • <span className="text-indigo-400 font-bold">{event.time}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed mb-3 font-medium">{event.description}</p>
                        <div className="text-[10px] text-slate-500 flex items-center space-x-1.5 font-bold uppercase tracking-wider">
                          <Building2 className="h-3.5 w-3.5 text-slate-600" />
                          <span>Venue: <span className="text-slate-300 font-semibold">{event.location}</span></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </main>
        </div>
      )}

      {/* --- RESTORED MODAL 1: REGISTER NEW STARTUP --- */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-[#0f1422] border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/40">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Register Portfolio Company</h3>
              <button onClick={() => setIsRegisterModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateStartup} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Company Name</label>
                <input 
                  type="text" required
                  placeholder="e.g. EduSphere"
                  value={newStartup.name}
                  onChange={(e) => setNewStartup({...newStartup, name: e.target.value})}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Founder Entity</label>
                  <input 
                    type="text" required
                    placeholder="Primary contact"
                    value={newStartup.founder}
                    onChange={(e) => setNewStartup({...newStartup, founder: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Core Industry</label>
                  <select 
                    value={newStartup.industry}
                    onChange={(e) => setNewStartup({...newStartup, industry: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-400 font-semibold"
                  >
                    <option value="SaaS">SaaS Platform</option>
                    <option value="FinTech">FinTech Ecosystem</option>
                    <option value="DeepTech">DeepTech Matrix</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">One-Line Tagline</label>
                <input 
                  type="text" required
                  placeholder="Core value proposition statement..."
                  value={newStartup.tagline}
                  onChange={(e) => setNewStartup({...newStartup, tagline: e.target.value})}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Funding Requirements (INR)</label>
                <input 
                  type="number" required
                  placeholder="e.g. 15000000"
                  value={newStartup.fundingGoal}
                  onChange={(e) => setNewStartup({...newStartup, fundingGoal: e.target.value})}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Executive Summary Description</label>
                <textarea 
                  rows="3" required
                  placeholder="Provide deep architectural overview..."
                  value={newStartup.description}
                  onChange={(e) => setNewStartup({...newStartup, description: e.target.value})}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg border-t border-indigo-400/20"
              >
                Inject Into Pipeline
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- RESTORED MODAL 2: FULL STARTUP PROFILE COMPREHENSIVE EDITOR --- */}
      {isEditModalOpen && editingStartup && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0f1422] border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl transition-all border-t-4 border-t-indigo-500">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/40">
              <div className="flex items-center space-x-2">
                <Edit3 className="h-4 w-4 text-indigo-400" />
                <h3 className="text-sm font-black text-white uppercase tracking-wider">Modify Profile: {editingStartup.name}</h3>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdits} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Company Name</label>
                  <input 
                    type="text" required
                    value={editingStartup.name}
                    onChange={(e) => setEditingStartup({...editingStartup, name: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Founder / Team Lead</label>
                  <input 
                    type="text" required
                    value={editingStartup.founder}
                    onChange={(e) => setEditingStartup({...editingStartup, founder: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Domain Classification</label>
                  <select 
                    value={editingStartup.industry}
                    onChange={(e) => setEditingStartup({...editingStartup, industry: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-300 font-semibold"
                  >
                    <option value="SaaS">SaaS Platform</option>
                    <option value="FinTech">FinTech Ecosystem</option>
                    <option value="DeepTech">DeepTech Matrix</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1 text-indigo-400">Current Pipeline Stage</label>
                  <select 
                    value={editingStartup.stage}
                    onChange={(e) => setEditingStartup({...editingStartup, stage: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-indigo-500/40 rounded-xl focus:outline-none focus:border-indigo-500 text-indigo-400 font-bold bg-indigo-950/10"
                  >
                    <option value="Ideation">Ideation Phase</option>
                    <option value="MVP Built">MVP Operational</option>
                    <option value="Funding Secured">Funding Secured / Exit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Ecosystem Value Proposition Tagline</label>
                <input 
                  type="text" required
                  value={editingStartup.tagline}
                  onChange={(e) => setEditingStartup({...editingStartup, tagline: e.target.value})}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Funding Target (INR)</label>
                  <input 
                    type="number" required
                    value={editingStartup.fundingGoal}
                    onChange={(e) => setEditingStartup({...editingStartup, fundingGoal: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Capital Infused / Raised (INR)</label>
                  <input 
                    type="number" required
                    value={editingStartup.raised}
                    onChange={(e) => setEditingStartup({...editingStartup, raised: e.target.value})}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-emerald-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Detailed Architectural Summary</label>
                <textarea 
                  rows="4" required
                  value={editingStartup.description}
                  onChange={(e) => setEditingStartup({...editingStartup, description: e.target.value})}
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-300 resize-none leading-relaxed"
                ></textarea>
              </div>

              <div className="flex space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg flex items-center justify-center space-x-1.5 border-t border-indigo-400/20"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Commit Records</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}