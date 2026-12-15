import React, { useState } from 'react';
import { X, Calendar, Copy, Check, Sparkles, MessageSquare, Plus, FileText, Send } from 'lucide-react';
import { generateMeetingAgenda } from '../services/geminiService';

export default function MeetingModal({ project, onClose, onSaveMeeting, onAddQuickTask }) {
  const [activeTab, setActiveTab] = useState('pauta'); // 'pauta' | 'ata' | 'agendar'

  // Pauta
  const [agendaText, setAgendaText] = useState('');
  const [loadingAgenda, setLoadingAgenda] = useState(false);
  const [copied, setCopied] = useState(false);

  // Ata / Anotação do Orientador
  const [meetingNotes, setMeetingNotes] = useState('');
  const [taskChapter, setTaskChapter] = useState('Pré-Projeto');

  // Agendamento
  const [title, setTitle] = useState(project.nextMeeting?.title || 'Orientação com Professor');
  const [date, setDate] = useState(project.nextMeeting?.date || '');
  const [agenda, setAgenda] = useState(project.nextMeeting?.agenda || '');

  // Gerar pauta
  const handleGenerateAgenda = async () => {
    setLoadingAgenda(true);
    try {
      const text = await generateMeetingAgenda(project.geminiApiKey, {
        tasks: project.tasks,
        weeklyGoal: project.weeklyGoal,
        meetingAgenda: project.nextMeeting?.agenda,
        studentName: 'Anna'
      });
      setAgendaText(text);
    } catch (err) {
      console.error(err);
      alert('Erro ao gerar pauta.');
    } finally {
      setLoadingAgenda(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(agendaText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Transformar anotação em tarefa com status CHANGES_REQUESTED
  const handleCreateTaskFromNotes = (e) => {
    e.preventDefault();
    if (!meetingNotes.trim()) return;

    onAddQuickTask({
      id: 'task-' + Date.now(),
      track: 'ACADEMIC',
      chapter: taskChapter || 'Reunião',
      title: 'Ajuste: ' + meetingNotes.slice(0, 45) + (meetingNotes.length > 45 ? '...' : ''),
      description: 'Ajuste solicitado pelo orientador durante a reunião.',
      estimatedMinutes: 45,
      status: 'CHANGES_REQUESTED',
      advisorFeedback: meetingNotes.trim()
    });

    setMeetingNotes('');
    alert('Anotação convertida em tarefa com status "Ajustes Solicitados"!');
    onClose();
  };

  const handleSaveSchedule = (e) => {
    e.preventDefault();
    onSaveMeeting({
      title: title.trim(),
      date,
      agenda: agenda.trim()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            <h3 className="text-base font-bold text-white">Central da Reunião de Orientação</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Abas da Central */}
        <div className="flex gap-1 bg-slate-950 p-1 rounded-xl text-xs my-4 border border-slate-800">
          <button
            onClick={() => setActiveTab('pauta')}
            className={`flex-1 py-1.5 rounded-lg font-medium transition ${activeTab === 'pauta' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            📋 Gerar Pauta
          </button>
          <button
            onClick={() => setActiveTab('ata')}
            className={`flex-1 py-1.5 rounded-lg font-medium transition ${activeTab === 'ata' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            ✍️ Anotar Feedback
          </button>
          <button
            onClick={() => setActiveTab('agendar')}
            className={`flex-1 py-1.5 rounded-lg font-medium transition ${activeTab === 'agendar' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            ⏰ Agendar Data
          </button>
        </div>

        {/* ABA 1: GERAR PAUTA */}
        {activeTab === 'pauta' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-400">
              Gera uma mensagem pronta com o resumo do que você fez na semana para enviar no WhatsApp ou e-mail do orientador.
            </p>

            {!agendaText ? (
              <div className="py-8 text-center bg-slate-950/40 rounded-2xl border border-dashed border-slate-800">
                <button
                  onClick={handleGenerateAgenda}
                  disabled={loadingAgenda}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  {loadingAgenda ? 'Compilando progresso da semana...' : 'Gerar Pauta da Reunião'}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <textarea
                  readOnly
                  rows={8}
                  value={agendaText}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 font-mono leading-relaxed select-all focus:outline-none"
                />
                <div className="flex items-center justify-between">
                  <button
                    onClick={handleGenerateAgenda}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Gerar Novamente
                  </button>
                  <button
                    onClick={handleCopy}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copiado para a Área de Transferência!' : 'Copiar p/ WhatsApp'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ABA 2: ANOTAR FEEDBACK AO VIVO */}
        {activeTab === 'ata' && (
          <form onSubmit={handleCreateTaskFromNotes} className="space-y-3">
            <p className="text-xs text-slate-400">
              O que o professor pediu na reunião? Anote aqui e isso vira automaticamente uma tarefa com status <strong>Ajustes Solicitados</strong>.
            </p>

            <div>
              <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1">
                Capítulo / Assunto
              </label>
              <input
                type="text"
                value={taskChapter}
                onChange={(e) => setTaskChapter(e.target.value)}
                placeholder="Ex: 1.1 Introdução ou Objetivos"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-red-300 uppercase mb-1">
                Anotações e correções solicitadas *
              </label>
              <textarea
                required
                rows={4}
                value={meetingNotes}
                onChange={(e) => setMeetingNotes(e.target.value)}
                placeholder="Ex: Reduzir os objetivos específicos de 5 para 3, focando em diagnóstico, solução e avaliação TAM..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white flex items-center justify-center gap-1.5 transition shadow-lg shadow-red-600/20"
            >
              <Plus className="w-3.5 h-3.5" /> Criar Tarefa de Ajuste Obrigatório
            </button>
          </form>
        )}

        {/* ABA 3: AGENDAR / ALTERAR DATA */}
        {activeTab === 'agendar' && (
          <form onSubmit={handleSaveSchedule} className="space-y-3">
            <div>
              <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1">Nome / Professor</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1">Data e Hora</label>
              <input
                type="datetime-local"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1">Pauta Prevista</label>
              <input
                type="text"
                value={agenda}
                onChange={(e) => setAgenda(e.target.value)}
                placeholder="Ex: Apresentar a revisão dos objetivos..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                Salvar Horário
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
