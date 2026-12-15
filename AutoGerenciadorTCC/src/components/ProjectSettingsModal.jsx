import React, { useState } from 'react';
import { X, Key, Trash2, RotateCcw, Check, Sparkles, Calendar, Target } from 'lucide-react';
import { initialProjectData } from '../data/initialData';

export default function ProjectSettingsModal({ project, onClose, onSaveSettings, onResetTasks }) {
  const [title, setTitle] = useState(project.title || '');
  const [targetDate, setTargetDate] = useState(project.targetDate || '2027-03-31');
  const [geminiApiKey, setGeminiApiKey] = useState(project.geminiApiKey || '');

  // Próxima Reunião
  const [meetingTitle, setMeetingTitle] = useState(project.nextMeeting?.title || 'Orientação com Professor');
  const [meetingDate, setMeetingDate] = useState(project.nextMeeting?.date || '');
  const [meetingAgenda, setMeetingAgenda] = useState(project.nextMeeting?.agenda || '');

  // Meta Semanal
  const [weeklyGoalText, setWeeklyGoalText] = useState(project.weeklyGoal?.text || '');
  const [weeklyTargetCount, setWeeklyTargetCount] = useState(project.weeklyGoal?.targetCount || 4);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSettings({
      ...project,
      title: title.trim() || 'Meu TCC',
      targetDate,
      geminiApiKey: geminiApiKey.trim(),
      nextMeeting: {
        title: meetingTitle.trim(),
        date: meetingDate,
        agenda: meetingAgenda.trim()
      },
      weeklyGoal: {
        text: weeklyGoalText.trim(),
        targetCount: Number(weeklyTargetCount) || 4
      }
    });

    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 600);
  };

  const handleWipeToBlank = () => {
    if (confirm("Tem certeza que deseja apagar todas as tarefas e começar com o projeto 100% em branco?")) {
      onResetTasks([]);
      onClose();
    }
  };

  const handleRestoreTemplate = () => {
    if (confirm("Deseja restaurar as tarefas padrão do modelo do IFBA e MVP do NAPI?")) {
      onResetTasks(initialProjectData.tasks);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 shadow-2xl relative">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <h3 className="text-base font-bold text-white">Configurações & Metas</h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-5 py-4">
          {/* 1. Dados Básicos do TCC */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                Título do Seu TCC
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Sistema Web de Gestão Clínica (NAPI)"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 uppercase mb-1">
                Data Limite Final (Depósito)
              </label>
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          {/* 2. Próxima Reunião com Orientador */}
          <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold">
              <Calendar className="w-4 h-4" /> Próxima Reunião de Orientação
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-0.5">Identificação</label>
                <input
                  type="text"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  placeholder="Ex: Orientação com Prof."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-0.5">Data e Horário</label>
                <input
                  type="datetime-local"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase mb-0.5">Pauta / O que apresentar</label>
              <input
                type="text"
                value={meetingAgenda}
                onChange={(e) => setMeetingAgenda(e.target.value)}
                placeholder="Ex: Apresentar a revisão dos 3 objetivos específicos..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          {/* 3. Meta da Semana */}
          <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold">
              <Target className="w-4 h-4" /> Meta da Semana
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase mb-0.5">Objetivo desta semana</label>
              <input
                type="text"
                value={weeklyGoalText}
                onChange={(e) => setWeeklyGoalText(e.target.value)}
                placeholder="Ex: Escrever rascunho da seção 1.1 e prototipar telas"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase mb-0.5">Meta de Micro-tarefas Concluídas</label>
              <input
                type="number"
                min="1"
                max="20"
                value={weeklyTargetCount}
                onChange={(e) => setWeeklyTargetCount(e.target.value)}
                className="w-24 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          {/* 4. IA Gemini */}
          <div className="bg-indigo-950/30 border border-indigo-500/30 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-4 h-4" /> Chave da API do Google Gemini
            </div>
            <input
              type="password"
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
            />
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] text-indigo-400 hover:underline block"
            >
              Criar chave gratuita no Google AI Studio &rarr;
            </a>
          </div>

          {/* 5. Gerenciamento de Dados */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 uppercase">Conteúdo do Projeto</div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={handleWipeToBlank}
                className="flex-1 py-2 px-3 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-medium flex items-center justify-center gap-1.5 transition"
              >
                <Trash2 className="w-3.5 h-3.5" /> Limpar Tudo e Começar em Branco
              </button>
              <button
                type="button"
                onClick={handleRestoreTemplate}
                className="flex-1 py-2 px-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center justify-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Restaurar Modelo do IFBA
              </button>
            </div>
          </div>

          {/* Rodapé */}
          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/30"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" /> Salvo!
                </>
              ) : (
                'Salvar Alterações'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
