import React, { useState } from 'react';
import { Plus, CheckCircle2, Clock, Trash2, BookOpen, Code2, Sparkles, Filter, LayoutGrid, ListFilter, Play, ChevronDown, ChevronRight, CheckSquare } from 'lucide-react';
import { breakdownTaskWithGemini } from '../services/geminiService';

export default function DeliverablesBoard({ deliverables = [], geminiApiKey, onUpdateDeliverables, onStartFocus }) {
  const [filterTrack, setFilterTrack] = useState('ALL');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'kanban'
  const [newTitle, setNewTitle] = useState('');
  const [newTrack, setNewTrack] = useState('ACADEMIC');
  const [newEstimate, setNewEstimate] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [breakingId, setBreakingId] = useState(null);

  // Controle de cards expandidos para ver sub-tarefas
  const [expandedCards, setExpandedCards] = useState({});
  // Input para adicionar nova subtarefa manual
  const [newSubtaskInputs, setNewSubtaskInputs] = useState({});

  const toggleExpand = (id) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Alternar conclusão da entrega inteira
  const handleToggleDone = (id) => {
    const updated = deliverables.map(d => {
      if (d.id === id) {
        const nextDone = !d.isCompleted;
        // Se concluiu a macro, marca todas sub-tarefas como concluídas
        const updatedSubs = (d.subtasks || []).map(s => ({ ...s, isCompleted: nextDone }));
        return { ...d, isCompleted: nextDone, subtasks: updatedSubs };
      }
      return d;
    });
    onUpdateDeliverables(updated);
  };

  // Alternar conclusão de uma subtarefa específica
  const handleToggleSubtask = (parentId, subtaskId) => {
    const updated = deliverables.map(d => {
      if (d.id === parentId) {
        const updatedSubs = (d.subtasks || []).map(s => {
          if (s.id === subtaskId) {
            return { ...s, isCompleted: !s.isCompleted };
          }
          return s;
        });

        // Se todas as sub-tarefas estiverem concluídas, marca a macro como concluída também
        const allDone = updatedSubs.length > 0 && updatedSubs.every(s => s.isCompleted);

        return {
          ...d,
          isCompleted: allDone,
          subtasks: updatedSubs
        };
      }
      return d;
    });
    onUpdateDeliverables(updated);
  };

  // Adicionar uma subtarefa manualmente
  const handleAddSubtask = (parentId) => {
    const text = (newSubtaskInputs[parentId] || '').trim();
    if (!text) return;

    const updated = deliverables.map(d => {
      if (d.id === parentId) {
        const newSub = {
          id: 'sub-' + Date.now(),
          title: text,
          estimate: '30 min',
          isCompleted: false
        };
        return {
          ...d,
          subtasks: [...(d.subtasks || []), newSub]
        };
      }
      return d;
    });

    onUpdateDeliverables(updated);
    setNewSubtaskInputs(prev => ({ ...prev, [parentId]: '' }));
    setExpandedCards(prev => ({ ...prev, [parentId]: true }));
  };

  // Remover uma subtarefa
  const handleDeleteSubtask = (parentId, subtaskId) => {
    const updated = deliverables.map(d => {
      if (d.id === parentId) {
        return {
          ...d,
          subtasks: (d.subtasks || []).filter(s => s.id !== subtaskId)
        };
      }
      return d;
    });
    onUpdateDeliverables(updated);
  };

  // Remover entrega completa
  const handleDelete = (id) => {
    onUpdateDeliverables(deliverables.filter(d => d.id !== id));
  };

  // Adicionar nova entrega (Macro-bloco)
  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem = {
      id: 'deliv-' + Date.now(),
      title: newTitle.trim(),
      track: newTrack,
      estimate: newEstimate.trim() || '45 min',
      isCompleted: false,
      subtasks: []
    };

    onUpdateDeliverables([newItem, ...deliverables]);
    setNewTitle('');
    setNewEstimate('');
    setShowAddForm(false);
  };

  // Destrinchar com IA (Gera partes concretas e adiciona como sub-tarefas DENTRO do bloco)
  const handleBreakdown = async (item) => {
    setBreakingId(item.id);
    try {
      const result = await breakdownTaskWithGemini(geminiApiKey, {
        title: item.title,
        description: `Macro-atividade de TCC estimada em ${item.estimate}`
      });

      if (result?.steps && Array.isArray(result.steps)) {
        const concreteSubtasks = result.steps.map((s, idx) => ({
          id: `sub-${item.id}-${Date.now()}-${idx}`,
          title: s.title,
          estimate: `${s.minutes || 30} min`,
          isCompleted: false
        }));

        const updated = deliverables.map(d => {
          if (d.id === item.id) {
            return {
              ...d,
              subtasks: [...(d.subtasks || []), ...concreteSubtasks]
            };
          }
          return d;
        });

        onUpdateDeliverables(updated);
        setExpandedCards(prev => ({ ...prev, [item.id]: true }));
      }
    } catch (err) {
      console.error(err);
      alert('Erro ao destrinchar a entrega.');
    } finally {
      setBreakingId(null);
    }
  };

  const filtered = deliverables.filter(d => {
    if (filterTrack === 'ALL') return true;
    return d.track === filterTrack;
  });

  const totalDone = deliverables.filter(d => d.isCompleted).length;
  const progressPercent = deliverables.length > 0 ? Math.round((totalDone / deliverables.length) * 100) : 0;
  const totalAcademic = deliverables.filter(d => d.track === 'ACADEMIC').length;
  const doneAcademic = deliverables.filter(d => d.track === 'ACADEMIC' && d.isCompleted).length;
  const totalPractical = deliverables.filter(d => d.track === 'PRACTICAL').length;
  const donePractical = deliverables.filter(d => d.track === 'PRACTICAL' && d.isCompleted).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* PAINEL SUPERIOR ESTILO OMIE: VISÃO GERAL DE ENTREGAS & CONTROLES */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Painel de Entregas & Tarefas
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {deliverables.length} blocos principais
            </span>
          </div>

          <div className="flex items-baseline gap-3">
            <div className="text-3xl font-extrabold text-slate-800 tracking-tight">
              {progressPercent}%
            </div>
            <div className="text-xs text-slate-500">
              {totalDone} de {deliverables.length} entregas concluídas
            </div>
          </div>

          {/* Barra de Progresso Omie */}
          <div className="w-56 bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200 mt-2">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
            <span>Escrita: <strong className="text-slate-700">{doneAcademic}/{totalAcademic}</strong></span>
            <span>•</span>
            <span>Software MVP: <strong className="text-slate-700">{donePractical}/{totalPractical}</strong></span>
          </div>
        </div>

        {/* CONTROLES: FILTROS + ALTERNADOR LISTA/KANBAN + BOTÃO NOVO */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 flex-wrap">
          {/* Alternador de Modo: Lista vs Kanban Funil */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                viewMode === 'list'
                  ? 'bg-white text-slate-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" /> Lista
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                viewMode === 'kanban'
                  ? 'bg-white text-slate-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Funil Kanban
            </button>
          </div>

          {/* Filtros por Trilha */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setFilterTrack('ALL')}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                filterTrack === 'ALL' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFilterTrack('ACADEMIC')}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                filterTrack === 'ACADEMIC' ? 'bg-amber-50 text-amber-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Escrita
            </button>
            <button
              onClick={() => setFilterTrack('PRACTICAL')}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                filterTrack === 'PRACTICAL' ? 'bg-emerald-50 text-emerald-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Prática
            </button>
          </div>

          {/* Botão de Incluir Nova Entrega (Verde Omie) */}
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Nova Atividade
          </button>
        </div>
      </div>

      {/* FORMULÁRIO DE NOVA ATIVIDADE MACRO */}
      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4 animate-in fade-in duration-150">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-600" /> Cadastrar Novo Bloco Grande de Atividade
            </h3>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Cancelar
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Título do Bloco Grande *</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ex: Prototipagem das Telas no Figma ou Redação da Metodologia DSR"
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 transition"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Trilha de Trabalho</label>
              <select
                value={newTrack}
                onChange={(e) => setNewTrack(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 transition"
              >
                <option value="ACADEMIC">Escrita (Relatório / Artigo)</option>
                <option value="PRACTICAL">Prática (Projeto / Desenvolvimento)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Prazo ou Estimativa Global</label>
              <input
                type="text"
                value={newEstimate}
                onChange={(e) => setNewEstimate(e.target.value)}
                placeholder="Ex: 7 dias, 2 semanas, 10 horas"
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl p-2 text-xs text-slate-800 transition"
              />
            </div>

            <button
              type="submit"
              className="mt-5 px-6 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition"
            >
              Salvar Atividade
            </button>
          </div>
        </form>
      )}

      {/* ================= MODO 1: LISTA LIMPA COM BLOCOS E SUB-TAREFAS DESTINCHÁVEIS ================= */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-500 text-xs">
              Nenhuma entrega cadastrada para este filtro. Clique em <strong>"+ Nova Atividade"</strong> acima.
            </div>
          ) : (
            filtered.map((item) => {
              const subtasks = item.subtasks || [];
              const doneSubs = subtasks.filter(s => s.isCompleted).length;
              const hasSubs = subtasks.length > 0;
              const isExpanded = expandedCards[item.id] || false;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all bg-white shadow-sm overflow-hidden ${
                    item.isCompleted
                      ? 'border-slate-200 opacity-65 bg-slate-50/50'
                      : 'border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  {/* CABEÇALHO DO BLOCO PRINCIPAL */}
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                    {/* Checkbox de Conclusão Global */}
                    <button
                      onClick={() => handleToggleDone(item.id)}
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center transition flex-shrink-0 ${
                        item.isCompleted
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 hover:border-emerald-500 text-transparent'
                      }`}
                      title={item.isCompleted ? 'Marcar como pendente' : 'Marcar bloco como 100% concluído'}
                    >
                      <CheckCircle2 className="w-4 h-4 fill-current" />
                    </button>

                    {/* Título e Metadados */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${
                          item.track === 'ACADEMIC'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {item.track === 'ACADEMIC' ? <BookOpen className="w-3 h-3 text-amber-600" /> : <Code2 className="w-3 h-3 text-emerald-600" />}
                          {item.track === 'ACADEMIC' ? 'Escrita' : 'Prática'}
                        </span>

                        <span className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" /> {item.estimate}
                        </span>

                        {/* Badge de Progresso das Subtarefas */}
                        {hasSubs && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                            {doneSubs}/{subtasks.length} sub-tarefas
                          </span>
                        )}

                        {/* Botão de Destrinchar com IA se não estiver concluída */}
                        {!item.isCompleted && (
                          <button
                            onClick={() => handleBreakdown(item)}
                            disabled={breakingId === item.id}
                            className="text-[10px] font-semibold text-indigo-700 hover:text-indigo-900 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition"
                            title="Sugerir telas ou etapas concretas com IA"
                          >
                            <Sparkles className="w-3 h-3 text-indigo-500" />
                            {breakingId === item.id ? 'Destrinchando...' : 'Destrinchar com IA'}
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-sm sm:text-base font-bold ${item.isCompleted ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                          {item.title}
                        </span>
                      </div>
                    </div>

                    {/* Ações Rápidas */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {/* Botão de Expandir / Recolher Sub-tarefas */}
                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition flex items-center gap-1"
                        title="Ver ou adicionar sub-tarefas específicas"
                      >
                        {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        <span className="hidden sm:inline">{hasSubs ? `${subtasks.length} sub-tarefas` : 'Destrinchar'}</span>
                      </button>

                      {!item.isCompleted && (
                        <button
                          onClick={() => onStartFocus({
                            id: item.id,
                            title: item.title,
                            description: `Foco nesta atividade: ${item.title}.`,
                            estimatedMinutes: 30,
                            track: item.track
                          })}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition hidden sm:inline-flex items-center gap-1"
                        >
                          <Play className="w-3 h-3 fill-current" /> Focar (30m)
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition rounded-lg hover:bg-slate-100"
                        title="Excluir entrega"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* ÁREA EXPANDIDA: SUB-TAREFAS CONCRETAS (Telas, Módulos, Seções) */}
                  {isExpanded && (
                    <div className="bg-slate-50/70 border-t border-slate-100 p-4 sm:p-5 space-y-3 animate-in fade-in duration-150">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Sub-tarefas específicas deste bloco ({doneSubs} de {subtasks.length} concluídas)
                        </span>
                        {hasSubs && (
                          <span className="text-[10px] text-slate-400">
                            Faça 1 por vez para manter o ritmo!
                          </span>
                        )}
                      </div>

                      {/* Lista de Subtarefas */}
                      <div className="space-y-2">
                        {subtasks.length === 0 ? (
                          <div className="p-3 text-center text-xs text-slate-400 bg-white rounded-xl border border-dashed border-slate-200">
                            Nenhuma sub-tarefa ainda. Digite abaixo (ex: <em>"Tela Principal"</em>, <em>"Tela Login"</em>) ou clique em <strong>"Destrinchar com IA"</strong>.
                          </div>
                        ) : (
                          subtasks.map((sub) => (
                            <div
                              key={sub.id}
                              className={`p-2.5 sm:p-3 rounded-xl border flex items-center justify-between gap-3 transition ${
                                sub.isCompleted
                                  ? 'bg-white/60 border-slate-200 opacity-60'
                                  : 'bg-white border-slate-200 hover:border-emerald-300 shadow-2xs'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                <button
                                  onClick={() => handleToggleSubtask(item.id, sub.id)}
                                  className={`w-4 h-4 rounded border flex items-center justify-center transition flex-shrink-0 ${
                                    sub.isCompleted
                                      ? 'bg-emerald-600 border-emerald-600 text-white'
                                      : 'border-slate-300 hover:border-emerald-500 text-transparent'
                                  }`}
                                >
                                  <CheckCircle2 className="w-3 h-3 fill-current" />
                                </button>
                                <span className={`text-xs font-semibold truncate ${sub.isCompleted ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                                  {sub.title}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 flex-shrink-0">
                                <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {sub.estimate || '30 min'}
                                </span>

                                {!sub.isCompleted && (
                                  <button
                                    onClick={() => onStartFocus({
                                      id: sub.id,
                                      title: `${item.title}: ${sub.title}`,
                                      description: `Foco na sub-tarefa: ${sub.title}`,
                                      estimatedMinutes: 30,
                                      track: item.track
                                    })}
                                    className="px-2 py-1 rounded text-[10px] font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1"
                                  >
                                    <Play className="w-2.5 h-2.5 fill-current" /> Focar
                                  </button>
                                )}

                                <button
                                  onClick={() => handleDeleteSubtask(item.id, sub.id)}
                                  className="p-1 text-slate-400 hover:text-red-500 transition"
                                  title="Remover subtarefa"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Input Rápido para o Usuário Destrinchar Manualmente */}
                      <div className="pt-2 flex items-center gap-2">
                        <input
                          type="text"
                          value={newSubtaskInputs[item.id] || ''}
                          onChange={(e) => setNewSubtaskInputs({ ...newSubtaskInputs, [item.id]: e.target.value })}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddSubtask(item.id);
                            }
                          }}
                          placeholder="Adicionar sub-tarefa (ex: Tela Principal, Tela Login, Validação)..."
                          className="flex-1 bg-white border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddSubtask(item.id)}
                          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-emerald-700 border border-emerald-300 transition flex items-center gap-1 shadow-2xs"
                        >
                          <Plus className="w-3.5 h-3.5" /> Adicionar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ================= MODO 2: FUNIL KANBAN DE ETAPAS (OMIE STYLE) ================= */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {/* COLUNA 1: PENDENTES / EM ANDAMENTO */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Na Fila / Em Execução
              </span>
              <span className="text-xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                {deliverables.filter(d => !d.isCompleted).length}
              </span>
            </div>

            <div className="space-y-3">
              {deliverables.filter(d => !d.isCompleted).length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 bg-white rounded-xl border border-dashed border-slate-200">
                  Nenhuma entrega pendente! Parabéns!
                </div>
              ) : (
                deliverables.filter(d => !d.isCompleted).map((item) => {
                  const subtasks = item.subtasks || [];
                  const doneSubs = subtasks.filter(s => s.isCompleted).length;

                  return (
                    <div
                      key={item.id}
                      className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs hover:border-emerald-400 hover:shadow-xs transition space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          item.track === 'ACADEMIC'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {item.track === 'ACADEMIC' ? 'Escrita' : 'Prática'}
                        </span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" /> {item.estimate}
                        </span>
                      </div>

                      <div className="text-xs sm:text-sm font-bold text-slate-800">
                        {item.title}
                      </div>

                      {/* Sub-tarefas no Kanban */}
                      {subtasks.length > 0 && (
                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 space-y-1.5">
                          <div className="text-[10px] font-bold text-slate-500 uppercase flex items-center justify-between">
                            <span>Sub-tarefas:</span>
                            <span className="text-emerald-700">{doneSubs}/{subtasks.length}</span>
                          </div>
                          {subtasks.map((sub) => (
                            <div key={sub.id} className="flex items-center gap-2 text-xs">
                              <button
                                onClick={() => handleToggleSubtask(item.id, sub.id)}
                                className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition flex-shrink-0 ${
                                  sub.isCompleted ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'
                                }`}
                              >
                                {sub.isCompleted && <CheckCircle2 className="w-2.5 h-2.5 fill-current" />}
                              </button>
                              <span className={`text-[11px] truncate ${sub.isCompleted ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
                                {sub.title}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                        <button
                          onClick={() => handleBreakdown(item)}
                          disabled={breakingId === item.id}
                          className="text-[10px] text-indigo-700 hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Sparkles className="w-3 h-3 text-indigo-500" />
                          {breakingId === item.id ? 'Destrinchando...' : 'Destrinchar'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => onStartFocus({
                              id: item.id,
                              title: item.title,
                              description: `Foco nesta entrega: ${item.title}.`,
                              estimatedMinutes: 30,
                              track: item.track
                            })}
                            className="px-2.5 py-1 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                          >
                            Focar
                          </button>
                          <button
                            onClick={() => handleToggleDone(item.id)}
                            className="px-2.5 py-1 rounded text-[10px] font-bold bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 transition"
                            title="Marcar como concluída"
                          >
                            Concluir &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* COLUNA 2: CONCLUÍDOS */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Entregas Concluídas
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                {deliverables.filter(d => d.isCompleted).length}
              </span>
            </div>

            <div className="space-y-3">
              {deliverables.filter(d => d.isCompleted).length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 bg-white rounded-xl border border-dashed border-slate-200">
                  Nenhuma entrega concluída ainda.
                </div>
              ) : (
                deliverables.filter(d => d.isCompleted).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 bg-white/80 border border-slate-200 rounded-xl space-y-2 opacity-75"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                        {item.track === 'ACADEMIC' ? 'Escrita' : 'Prática'}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Concluído
                      </span>
                    </div>

                    <div className="text-xs font-medium text-slate-600 line-through">
                      {item.title}
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <button
                        onClick={() => handleToggleDone(item.id)}
                        className="text-[10px] text-slate-500 hover:text-slate-800 underline"
                      >
                        Reabrir entrega
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-slate-400 hover:text-red-500 p-1"
                        title="Excluir"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
