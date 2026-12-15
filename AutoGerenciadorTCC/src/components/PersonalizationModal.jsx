import React, { useState, useEffect } from 'react';
import { X, Palette, Calendar, MessageSquare, Settings, Plus, Trash2, Save } from 'lucide-react';

const DEFAULT_PHASES = [];

const DEFAULT_MILESTONES = [];

const DEFAULT_PHRASES = [
  "Cada linha escrita hoje é um passo mais perto da banca! 💪",
  "Você trabalha, estuda e ainda faz TCC. Isso é extraordinário! ⭐",
  "30 minutos de foco hoje valem mais que 3 horas de procrastinação. Vamos!",
  "Não precisa ser perfeito, precisa estar feito. Um passo de cada vez.",
  "Cada entrega concluída é uma vitória real. Celebre o progresso! 🏆",
  "Sua dedicação faz diferença. O resultado vai aparecer! ✨",
];

export function loadCustomization() {
  try {
    const saved = localStorage.getItem('tcc_customization');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        phases: parsed.phases || [],
        milestones: parsed.milestones || [],
        phrases: parsed.phrases || DEFAULT_PHRASES,
        startDate: parsed.startDate || '',
        accentColor: parsed.accentColor || '#10b981',
        userName: parsed.userName || '',
        advisorName: parsed.advisorName || '',
        projectShortTitle: parsed.projectShortTitle || 'TCC',
        focusTimerDefault: parsed.focusTimerDefault || 30,
        showMotivational: parsed.showMotivational ?? true,
        dayOverrides: parsed.dayOverrides || {},
      };
    }
  } catch (e) {}
  return {
    phases: [],
    milestones: [],
    phrases: DEFAULT_PHRASES,
    startDate: '',
    accentColor: '#10b981',
    userName: '',
    advisorName: '',
    projectShortTitle: 'TCC',
    focusTimerDefault: 30,
    showMotivational: true,
    dayOverrides: {},
  };
}

export function saveCustomization(data) {
  localStorage.setItem('tcc_customization', JSON.stringify(data));
}

