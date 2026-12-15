import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, CheckCircle, Clock, BookOpen, Code2, Sparkles, Zap, X } from 'lucide-react';
import { generateHandoverWithGemini } from '../services/geminiService';

export default function FocusModal({ task, geminiApiKey, onClose, onSaveHandover }) {
  const [secondsLeft, setSecondsLeft] = useState(task.estimatedMinutes * 60);
  // Usa o timer padrão da customização se o task não tiver estimatedMinutes definido
  const defaultMinutes = focusTimerDefault || 30;
  const [isActive, setIsActive] = useState(true);
  const [showHandoverForm, setShowHandoverForm] = useState(false);

  // Modo de Handover: 'quick' (1 campo rápido) vs 'detailed' (2 campos)
  const [isQuickMode, setIsQuickMode] = useState(true);
  const [quickInput, setQuickInput] = useState('');
  const [accomplished, setAccomplished] = useState('');
  const [nextImmediateAction, setNextImmediateAction] = useState('');
  const [markAsDone, setMarkAsDone] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => setSecondsLeft(prev => prev - 1), 1000);
    } else if (secondsLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleFinishClick = (isCompleted = false) => {
    setMarkAsDone(isCompleted);
    setIsActive(false);
    setShowHandoverForm(true);
  };

  // Estruturar com IA o texto rápido
  const handleAiStructure = async () => {
    if (!quickInput.trim()) return;
    if (!geminiApiKey) {
      alert("Configure sua chave da API do Gemini nas Configurações para usar a IA!");
      return;
    }

    setAiLoading(true);
    try {
      const structured = await generateHandoverWithGemini(geminiApiKey, quickInput, task.title);
      setAccomplished(structured.accomplished);
      setNextImmediateAction(structured.nextImmediateAction);
      setIsQuickMode(false);
    } catch (err) {
      console.error(err);
      alert("Não foi possível conectar ao Gemini. Você pode preencher manualmente.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    let finalAccomplished = accomplished.trim();
    let finalNext = nextImmediateAction.trim();

    if (isQuickMode && quickInput.trim()) {
      finalAccomplished = quickInput.trim();
      finalNext = 'Continuar o desenvolvimento a partir de onde parou.';
    }

    if (!finalNext) {
      finalNext = 'Retomar esta tarefa no próximo bloco livre.';
    }

    onSaveHandover({
      taskId: task.id,
      taskTitle: task.title,
      date: 'Hoje agora há pouco',
      accomplished: finalAccomplished || 'Sessão de foco dedicada a este item.',
      nextImmediateAction: finalNext,
      estimatedMinutes: Math.max(15, Math.round(task.estimatedMinutes / 2)),
      isCompleted: markAsDone
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white border border-slate-200 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative text-slate-800">
        {/* Botão de Fechar no Canto */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition"
          title="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {!showHandoverForm ? (
          /* ================= FASE 1: CRONÔMETRO ESTILO OMIE ================= */
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
              {task.track === 'ACADEMIC' ? (
                <>
                  <BookOpen className="w-3.5 h-3.5 text-amber-600" /> Relatório / Monografia (Escrita)
                </>
              ) : (
                <>
                  <Code2 className="w-3.5 h-3.5 text-emerald-600" /> Projeto Prático (Desenvolvimento)
                </>
              )}
            </div>

            <h2 className="text-xl font-extrabold text-slate-800 mb-1">{task.title}</h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
              {task.description || 'Foco concentrado nesta entrega.'}
            </p>

            {/* Display do Timer */}
            <div className="my-6 p-6 bg-slate-50 rounded-2xl border border-slate-200 inline-block w-full max-w-xs mx-auto">
              <div className="text-5xl sm:text-6xl font-mono font-black tracking-tight text-slate-800">
                {formatTime(secondsLeft)}
              </div>
              <div className="text-xs font-semibold text-slate-400 mt-2">
                Meta do bloco: {task.estimatedMinutes || focusTimerDefault || 30} minutos
              </div>
            </div>

            {/* Controles do Timer */}
            <div className="flex items-center justify-center gap-2.5 flex-wrap">
              <button
                onClick={() => setIsActive(!isActive)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-sm ${
                  isActive
                    ? 'bg-amber-500 hover:bg-amber-600 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                {isActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                {isActive ? 'Pausar Timer' : 'Continuar Foco'}
              </button>

              <button
                onClick={() => handleFinishClick(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition"
              >
                <Square className="w-3.5 h-3.5" /> Salvar & Parar
              </button>

              <button
                onClick={() => handleFinishClick(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition"
              >
                <CheckCircle className="w-3.5 h-3.5" /> Concluir Tarefa
              </button>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100">
              <button onClick={onClose} className="text-xs text-slate-400 hover:text-slate-600">
                Fechar sem salvar sessão
              </button>
            </div>
          </div>
        ) : (
          /* ================= FASE 2: RETOMADA DE CONTEXTO (HANDOVER OMIE) ================= */
          <form onSubmit={handleSave}>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                  Salvar Retomada de Contexto
                </h3>
              </div>

              {/* Alternar modo rápido vs detalhado */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg text-[10px] border border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsQuickMode(true)}
                  className={`px-2 py-1 rounded font-bold transition ${
                    isQuickMode ? 'bg-white text-slate-800 shadow-2xs' : 'text-slate-500'
                  }`}
                >
                  ⚡ Rápido (10s)
                </button>
                <button
                  type="button"
                  onClick={() => setIsQuickMode(false)}
                  className={`px-2 py-1 rounded font-bold transition ${
                    !isQuickMode ? 'bg-white text-slate-800 shadow-2xs' : 'text-slate-500'
                  }`}
                >
                  Detalhado
                </button>
              </div>
            </div>

            {isQuickMode ? (
              /* MODO RÁPIDO: 1 Campo único ou Estruturar com IA */
              <div className="space-y-3">
                <label className="block text-[11px] font-bold text-slate-600 uppercase">
                  O que você fez agora? (em poucas palavras)
                </label>
                <textarea
                  required
                  rows={3}
                  value={quickInput}
                  onChange={(e) => setQuickInput(e.target.value)}
                  placeholder="Ex: Concluí o diagrama de casos de uso e anotei a dúvida sobre o cadastro de aprendentes..."
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-3 text-xs text-slate-800 placeholder-slate-400 transition"
                />

                {geminiApiKey && quickInput.trim().length > 5 && (
                  <button
                    type="button"
                    onClick={handleAiStructure}
                    disabled={aiLoading}
                    className="w-full py-2 rounded-xl text-xs font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 flex items-center justify-center gap-1.5 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    {aiLoading ? 'Estruturando...' : 'Transformar em Retomada Completa com IA'}
                  </button>
                )}
              </div>
            ) : (
              /* MODO DETALHADO */
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                    1. O que foi feito nesta sessão?
                  </label>
                  <textarea
                    rows={2}
                    value={accomplished}
                    onChange={(e) => setAccomplished(e.target.value)}
                    placeholder="Ex: Escrevi o parágrafo da declaração do problema..."
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-emerald-700 uppercase mb-1">
                    2. Próximo passo imediato para a próxima sessão: *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={nextImmediateAction}
                    onChange={(e) => setNextImmediateAction(e.target.value)}
                    placeholder="Ex: Começar o tópico 1.2 justificando o prontuário web..."
                    className="w-full bg-slate-50 border border-emerald-300 focus:bg-white focus:border-emerald-500 rounded-xl p-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>
            )}

            {/* Checkbox de marcar como feita */}
            <div className="mt-4 bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-2.5">
              <input
                type="checkbox"
                id="modalDoneCheck"
                checked={markAsDone}
                onChange={(e) => setMarkAsDone(e.target.checked)}
                className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
              />
              <label htmlFor="modalDoneCheck" className="text-xs text-slate-700 cursor-pointer">
                Marcar esta entrega como <strong>100% Concluída</strong>
              </label>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowHandoverForm(false)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Voltar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition"
              >
                Salvar no Painel de Controle
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
