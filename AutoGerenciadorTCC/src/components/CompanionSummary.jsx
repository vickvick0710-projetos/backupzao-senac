import React from 'react';
import { Calendar, Clock, BookOpen, Code2, Play, CheckCircle2, Target, Sparkles } from 'lucide-react';

export default function CompanionSummary({ project, onStartFocus, onEditSetup }) {
  const { title, targetDate, routineSlots, deliverables, lastHandover } = project;

  const totalWeeklyMinutes = routineSlots?.reduce((acc, slot) => acc + slot.minutes, 0) || 0;
  const totalWeeklyHours = (totalWeeklyMinutes / 60).toFixed(1);

  return (
    <div className="space-y-4">
      {/* Card 1: Onde Parei (Retomada de Contexto) */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" /> Onde você parou
          </span>
          <span className="text-[10px] text-slate-500">Última sessão</span>
        </div>

        <p className="text-xs text-white font-medium leading-relaxed">
          {lastHandover?.nextImmediateAction || 'Você acabou de concluir o seu planejamento inicial no Wizard!'}
        </p>

        <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" /> ~30 min sugerido
          </span>
          <button
            onClick={() => onStartFocus({
              id: 'focus-resume',
              title: lastHandover?.taskTitle || 'Retomada de Foco no TCC',
              description: lastHandover?.nextImmediateAction || 'Avançar na primeira entrega cadastrada.',
              estimatedMinutes: 30,
              track: 'ACADEMIC'
            })}
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition"
          >
            <Play className="w-3 h-3 fill-current" /> Iniciar Foco &rarr;
          </button>
        </div>
      </div>

      {/* Card 2: Suas Entregas Cadastradas */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-indigo-400" /> Suas Grandes Entregas ({deliverables?.length || 0})
          </h3>
          <button
            onClick={onEditSetup}
            className="text-[10px] text-slate-500 hover:text-indigo-400 underline"
          >
            Editar no Wizard
          </button>
        </div>

        <div className="space-y-2">
          {deliverables?.map((d) => (
            <div
              key={d.id}
              className="bg-slate-950/60 border border-slate-800/80 p-3 rounded-2xl flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className={`p-1 rounded text-[10px] flex-shrink-0 ${
                  d.track === 'ACADEMIC' ? 'text-amber-400 bg-amber-500/10' : 'text-emerald-400 bg-emerald-500/10'
                }`}>
                  {d.track === 'ACADEMIC' ? <BookOpen className="w-3 h-3" /> : <Code2 className="w-3 h-3" />}
                </span>
                <span className="text-xs text-white font-medium truncate">{d.title}</span>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 flex-shrink-0">
                {d.estimate}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Card 3: Grade Semanal Ativa */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-4 flex items-center justify-between text-xs text-slate-400">
        <div>
          <span className="text-[10px] uppercase font-semibold text-slate-500 block">Sua Grade Semanal:</span>
          <span className="font-bold text-slate-200">{totalWeeklyHours} horas mapeadas</span> ({routineSlots?.length || 0} blocos)
        </div>
        <button
          onClick={onEditSetup}
          className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium"
        >
          Ajustar &rarr;
        </button>
      </div>
    </div>
  );
}
