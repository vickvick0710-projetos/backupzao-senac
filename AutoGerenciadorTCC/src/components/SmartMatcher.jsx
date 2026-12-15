import React, { useState } from 'react';
import { Zap, Clock, BookOpen, Code2, Play, CheckCircle } from 'lucide-react';

export default function SmartMatcher({ tasks, onStartTask }) {
  const [selectedMinutes, setSelectedMinutes] = useState(45);
  const [trackFilter, setTrackFilter] = useState('ALL'); // 'ALL' | 'ACADEMIC' | 'PRACTICAL'

  // Filtrar tarefas pendentes ou em andamento que caibam no tempo selecionado
  const availableTasks = tasks.filter(task => {
    if (task.status === 'DONE') return false;
    if (trackFilter !== 'ALL' && task.track !== trackFilter) return false;
    // Sugere tarefas cujo tempo estimado esteja próximo ou menor que o tempo disponível
    return task.estimatedMinutes <= selectedMinutes + 15;
  }).sort((a, b) => {
    // Dá prioridade para o que já está em 'DOING'
    if (a.status === 'DOING' && b.status !== 'DOING') return -1;
    if (b.status === 'DOING' && a.status !== 'DOING') return 1;
    return a.estimatedMinutes - b.estimatedMinutes;
  });

  const timePockets = [
    { label: '15 min', minutes: 15, hint: 'Micro-leitura' },
    { label: '30 min', minutes: 30, hint: 'Pausa rápida' },
    { label: '45 min', minutes: 45, hint: 'Horário de almoço' },
    { label: '60 min', minutes: 60, hint: '1 hora livre' },
    { label: '90 min', minutes: 90, hint: 'Bloco médio' },
    { label: '4h (240 min)', minutes: 240, hint: 'Sprint livre (ex: Seg/Sáb)' },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" /> O que fazer agora? (Decisão Rápida)
          </h2>
          <p className="text-xs text-slate-400">
            Diga quanto tempo livre você tem neste momento. O sistema filtra as melhores micro-tarefas.
          </p>
        </div>

        {/* Filtro de Trilha */}
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl text-xs">
          <button
            onClick={() => setTrackFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg font-medium transition ${
              trackFilter === 'ALL' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setTrackFilter('ACADEMIC')}
            className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1 ${
              trackFilter === 'ACADEMIC' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Relatório
          </button>
          <button
            onClick={() => setTrackFilter('PRACTICAL')}
            className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1 ${
              trackFilter === 'PRACTICAL' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" /> MVP NAPI
          </button>
        </div>
      </div>

      {/* Seletores de Tempo Disponível */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
        {timePockets.map((pocket) => (
          <button
            key={pocket.minutes}
            onClick={() => setSelectedMinutes(pocket.minutes)}
            className={`p-3 rounded-xl border text-left transition-all ${
              selectedMinutes === pocket.minutes
                ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-500/10'
                : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
            }`}
          >
            <div className="text-base font-bold flex items-center justify-between">
              {pocket.label}
              {selectedMinutes === pocket.minutes && (
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              )}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">{pocket.hint}</div>
          </button>
        ))}
      </div>

      {/* Lista de Tarefas Sugeridas */}
      <div>
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>🎯 {availableTasks.length} tarefas sugeridas para ~{selectedMinutes} minutos:</span>
          <span className="text-[11px] text-slate-500 font-normal">Clique para iniciar o cronômetro</span>
        </div>

        {availableTasks.length === 0 ? (
          <div className="text-center py-8 bg-slate-800/30 rounded-xl border border-dashed border-slate-800">
            <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-60" />
            <p className="text-sm text-slate-300">Nenhuma tarefa pendente cabe nesta janela.</p>
            <p className="text-xs text-slate-500 mt-1">Aumente o tempo selecionado ou adicione novas micro-tarefas.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {availableTasks.slice(0, 4).map((task) => (
              <div
                key={task.id}
                className="group bg-slate-800/70 hover:bg-slate-800 p-4 rounded-xl border border-slate-700/60 hover:border-indigo-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {task.track === 'ACADEMIC' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        <BookOpen className="w-3 h-3" /> Cap. {task.chapter} (Relatório)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        <Code2 className="w-3 h-3" /> MVP {task.chapter} (NAPI)
                      </span>
                    )}

                    {task.status === 'DOING' && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        Em Andamento
                      </span>
                    )}

                    <span className="text-xs text-slate-400 flex items-center gap-1 ml-auto sm:ml-0">
                      <Clock className="w-3 h-3" /> {task.estimatedMinutes} min
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-white group-hover:text-indigo-200 transition">
                    {task.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {task.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 sm:self-center">
                  <button
                    onClick={() => onStartTask(task)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 transition active:scale-95"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Iniciar Sessão
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
