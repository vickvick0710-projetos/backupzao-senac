import React, { useState } from 'react';
import { Plus, Search, CheckCircle2, Clock, Trash2, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import { breakdownTaskWithGemini } from '../services/geminiService';

export default function TrackBoard({ tasks, geminiApiKey, onUpdateTask, onAddTask, onDeleteTask, onStartTask }) {
  const [activeTrack, setActiveTrack] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingFeedbackTask, setEditingFeedbackTask] = useState(null);
  const [feedbackInput, setFeedbackInput] = useState('');

  // Estado para quebra com IA
  const [breakingDownTaskId, setBreakingDownTaskId] = useState(null);

  // Notificação de sugestão de documentação (Ponte Código -> Relatório)
  const [docSuggestion, setDocSuggestion] = useState(null);

  // Formulário de nova tarefa
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newChapter, setNewChapter] = useState('');
  const [newTrack, setNewTrack] = useState('ACADEMIC');
  const [newMinutes, setNewMinutes] = useState(45);

  const statusConfig = {
    TODO: { label: 'Pendente', bg: 'bg-slate-800', text: 'text-slate-400', border: 'border-slate-700' },
    DOING: { label: 'Em Andamento', bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/30' },
    REVIEW: { label: 'Com Orientador', bg: 'bg-purple-500/10', text: 'text-purple-300', border: 'border-purple-500/30' },
    CHANGES_REQUESTED: { label: 'Ajustes Solicitados', bg: 'bg-red-500/10', text: 'text-red-300', border: 'border-red-500/30' },
    DONE: { label: 'Aprovado / Feito', bg: 'bg-emerald-500/10', text: 'text-emerald-300', border: 'border-emerald-500/30' },
  };

  const filteredTasks = tasks.filter(task => {
    if (activeTrack !== 'ALL' && task.track !== activeTrack) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        task.description?.toLowerCase().includes(q) ||
        task.chapter?.toLowerCase().includes(q) ||
        task.advisorFeedback?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddTask({
      id: 'task-' + Date.now(),
      track: newTrack,
      chapter: newChapter.trim() || (newTrack === 'ACADEMIC' ? 'Geral' : 'Dev'),
      title: newTitle.trim(),
      description: newDesc.trim() || '',
      estimatedMinutes: Number(newMinutes) || 45,
      status: 'TODO',
      advisorFeedback: ''
    });

    setNewTitle('');
    setNewDesc('');
    setNewChapter('');
    setShowAddModal(false);
  };

  const handleStatusChange = (task, newStatus) => {
    if (newStatus === 'CHANGES_REQUESTED' && !task.advisorFeedback) {
      setEditingFeedbackTask(task);
      setFeedbackInput('');
    } else {
      onUpdateTask({ ...task, status: newStatus });

      // PONTE CÓDIGO -> RELATÓRIO: Se concluiu tarefa prática, sugerir documentar
      if (newStatus === 'DONE' && task.track === 'PRACTICAL') {
        setDocSuggestion({
          originTitle: task.title,
          suggestedTitle: `Documentar no Relatório: ${task.title}`,
          suggestedChapter: task.chapter ? `Cap. ${task.chapter}` : 'Seção 3.0'
        });
      }
    }
  };

  // Aceitar criação da tarefa de documentação
  const handleAcceptDocSuggestion = () => {
    if (!docSuggestion) return;
    onAddTask({
      id: 'task-' + Date.now(),
      track: 'ACADEMIC',
      chapter: docSuggestion.suggestedChapter,
      title: docSuggestion.suggestedTitle,
      description: `Inserir descrição técnica e evidências de: ${docSuggestion.originTitle}.`,
      estimatedMinutes: 30,
      status: 'TODO',
      advisorFeedback: ''
    });
    setDocSuggestion(null);
  };

  // QUEBRAR TAREFA EM 15 MIN (Gemini ou Local)
  const handleBreakdownTask = async (task) => {
    setBreakingDownTaskId(task.id);
    try {
      if (geminiApiKey) {
        const result = await breakdownTaskWithGemini(geminiApiKey, task);
        if (result?.steps && Array.isArray(result.steps)) {
          result.steps.forEach((step, idx) => {
            onAddTask({
              id: `sub-${task.id}-${Date.now()}-${idx}`,
              track: task.track,
              chapter: task.chapter,
              title: step.title,
              description: `Micro-passo de 15m para: "${task.title}"`,
              estimatedMinutes: step.minutes || 15,
              status: 'TODO',
              advisorFeedback: ''
            });
          });
          alert(`Tarefa dividida em ${result.steps.length} micro-passos com Gemini!`);
          return;
        }
      }

      // Fallback local instantâneo
      onAddTask({
        id: `sub-${task.id}-${Date.now()}-1`,
        track: task.track,
        chapter: task.chapter,
        title: `1/3 Início rápido: ${task.title}`,
        description: `Rascunho e primeiros pontos de: ${task.title}`,
        estimatedMinutes: 15,
        status: 'TODO',
        advisorFeedback: ''
      });
      onAddTask({
        id: `sub-${task.id}-${Date.now()}-2`,
        track: task.track,
        chapter: task.chapter,
        title: `2/3 Desenvolvimento core: ${task.title}`,
        description: `Aprofundamento de: ${task.title}`,
        estimatedMinutes: 15,
        status: 'TODO',
        advisorFeedback: ''
      });
      onAddTask({
        id: `sub-${task.id}-${Date.now()}-3`,
        track: task.track,
        chapter: task.chapter,
        title: `3/3 Revisão: ${task.title}`,
        description: `Revisão e acabamento final de: ${task.title}`,
        estimatedMinutes: Math.max(15, task.estimatedMinutes - 30),
        status: 'TODO',
        advisorFeedback: ''
      });
      alert('Tarefa dividida em 3 micro-passos de 15 min!');
    } catch (err) {
      console.error(err);
      alert('Erro ao dividir tarefa.');
    } finally {
      setBreakingDownTaskId(null);
    }
  };

  const handleSaveFeedback = (e) => {
    e.preventDefault();
    if (editingFeedbackTask) {
      onUpdateTask({
        ...editingFeedbackTask,
        status: 'CHANGES_REQUESTED',
        advisorFeedback: feedbackInput.trim()
      });
      setEditingFeedbackTask(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Toast / Alerta de Sugestão de Documentação (Ponte Código -> Relatório) */}
      {docSuggestion && (
        <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-900 border border-emerald-500/40 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xl animate-in slide-in-from-top duration-200">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="w-4 h-4" /> Tarefa de Desenvolvimento Concluída!
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Deseja criar a micro-tarefa correspondente na monografia: <strong className="text-white">"{docSuggestion.suggestedTitle}"</strong>?
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setDocSuggestion(null)}
              className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
            >
              Agora não
            </button>
            <button
              onClick={handleAcceptDocSuggestion}
              className="px-4 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20"
            >
              Adicionar ao Relatório
            </button>
          </div>
        </div>
      )}

      {/* Filtros e Busca */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs w-full sm:w-auto">
          <button
            onClick={() => setActiveTrack('ALL')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-medium transition ${
              activeTrack === 'ALL' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Todas ({tasks.length})
          </button>
          <button
            onClick={() => setActiveTrack('ACADEMIC')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-medium transition ${
              activeTrack === 'ACADEMIC' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Escrita
          </button>
          <button
            onClick={() => setActiveTrack('PRACTICAL')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-medium transition ${
              activeTrack === 'PRACTICAL' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Prática / MVP
          </button>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition flex-shrink-0"
          >
            <Plus className="w-3.5 h-3.5" /> Nova Tarefa
          </button>
        </div>
      </div>

      {/* Lista de Tarefas */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-12 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800 text-slate-400 text-xs">
          Nenhuma tarefa encontrada.
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredTasks.map((task) => {
            const currentStatus = statusConfig[task.status] || statusConfig.TODO;
            const isBreaking = breakingDownTaskId === task.id;

            return (
              <div
                key={task.id}
                className={`p-3.5 rounded-2xl border transition-all ${
                  task.status === 'DONE'
                    ? 'bg-slate-900/30 border-slate-800/40 opacity-55'
                    : task.status === 'CHANGES_REQUESTED'
                    ? 'bg-red-950/20 border-red-500/30'
                    : 'bg-slate-900/80 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                        task.track === 'ACADEMIC'
                          ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                          : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                      }`}>
                        {task.chapter || (task.track === 'ACADEMIC' ? 'Texto' : 'MVP')}
                      </span>

                      <span className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {task.estimatedMinutes}m
                      </span>

                      {/* Botão de Quebrar em 15m se a tarefa for longa (>=30 min) e pendente */}
                      {task.status !== 'DONE' && task.estimatedMinutes >= 30 && (
                        <button
                          onClick={() => handleBreakdownTask(task)}
                          disabled={isBreaking}
                          className="text-[10px] text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-500/10 hover:bg-indigo-500/20 transition border border-indigo-500/20"
                          title="Dividir esta tarefa em 3 micro-passos de 15 minutos"
                        >
                          <Sparkles className="w-3 h-3" />
                          {isBreaking ? 'Dividindo...' : 'Dividir em 15m'}
                        </button>
                      )}
                    </div>

                    <h4 
                      onClick={() => onStartTask(task)}
                      className={`text-xs sm:text-sm font-medium cursor-pointer hover:text-indigo-300 transition ${
                        task.status === 'DONE' ? 'line-through text-slate-500' : 'text-slate-100'
                      }`}
                    >
                      {task.title}
                    </h4>

                    {task.advisorFeedback && (
                      <div 
                        onClick={() => {
                          setEditingFeedbackTask(task);
                          setFeedbackInput(task.advisorFeedback);
                        }}
                        className="mt-2 bg-slate-950/60 border border-red-500/20 p-2 rounded-xl text-xs text-red-200 cursor-pointer hover:border-red-500/40 transition flex items-start gap-1.5"
                        title="Clique para editar a anotação do orientador"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-red-400 mt-0.5 flex-shrink-0" />
                        <div className="truncate">
                          <strong className="text-red-300">Orientador:</strong> {task.advisorFeedback}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task, e.target.value)}
                      className={`text-[11px] font-semibold rounded-xl px-2.5 py-1.5 border appearance-none cursor-pointer focus:outline-none ${currentStatus.bg} ${currentStatus.text} ${currentStatus.border}`}
                    >
                      <option value="TODO">⚪ Pendente</option>
                      <option value="DOING">🟡 Em Andamento</option>
                      <option value="REVIEW">🟣 Com Orientador</option>
                      <option value="CHANGES_REQUESTED">🔴 Ajustes Solicitados</option>
                      <option value="DONE">🟢 Aprovado / Feito</option>
                    </select>

                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="text-slate-600 hover:text-red-400 p-1.5 transition rounded-lg hover:bg-slate-800"
                      title="Excluir tarefa"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal para Editar Feedback do Orientador */}
      {editingFeedbackTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center gap-2 text-red-400 mb-2">
              <MessageSquare className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">Ajustes do Orientador</h3>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Tarefa: <strong className="text-slate-200">{editingFeedbackTask.title}</strong>
            </p>

            <form onSubmit={handleSaveFeedback} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                  O que o orientador pediu para ajustar?
                </label>
                <textarea
                  required
                  rows={3}
                  value={feedbackInput}
                  onChange={(e) => setFeedbackInput(e.target.value)}
                  placeholder="Ex: Reescrever o parágrafo focando em..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingFeedbackTask(null)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white"
                >
                  Salvar Ajuste
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Nova Tarefa */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl">
            <h3 className="text-base font-bold text-white mb-4">Adicionar Micro-tarefa</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewTrack('ACADEMIC')}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition ${
                    newTrack === 'ACADEMIC' ? 'bg-amber-600/20 border-amber-500 text-amber-200' : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  Escrita / Relatório
                </button>
                <button
                  type="button"
                  onClick={() => setNewTrack('PRACTICAL')}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition ${
                    newTrack === 'PRACTICAL' ? 'bg-emerald-600/20 border-emerald-500 text-emerald-200' : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  Prática / MVP
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Título da Tarefa *</label>
                <input
                  required
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Escrever primeiro parágrafo da introdução"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Capítulo / Módulo</label>
                  <input
                    type="text"
                    value={newChapter}
                    onChange={(e) => setNewChapter(e.target.value)}
                    placeholder="Ex: 1.1 ou Login"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Tempo Estimado</label>
                  <select
                    value={newMinutes}
                    onChange={(e) => setNewMinutes(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                  >
                    <option value={15}>15 minutos</option>
                    <option value={30}>30 minutos</option>
                    <option value={45}>45 minutos</option>
                    <option value={60}>1 hora</option>
                    <option value={120}>2 horas</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Instrução / Detalhes</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Instruções para você começar sem pensar duas vezes..."
                  rows={2}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