export default function PersonalizationModal({ isOpen, onClose, customization, onSave, initialTab = 'fases' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [data, setData] = useState(() => ({ ...customization }));

  useEffect(() => {
    if (isOpen) {
      setData({ ...customization });
      setActiveTab(initialTab || 'fases');
    }
  }, [isOpen, customization, initialTab]);

  if (!isOpen) return null;

  const handleSave = () => {
    saveCustomization(data);
    onSave(data);
    onClose();
  };

  const updatePhase = (key, field, value) => {
    setData(prev => ({
      ...prev,
      phases: prev.phases.map(p => p.key === key ? { ...p, [field]: value } : p)
    }));
  };

  const addPhase = () => {
    const nextNum = (data.phases?.length || 0) + 1;
    const newPhase = {
      key: 'FASE_' + Date.now(),
      code: `FASE ${nextNum}`,
      label: 'Nova Fase do TCC',
      color: '#6366f1',
      start: '',
      deadline: '',
    };
    setData(prev => ({
      ...prev,
      phases: [...(prev.phases || []), newPhase]
    }));
  };

  const removePhase = (key) => {
    setData(prev => ({
      ...prev,
      phases: prev.phases.filter(p => p.key !== key)
    }));
  };

  const updateMilestone = (idx, field, value) => {
    setData(prev => ({
      ...prev,
      milestones: prev.milestones.map((m, i) => i === idx ? { ...m, [field]: value } : m)
    }));
  };

  const addMilestone = () => {
    setData(prev => ({
      ...prev,
      milestones: [...prev.milestones, { date: '', label: 'Novo Marco' }]
    }));
  };

  const removeMilestone = (idx) => {
    setData(prev => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== idx)
    }));
  };

  const updatePhrase = (idx, value) => {
    setData(prev => ({
      ...prev,
      phrases: prev.phrases.map((p, i) => i === idx ? value : p)
    }));
  };

  const addPhrase = () => {
    setData(prev => ({ ...prev, phrases: [...prev.phrases, ''] }));
  };

  const removePhrase = (idx) => {
    setData(prev => ({ ...prev, phrases: prev.phrases.filter((_, i) => i !== idx) }));
  };

  const tabs = [
    { id: 'fases', label: 'Fases & Cores', icon: Palette },
    { id: 'marcos', label: 'Marcos & Datas', icon: Calendar },
    { id: 'frases', label: 'Frases Motivacionais', icon: MessageSquare },
    { id: 'geral', label: 'Preferências', icon: Settings },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white border border-slate-200 w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <div>
            <h2 className="text-base font-black text-slate-800">⚙️ Personalizar Meu TCC</h2>
            <p className="text-xs text-slate-500 mt-0.5">Edite cores, marcos, frases e preferências</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-emerald-600 text-emerald-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* TAB: FASES & CORES */}
          {activeTab === 'fases' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-xs text-slate-500">
                  Defina suas próprias fases, cores e datas de início/prazo. Elas aparecem automaticamente no Cronograma!
                </p>
                <button
                  type="button"
                  onClick={addPhase}
                  className="flex items-center gap-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded-xl shadow-xs transition flex-shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Nova Fase
                </button>
              </div>
              {data.phases.map(phase => (
                <div key={phase.key} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={phase.color}
                      onChange={e => updatePhase(phase.key, 'color', e.target.value)}
                      className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer flex-shrink-0"
                      title="Escolher cor"
                    />
                    <input
                      type="text"
                      value={phase.code}
                      onChange={e => updatePhase(phase.key, 'code', e.target.value)}
                      placeholder="FASE"
                      className="w-20 text-[11px] font-bold uppercase bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-700 focus:outline-none focus:border-emerald-400"
                    />
                    <input
                      type="text"
                      value={phase.label}
                      onChange={e => updatePhase(phase.key, 'label', e.target.value)}
                      placeholder="Nome da fase..."
                      className="flex-1 text-xs bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-800 focus:outline-none focus:border-emerald-400"
                    />
                    <button
                      type="button"
                      onClick={() => removePhase(phase.key)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition"
                      title="Excluir fase"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pl-10">
                    <label className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <span className="font-semibold">Início:</span>
                      <input
                        type="date"
                        value={phase.start || ''}
                        onChange={e => updatePhase(phase.key, 'start', e.target.value)}
                        className="flex-1 text-[11px] bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:border-emerald-400"
                      />
                    </label>
                    <label className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <span className="font-semibold">Prazo:</span>
                      <input
                        type="date"
                        value={phase.deadline || ''}
                        onChange={e => updatePhase(phase.key, 'deadline', e.target.value)}
                        className="flex-1 text-[11px] bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:border-emerald-400"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: MARCOS & DATAS */}
          {activeTab === 'marcos' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-slate-500">Datas críticas que aparecem no calendário.</p>
                <button
                  onClick={addMilestone}
                  className="flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 px-2 py-1 rounded-lg hover:bg-emerald-50 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Adicionar
                </button>
              </div>
              {data.milestones.map((m, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <input
                    type="text"
                    value={m.date}
                    onChange={e => updateMilestone(idx, 'date', e.target.value)}
                    placeholder="DD/MM/AAAA"
                    className="w-28 text-xs bg-white border border-slate-200 rounded-lg px-2 py-2 text-slate-800 focus:outline-none focus:border-emerald-400 font-mono"
                  />
                  <input
                    type="text"
                    value={m.label}
                    onChange={e => updateMilestone(idx, 'label', e.target.value)}
                    className="flex-1 text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-emerald-400"
                  />
                  <button
                    onClick={() => removeMilestone(idx)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* TAB: FRASES MOTIVACIONAIS */}
          {activeTab === 'frases' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-slate-500">Frases que aparecem quando você abre o app.</p>
                <button
                  onClick={addPhrase}
                  className="flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 px-2 py-1 rounded-lg hover:bg-emerald-50 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Adicionar
                </button>
              </div>
              {data.phrases.map((phrase, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-lg flex-shrink-0">💬</span>
                  <input
                    type="text"
                    value={phrase}
                    onChange={e => updatePhrase(idx, e.target.value)}
                    className="flex-1 text-xs bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:border-emerald-400"
                    placeholder="Digite uma frase motivacional..."
                  />
                  <button
                    onClick={() => removePhrase(idx)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* TAB: PREFERÊNCIAS GERAIS */}
          {activeTab === 'geral' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">Seu nome de exibição</span>
                  <input
                    type="text"
                    value={data.userName}
                    onChange={e => setData(prev => ({ ...prev, userName: e.target.value }))}
                    placeholder="Ex: Seu nome"
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-400"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">Nome do orientador(a)</span>
                  <input
                    type="text"
                    value={data.advisorName}
                    onChange={e => setData(prev => ({ ...prev, advisorName: e.target.value }))}
                    placeholder="Ex: Prof. Dr. Silva"
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-400"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">Título curto do projeto</span>
                  <input
                    type="text"
                    value={data.projectShortTitle}
                    onChange={e => setData(prev => ({ ...prev, projectShortTitle: e.target.value }))}
                    placeholder="Ex: Meu TCC"
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-400"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">Data de início do TCC</span>
                  <input
                    type="date"
                    value={data.startDate}
                    onChange={e => setData(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-400"
                  />
                  <span className="text-[11px] text-slate-400 mt-1 block">Dias antes desta data ficam cinzas no calendário.</span>
                </label>
                <label className="block">
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">Timer padrão (minutos)</span>
                  <select
                    value={data.focusTimerDefault}
                    onChange={e => setData(prev => ({ ...prev, focusTimerDefault: Number(e.target.value) }))}
                    className="w-full text-sm bg-white border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-400"
                  >
                    <option value={15}>15 minutos</option>
                    <option value={25}>25 minutos (Pomodoro)</option>
                    <option value={30}>30 minutos</option>
                    <option value={45}>45 minutos</option>
                    <option value={60}>60 minutos</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">Cor de acento principal</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={data.accentColor}
                      onChange={e => setData(prev => ({ ...prev, accentColor: e.target.value }))}
                      className="w-10 h-10 rounded-xl border border-slate-300 cursor-pointer"
                    />
                    <span className="text-xs text-slate-500">Cor dos botões e destaques</span>
                  </div>
                </label>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.showMotivational}
                    onChange={e => setData(prev => ({ ...prev, showMotivational: e.target.checked }))}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Frases motivacionais ao iniciar</span>
                    <span className="text-[11px] text-slate-500">Exibir uma frase inspiradora ao abrir o app</span>
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer com botão Salvar */}
        <div className="p-5 border-t border-slate-200 flex items-center justify-between gap-3">
          <button onClick={onClose} className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition">
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition"
          >
            <Save className="w-4 h-4" />
            Salvar Personalizações
          </button>
        </div>
      </div>
    </div>
  );
}
