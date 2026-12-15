import React from 'react';
import { Play, Calendar, CheckSquare, Clock, Sparkles, BookOpen, Code2, ArrowRight, Target, MessageSquare, Plus, CheckCircle2, Settings, Palette } from 'lucide-react';

export default function OmieDashboard({ project, onNavigate, onStartFocus, onOpenPersonalization }) {
  const { title, targetDate, routineSlots, deliverables, lastHandover } = project;

  // Cálculo de progresso
  const totalDeliverables = deliverables?.length || 0;
  const doneDeliverables = deliverables?.filter(d => d.isCompleted)?.length || 0;
  const progressPercent = totalDeliverables > 0 ? Math.round((doneDeliverables / totalDeliverables) * 100) : 0;

  const totalWeeklyMinutes = routineSlots?.reduce((acc, s) => acc + s.minutes, 0) || 0;
  const totalWeeklyHours = (totalWeeklyMinutes / 60).toFixed(1);

  // Atalhos Rápidos (Estilo Omie "Meus Atalhos")
  const shortcuts = [
    {
      id: 'focus-30',
      title: 'Foco Rápido (30 min)',
      subtitle: 'Iniciar timer agora',
      icon: Play,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      action: () => onStartFocus({
        id: 'quick-focus',
        title: lastHandover?.taskTitle || 'Sessão de Foco no TCC',
        description: lastHandover?.nextImmediateAction || 'Foco no próximo passo.',
        estimatedMinutes: 30,
        track: 'ACADEMIC'
      })
    },
    {
      id: 'cronograma',
      title: 'Ver Cronograma',
      subtitle: 'Semanal & Mensal',
      icon: Calendar,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      action: () => onNavigate('cronograma')
    },
    {
      id: 'entregas',
      title: 'Minhas Entregas',
      subtitle: `${totalDeliverables} itens cadastrados`,
      icon: CheckSquare,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
      action: () => onNavigate('entregas')
    },
    {
      id: 'rotina',
      title: 'Grade Semanal',
      subtitle: `${totalWeeklyHours}h livres mapeadas`,
      icon: Clock,
      color: 'text-sky-600 bg-sky-50 border-sky-200',
      action: () => onNavigate('rotina')
    },
    {
      id: 'copiloto',
      title: 'Falar com Copiloto',
      subtitle: 'Tirar dúvidas com IA',
      icon: Sparkles,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
      action: () => onNavigate('copiloto')
    },
    {
      id: 'setup',
      title: 'Editar Meu Setup',
      subtitle: 'Wizard de 3 passos',
      icon: Target,
      color: 'text-slate-600 bg-slate-100 border-slate-200',
      action: () => onNavigate('setup')
    },
    {
      id: 'personalizar',
      title: 'Personalizar',
      subtitle: 'Cores, fases e preferências',
      icon: Palette,
      color: 'text-pink-600 bg-pink-50 border-pink-200',
      action: () => onOpenPersonalization && onOpenPersonalization()
    }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* GRID PRINCIPAL — PAINEL DE CONTROLE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* COLUNA ESQUERDA: "Visão Geral / Progresso do TCC" (O "Saldo em Contas" da Omie) */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Visão Geral do TCC
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Ativo
              </span>
            </div>

            <div className="my-4" style={{ borderColor: customization.accentColor || '#10b981' }}>
              <div className="text-xs text-slate-500 font-medium">Progresso Real Concluído</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight mt-1">
                {progressPercent}%
              </div>
              <div className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                <span>{doneDeliverables} de {totalDeliverables} entregas feitas</span>
                <span className="font-semibold text-emerald-600">Meta: {targetDate || 'A definir'}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-3 border border-slate-200">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span className="flex items-center gap-1.5 font-medium">
                  <BookOpen className="w-3.5 h-3.5 text-amber-500" /> Relatório Técnico
                </span>
                <span className="font-semibold">
                  {deliverables?.filter(d => d.track === 'ACADEMIC' && d.isCompleted).length} / {deliverables?.filter(d => d.track === 'ACADEMIC').length}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span className="flex items-center gap-1.5 font-medium">
                  <Code2 className="w-3.5 h-3.5 text-emerald-500" /> Projeto Prático
                </span>
                <span className="font-semibold">
                  {deliverables?.filter(d => d.track === 'PRACTICAL' && d.isCompleted).length} / {deliverables?.filter(d => d.track === 'PRACTICAL').length}
                </span>
              </div>
            </div>
          </div>

          {/* Card Complementar: Grade Semanal */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Tempo Livre na Semana:</span>
              <span className="text-sm font-bold text-slate-800">{totalWeeklyHours} horas mapeadas</span>
            </div>
            <button
              onClick={() => onNavigate('rotina')}
              className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1 text-xs"
            >
              Grade &rarr;
            </button>
          </div>
        </div>

        {/* COLUNA DIREITA: "Meus Atalhos" (O grid característico da Omie) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Meus Atalhos de Gestão
              </h3>
              <span className="text-[11px] text-slate-400">Ações frequentes do dia</span>
            </div>

            {/* Grid dos Atalhos com Cards Limpos */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {shortcuts.map((sc) => {
                const Icon = sc.icon;
                return (
                  <button
                    key={sc.id}
                    onClick={sc.action}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-emerald-400 hover:shadow-md bg-white text-left transition-all group flex flex-col justify-between min-h-[92px]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`p-1.5 rounded-lg border text-xs ${sc.color}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition">
                        {sc.title}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 truncate">
                        {sc.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PAINEL INFERIOR: "Onde Você Parou" + "Próxima Entrega" */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Bloco 1: Contexto da Última Sessão */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Onde você parou
                  </span>
                  <span className="text-[10px] text-slate-400">{lastHandover?.date || 'Última sessão'}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-800 mt-1 line-clamp-2">
                  {lastHandover?.taskTitle || 'Início do Planejamento'}
                </h4>

                {/* Contexto completo: o que foi feito + próximo passo */}
                {lastHandover?.accomplished && (
                  <div className="mt-2.5 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-0.5">O que foi feito:</span>
                    <p className="text-xs text-slate-600 italic line-clamp-3">{lastHandover.accomplished}</p>
                  </div>
                )}

                <div className="mt-2.5 p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide block mb-0.5">Próximo passo:</span>
                  <p className="text-xs text-emerald-800 font-semibold line-clamp-2">
                    {lastHandover?.nextImmediateAction || 'Pronto para começar sua primeira sessão de foco.'}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">~30 min sugerido</span>
                <button
                  onClick={() => onStartFocus({
                    id: 'focus-resume',
                    title: lastHandover?.taskTitle || 'Retomada de Foco no TCC',
                    description: lastHandover?.nextImmediateAction || 'Foco no próximo passo.',
                    estimatedMinutes: 30,
                    track: 'ACADEMIC'
                  })}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-current" /> Retomar Agora
                </button>
              </div>
            </div>

            {/* Bloco 2: Próxima Entrega Prioritária */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-indigo-600" /> Próxima Entrega
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Fila de Execução
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-800 mt-1 truncate">
                  {deliverables?.find(d => !d.isCompleted)?.title || 'Todas entregas concluídas!'}
                </h4>
                <p className="text-xs text-slate-500 mt-1.5">
                  Estimativa: <strong className="text-slate-700">{deliverables?.find(d => !d.isCompleted)?.estimate || '—'}</strong>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('cronograma')}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900"
                >
                  Ver no Cronograma &rarr;
                </button>
                <button
                  onClick={() => onNavigate('entregas')}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  Ver Lista Completa
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
