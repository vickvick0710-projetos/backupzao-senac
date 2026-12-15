import React, { useState } from 'react';
import { Home, Calendar, CheckSquare, Clock, Settings, Play, ChevronDown, Bell, Search, User, Palette } from 'lucide-react';

export default function Navbar({ project, activeView, setActiveView, onStartFocus, onEditWizard, onOpenPersonalization }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navTabs = [
    { id: 'dashboard', label: 'Visão Geral', icon: Home },
    { id: 'cronograma', label: 'Cronograma', icon: Calendar },
    { id: 'entregas', label: 'Entregas & Tarefas', icon: CheckSquare },
    { id: 'rotina', label: 'Grade Semanal', icon: Clock },
  ];

  const currentTab = navTabs.find(t => t.id === activeView) || navTabs[0];

  return (
    <div className="sticky top-0 z-40 shadow-xs">
      {/* 1. TOP BAR ESCURA (Estilo Omie ERP) */}
      <div className="bg-slate-900 border-b border-slate-800 text-white px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo e Nome do TCC */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 font-bold tracking-tight text-white text-sm">
              <span className="text-emerald-400 font-extrabold text-base">auto</span>TCC
              <span className="text-slate-500 font-normal">|</span>
              <span className="text-xs text-slate-300 font-medium truncate max-w-[200px] sm:max-w-md">
                {project.title || 'Meu TCC em ADS'}
              </span>
            </div>
          </div>

          {/* Lado Direito: Prazo, Notificações e Perfil */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/80">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              Meta: <strong className="text-white font-semibold">{project.targetDate}</strong>
            </span>

            <button
              onClick={onOpenPersonalization}
              className="p-1.5 text-slate-400 hover:text-emerald-400 rounded-lg hover:bg-slate-800 transition"
              title="Personalizar Cores, Fases e Frases"
            >
              <Palette className="w-4 h-4" />
            </button>

            <button
              onClick={onEditWizard}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              title="Configurações do TCC (Setup)"
            >
              <Settings className="w-4 h-4" />
            </button>

            <div className="w-7 h-7 rounded-full bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-bold text-xs">
              A
            </div>
          </div>
        </div>
      </div>

      {/* 2. SUB-HEADER BRANCO (Breadcrumbs + Menu em Abas + Botão Verde "+ Iniciar Foco") */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Menu de Abas (Estilo Omie Tabs) */}
          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeView === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveView(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-slate-100 text-emerald-700 shadow-2xs border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Botão de Ação Primário Verde (Estilo Omie "+ Incluir v") */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={() => onStartFocus({
                id: 'focus-quick',
                title: 'Sessão de Foco no TCC',
                description: 'Trabalho concentrado no próximo passo imediato.',
                estimatedMinutes: 30,
                track: 'ACADEMIC'
              })}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm shadow-emerald-600/20 transition flex items-center gap-1.5 active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> + Iniciar Foco (30m)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
