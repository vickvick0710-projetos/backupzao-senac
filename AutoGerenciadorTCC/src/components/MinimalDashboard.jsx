import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Clock, Calendar, Target, AlertCircle, RefreshCw, Key, CheckCircle2, MessageSquare, Flame, FileText, ChevronRight } from 'lucide-react';
import { askGeminiForTaskRecommendation, breakdownTaskWithGemini } from '../services/geminiService';

export default function MinimalDashboard({ project, onStartTask, onOpenSettings, onOpenMeeting, onAddTask }) {
  const [selectedMinutes, setSelectedMinutes] = useState(45);
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState(null);
  const [isBreakingDown, setIsBreakingDown] = useState(false);

  const pendingTasks = project.tasks.filter(t => t.status !== 'DONE');

  // Cálculo da Meta Semanal
  const weeklyTarget = project.weeklyGoal?.targetCount || 4;
  const doneCount = project.tasks.filter(t => t.status === 'DONE').length;
  const weeklyProgress = Math.min(weeklyTarget, doneCount);
  const weeklyPercent = Math.round((weeklyProgress / weeklyTarget) * 100);

  // Proximidade da reunião
  const getMeetingProximity = () => {
    if (!project.nextMeeting?.date) return null;
    const meetingTime = new Date(project.nextMeeting.date).getTime();
    const now = new Date().getTime();
    const diffHours = Math.round((meetingTime - now) / (1000 * 60 * 60));
    const diffDays = Math.round(diffHours / 24);

    if (diffHours < 0) return { label: 'Reunião hoje / realizada', urgent: false };
    if (diffHours <= 48) return { label: `Em ${diffHours} horas`, urgent: true };
    return { label: `Em ${diffDays} dias`, urgent: false };
  };

  const meetingProximity = getMeetingProximity();

  // Fallback de recomendação local
  const getLocalRecommendation = (minutes) => {
    if (pendingTasks.length === 0) return null;

    const withFeedback = pendingTasks.find(t => t.status === 'CHANGES_REQUESTED');
    if (withFeedback) {
      return {
        selectedTaskId: withFeedback.id,
        task: withFeedback,
        reason: 'O orientador solicitou ajustes nesta tarefa. Prioridade máxima resolver pendências da banca.',
        microTip: 'Abra a anotação do professor e ajuste diretamente o trecho solicitado.'
      };
    }

    const compatible = pendingTasks.filter(t => t.estimatedMinutes <= minutes + 15);
    const chosen = compatible.length > 0 ? compatible[0] : pendingTasks[0];

    return {
      selectedTaskId: chosen.id,
      task: chosen,
      reason: `Esta micro-tarefa cabe confortavelmente na sua janela de ${minutes} minutos.`,
      microTip: `Abra seu documento/IDE e resolva o primeiro passo sem distrações.`
    };
  };

  const fetchAiRecommendation = async (minutes) => {
    if (!project.geminiApiKey) {
      setAiRecommendation(getLocalRecommendation(minutes));
      return;
    }

    setLoadingAi(true);

    try {
      const result = await askGeminiForTaskRecommendation(project.geminiApiKey, {
        availableMinutes: minutes,
        tasks: project.tasks,
        lastHandover: project.lastHandover,
        projectTitle: project.title,
        nextMeeting: project.nextMeeting,
        weeklyGoal: project.weeklyGoal
      });

      const matched = project.tasks.find(t => t.id === result.selectedTaskId) || pendingTasks[0];

      setAiRecommendation({
        selectedTaskId: matched?.id,
        task: matched,
        reason: result.reason,
        microTip: result.microTip
      });
    } catch (err) {
      console.warn('Erro ao chamar Gemini:', err);
      setAiRecommendation(getLocalRecommendation(minutes));
    } finally {
      setLoadingAi(false);
    }
  };

  useEffect(() => {
    fetchAiRecommendation(selectedMinutes);
  }, [selectedMinutes, project.geminiApiKey, project.tasks]);

  const activeTask = aiRecommendation?.task || pendingTasks[0];

  // Desmembrar a tarefa ativa em 3 micro-passos de 15m
  const handleBreakdownActiveTask = async () => {
    if (!activeTask) return;

    setIsBreakingDown(true);
    try {
      if (project.geminiApiKey) {
        const result = await breakdownTaskWithGemini(project.geminiApiKey, activeTask);
        if (result?.steps && Array.isArray(result.steps)) {
          result.steps.forEach((step, idx) => {
            onAddTask({
              id: `sub-${activeTask.id}-${Date.now()}-${idx}`,
              track: activeTask.track,
              chapter: activeTask.chapter,
              title: step.title,
              description: `Micro-passo de 15m gerado para: "${activeTask.title}"`,
              estimatedMinutes: step.minutes || 15,
              status: 'TODO',
              advisorFeedback: ''
            });
          });
          alert(`Tarefa dividida com Gemini em ${result.steps.length} micro-passos!`);
          return;
        }
      }

      // Fallback local instantâneo (sem chave de API necessária)
      const part1 = {
        id: `sub-${activeTask.id}-${Date.now()}-1`,
        track: activeTask.track,
        chapter: activeTask.chapter,
        title: `1/3 Início rápido: ${activeTask.title}`,
        description: `Rascunho inicial e estruturação dos primeiros tópicos.`,
        estimatedMinutes: 15,
        status: 'TODO',
        advisorFeedback: ''
      };
      const part2 = {
        id: `sub-${activeTask.id}-${Date.now()}-2`,
        track: activeTask.track,
        chapter: activeTask.chapter,
        title: `2/3 Desenvolvimento core: ${activeTask.title}`,
        description: `Aprofundamento do conteúdo principal ou código.`,
        estimatedMinutes: 15,
        status: 'TODO',
        advisorFeedback: ''
      };
      const part3 = {
        id: `sub-${activeTask.id}-${Date.now()}-3`,
        track: activeTask.track,
        chapter: activeTask.chapter,
        title: `3/3 Revisão e acabamento: ${activeTask.title}`,
        description: `Leitura crítica, ajustes finos e validação.`,
        estimatedMinutes: Math.max(15, activeTask.estimatedMinutes - 30),
        status: 'TODO',
        advisorFeedback: ''
      };

      onAddTask(part1);
      onAddTask(part2);
      onAddTask(part3);
      alert('Tarefa desmembrada com sucesso em 3 micro-passos de 15 min!');
    } catch (err) {
      console.error(err);
      alert('Erro ao dividir tarefa.');
    } finally {
      setIsBreakingDown(false);
    }
  };

  const timeOptions = [
    { label: '15 min', minutes: 15 },
    { label: '30 min', minutes: 30 },
    { label: '45 min', minutes: 45 },
    { label: '1 hora', minutes: 60 },
    { label: '2 horas+', minutes: 120 }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-4 py-1">
      {/* 1. Alerta da Reunião com Orientador (Abre a Central da Reunião) */}
      {project.nextMeeting?.date && (
        <div 
          onClick={onOpenMeeting}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
            meetingProximity?.urgent
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-200 hover:border-amber-500/50'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-indigo-500/50'
          }`}
          title="Clique para abrir a Central da Reunião (Pauta, Ata e Horários)"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Calendar className={`w-4 h-4 flex-shrink-0 ${meetingProximity?.urgent ? 'text-amber-400 animate-pulse' : 'text-indigo-400'}`} />
            <div className="text-xs truncate">
              <span className="font-semibold text-white">{project.nextMeeting.title}:</span>{' '}
              <span className="text-slate-400">{project.nextMeeting.agenda || 'Pauta a definir'}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              meetingProximity?.urgent ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'
            }`}>
              {meetingProximity?.label}
            </span>
            <span className="text-[11px] text-indigo-400 font-medium group-hover:translate-x-0.5 transition hidden sm:inline flex items-center">
              Pauta <ChevronRight className="w-3 h-3 ml-0.5 inline" />
            </span>
          </div>
        </div>
      )}

      {/* 2. Meta da Semana & Consistência Sem Culpa */}
      {project.weeklyGoal?.text && (
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-indigo-400 uppercase tracking-wider mb-0.5">
              <Target className="w-3.5 h-3.5" /> Meta Semanal &bull; <span className="text-emerald-400 font-normal">Consistência: 4 dias ativos</span>
            </div>
            <div className="text-xs text-slate-200 font-medium truncate">
              {project.weeklyGoal.text}
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-20 bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${weeklyPercent}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-slate-300">
              {weeklyProgress}/{weeklyTarget}
            </span>
            <button
              onClick={onOpenSettings}
              className="text-[10px] text-slate-500 hover:text-slate-300 underline ml-1"
              title="Ajustar meta da semana se o trabalho estiver puxado"
            >
              Ajustar
            </button>
          </div>
        </div>
      )}

      {/* 3. Seletor de Tempo Livre */}
      <div className="text-center space-y-1 pt-1">
        <h2 className="text-base sm:text-lg font-medium text-slate-200">
          Quanto tempo você tem livre agora?
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1.5">
          {timeOptions.map((opt) => (
            <button
              key={opt.minutes}
              onClick={() => setSelectedMinutes(opt.minutes)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedMinutes === opt.minutes
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 scale-105'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4. O Card Central de Foco */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            {project.geminiApiKey ? 'Sugerido pela IA Gemini' : 'Sugestão Inteligente (Local)'}
          </div>

          <div className="flex items-center gap-2">
            {/* Botão de Quebrar em 15m se for uma tarefa ampla */}
            {activeTask && activeTask.estimatedMinutes >= 30 && (
              <button
                onClick={handleBreakdownActiveTask}
                disabled={isBreakingDown}
                className="text-xs text-indigo-300 hover:text-white bg-indigo-500/15 hover:bg-indigo-500/25 px-2.5 py-1 rounded-lg border border-indigo-500/30 transition flex items-center gap-1"
                title="Dividir esta tarefa em 3 passos menores de 15 minutos"
              >
                <Sparkles className="w-3 h-3 text-indigo-400" />
                {isBreakingDown ? 'Dividindo...' : 'Dividir em 15m'}
              </button>
            )}

            {project.geminiApiKey && (
              <button
                onClick={() => fetchAiRecommendation(selectedMinutes)}
                disabled={loadingAi}
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 transition"
                title="Pedir outra recomendação ao Gemini"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingAi ? 'animate-spin' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Detalhes da Tarefa */}
        {loadingAi ? (
          <div className="py-10 text-center text-slate-400 space-y-2">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-spin mx-auto" />
            <p className="text-xs">O Gemini está selecionando a melhor micro-tarefa...</p>
          </div>
        ) : activeTask ? (
          <div className="space-y-3.5">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <span className="font-medium text-indigo-400">
                  {activeTask.track === 'ACADEMIC' ? 'Trilha Escrita' : 'Trilha Prática'}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> ~{activeTask.estimatedMinutes} min
                </span>
                {activeTask.chapter && (
                  <>
                    <span>&bull;</span>
                    <span>{activeTask.chapter}</span>
                  </>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {activeTask.title}
              </h3>

              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                {activeTask.description}
              </p>
            </div>

            {/* Alerta de Ajustes do Orientador */}
            {activeTask.status === 'CHANGES_REQUESTED' && activeTask.advisorFeedback && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-3 text-xs text-red-200 flex items-start gap-2">
                <MessageSquare className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-red-300">Ajuste Solicitado pelo Orientador:</div>
                  <div className="text-slate-300 mt-0.5 leading-relaxed">{activeTask.advisorFeedback}</div>
                </div>
              </div>
            )}

            {/* Dica da IA */}
            {aiRecommendation?.microTip && (
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3 text-xs text-slate-300">
                <div className="font-semibold text-indigo-300 mb-0.5">Dica para os primeiros 5 minutos:</div>
                <div className="text-slate-400 leading-relaxed">{aiRecommendation.microTip}</div>
              </div>
            )}

            {/* Botão Iniciar Foco */}
            <div className="pt-1">
              <button
                onClick={() => onStartTask(activeTask)}
                className="w-full py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <Play className="w-4 h-4 fill-current" /> Iniciar Foco Agora ({selectedMinutes} min)
              </button>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <p className="text-xs text-slate-200">Nenhuma tarefa pendente.</p>
          </div>
        )}
      </div>

      {/* 5. Retomada de Contexto */}
      {project.lastHandover && (
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-3 text-xs text-slate-400 flex items-start gap-2.5">
          <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
          <div className="min-w-0">
            <span className="text-slate-300 font-medium">Onde você parou: </span>
            <span className="text-slate-400">{project.lastHandover.nextImmediateAction}</span>
          </div>
        </div>
      )}

      {/* Aviso chave do Gemini */}
      {!project.geminiApiKey && (
        <div className="text-center pt-1">
          <button
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-400 transition"
          >
            <Key className="w-3.5 h-3.5" /> Conectar chave gratuita do Gemini para recomendações com IA &rarr;
          </button>
        </div>
      )}
    </div>
  );
}
