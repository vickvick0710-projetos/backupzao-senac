import React from 'react';
import { Sparkles, SlidersHorizontal, CheckCircle2 } from 'lucide-react';

export default function Header({ project, activeTab, setActiveTab, onOpenSettings }) {
  const totalTasks = project.tasks.length;
  const doneTasks = project.tasks.filter(t => t.status === 'DONE').length;
  const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Título Minimalista */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-semibold text-slate-100 truncate">
              {project.title || 'Meu TCC'}
            </h1>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60 flex-shrink-0">
              {progressPercent}% concluído
            </span>
          </div>
        </div>

        {/* Navegação Limpa + Configurações */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
            <button
              onClick={() => setActiveTab('foco')}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                activeTab === 'foco'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Foco
            </button>
            <button
              onClick={() => setActiveTab('tarefas')}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                activeTab === 'tarefas'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tarefas ({totalTasks})
            </button>
          </div>

          <button
            onClick={onOpenSettings}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-xl transition border border-transparent hover:border-slate-800"
            title="Configurações do Projeto & Chave da IA"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
