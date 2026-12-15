import React, { useState } from 'react';
import { Calendar, Clock, Plus, Trash2, ArrowRight, ArrowLeft, Sparkles, BookOpen, Code2, CheckCircle2 } from 'lucide-react';

export default function SetupWizard({ initialData, onComplete }) {
  const [currentStep, setCurrentStep] = useState(1); // 1: TCC & Prazo | 2: Rotina | 3: Entregas

  // ETAPA 1: Dados do TCC
  const [title, setTitle] = useState(initialData?.title || '');
  const [targetDate, setTargetDate] = useState(initialData?.targetDate || '');
  const [geminiApiKey, setGeminiApiKey] = useState(initialData?.geminiApiKey || '');

  // ETAPA 2: Grade de Rotina Livre (inicia vazia para novo usuário)
  const [routineSlots, setRoutineSlots] = useState(initialData?.routineSlots || []);
  const [newDay, setNewDay] = useState('Segunda-feira');
  const [newRange, setNewRange] = useState('19:00 - 21:00');
  const [newMinutes, setNewMinutes] = useState(45);
  const [newLabel, setNewLabel] = useState('');

  // ETAPA 3: Grandes Entregas / Capítulos (inicia vazia para novo usuário)
  const [deliverables, setDeliverables] = useState(initialData?.deliverables || []);
  const [newDelivTitle, setNewDelivTitle] = useState('');
  const [newDelivTrack, setNewDelivTrack] = useState('ACADEMIC');
  const [newDelivEstimate, setNewDelivEstimate] = useState('');

  // Total de horas semanais
  const totalWeeklyMinutes = routineSlots.reduce((acc, slot) => acc + slot.minutes, 0);
  const totalWeeklyHours = (totalWeeklyMinutes / 60).toFixed(1);

  // Adicionar Bloco de Rotina
  const handleAddSlot = (e) => {
    e.preventDefault();
    if (!newRange.trim()) return;

    setRoutineSlots([
      ...routineSlots,
      {
        id: 'slot-' + Date.now(),
        day: newDay,
        timeRange: newRange.trim(),
        minutes: Number(newMinutes) || 45,
        label: newLabel.trim() || 'Horário livre'
      }
    ]);
    setNewLabel('');
  };

  const handleRemoveSlot = (id) => {
    setRoutineSlots(routineSlots.filter(s => s.id !== id));
  };

  // Adicionar Entrega
  const handleAddDeliverable = (e) => {
    e.preventDefault();
    if (!newDelivTitle.trim()) return;

    setDeliverables([
      ...deliverables,
      {
        id: 'deliv-' + Date.now(),
        title: newDelivTitle.trim(),
        track: newDelivTrack,
        estimate: newDelivEstimate.trim() || 'A definir'
      }
    ]);
    setNewDelivTitle('');
    setNewDelivEstimate('');
  };

  const handleRemoveDeliverable = (id) => {
    setDeliverables(deliverables.filter(d => d.id !== id));
  };

  // Finalizar o Wizard e enviar os dados
  const handleFinish = () => {
    if (!title.trim()) {
      alert("Por favor, preencha o título do seu TCC na Etapa 1.");
      setCurrentStep(1);
      return;
    }

    onComplete({
      title: title.trim(),
      targetDate,
      geminiApiKey: geminiApiKey.trim(),
      routineSlots,
      deliverables,
      isConfigured: true
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative">
        {/* CABEÇALHO DO WIZARD NO ESTILO OMIE */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Passo {currentStep} de 3 &bull; Assistente de Configuração
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">
            {currentStep === 1 && "Configure os Parâmetros do seu TCC"}
            {currentStep === 2 && "Sua Rotina Real Disponível"}
            {currentStep === 3 && "Suas Grandes Entregas & Módulos"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
            {currentStep === 1 && "Defina o tema do seu trabalho e a data limite de entrega final."}
            {currentStep === 2 && "Mapeie em quais blocos da semana você realmente tem tempo livre para o TCC."}
            {currentStep === 3 && "Liste os capítulos e módulos que você precisa entregar com a estimativa de tempo."}
          </p>

          {/* Barra de Progresso Omie em 3 Etapas */}
          <div className="flex items-center justify-center gap-2 mt-5 max-w-xs mx-auto">
            <div className={`h-1.5 flex-1 rounded-full transition-all ${currentStep >= 1 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
            <div className={`h-1.5 flex-1 rounded-full transition-all ${currentStep >= 2 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
            <div className={`h-1.5 flex-1 rounded-full transition-all ${currentStep >= 3 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
          </div>
        </div>

        {/* ================= ETAPA 1: TCC & PRAZO ================= */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                1. Título ou Tema do seu TCC *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Sistema Web de Gestão de Atendimentos"
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-3 text-sm text-slate-800 placeholder-slate-400 transition"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                2. Data Limite para Entrega Final *
              </label>
              <input
                type="date"
                required
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-3 text-sm text-slate-800 transition"
              />
            </div>

            <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Chave da API do Google Gemini (Opcional)
              </div>
              <p className="text-[11px] text-slate-500">
                Para que a IA te ajude a fragmentar tarefas em micro-passos e organizar a semana, cole sua chave do Google AI Studio. Você também pode preencher isso mais tarde.
              </p>
              <input
                type="password"
                value={geminiApiKey}
                onChange={(e) => setGeminiApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-800 font-mono mt-1"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (!title.trim()) {
                    alert("Por favor, digite o título ou tema do seu TCC.");
                    return;
                  }
                  setCurrentStep(2);
                }}
                className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2 transition shadow-sm"
              >
                Continuar para Minha Rotina <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= ETAPA 2: ROTINA LIVRE ================= */}
        {currentStep === 2 && (
          <div className="space-y-5">
            {/* Resumo de horas mapeadas */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500">Dedicação Livre Mapeada:</span>
                <div className="text-lg font-bold text-slate-800">
                  {totalWeeklyHours} horas <span className="text-xs font-normal text-slate-500">/ semana</span>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                {routineSlots.length} blocos ativos
              </span>
            </div>

            {/* Lista dos blocos cadastrados */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {routineSlots.length === 0 ? (
                <div className="p-4 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-center text-xs text-slate-500">
                  Nenhum bloco cadastrado ainda. Adicione abaixo seus horários livres da semana!
                </div>
              ) : (
                routineSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="bg-white border border-slate-200 p-3 rounded-xl flex items-center justify-between gap-3 text-xs shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <div>
                        <strong className="text-slate-800">{slot.day}:</strong>{' '}
                        <span className="text-slate-600 font-medium">{slot.timeRange}</span>{' '}
                        <span className="text-slate-400">({slot.minutes} min) &bull; {slot.label}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveSlot(slot.id)}
                      className="text-slate-400 hover:text-red-500 p-1"
                      title="Remover horário"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Formulário para adicionar novo bloco */}
            <form onSubmit={handleAddSlot} className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-2.5">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-emerald-600" /> Adicionar Bloco de Horário Livre:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select
                  value={newDay}
                  onChange={(e) => setNewDay(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800"
                >
                  <option value="Segunda-feira">Segunda-feira</option>
                  <option value="Terça-feira">Terça-feira</option>
                  <option value="Quarta-feira">Quarta-feira</option>
                  <option value="Quinta-feira">Quinta-feira</option>
                  <option value="Sexta-feira">Sexta-feira</option>
                  <option value="Sábado">Sábado</option>
                  <option value="Domingo">Domingo</option>
                </select>

                <select
                  value={newRange}
                  onChange={(e) => setNewRange(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800"
                >
                  <option value="06:00 - 07:00">06:00 - 07:00 (Manhã cedo)</option>
                  <option value="07:00 - 08:00">07:00 - 08:00 (Manhã)</option>
                  <option value="08:00 - 10:00">08:00 - 10:00 (Manhã)</option>
                  <option value="10:00 - 12:00">10:00 - 12:00 (Manhã)</option>
                  <option value="12:00 - 13:00">12:00 - 13:00 (Almoço)</option>
                  <option value="12:30 - 13:15">12:30 - 13:15 (Almoço)</option>
                  <option value="13:30 - 15:00">13:30 - 15:00 (Tarde)</option>
                  <option value="15:00 - 17:00">15:00 - 17:00 (Tarde)</option>
                  <option value="18:00 - 19:00">18:00 - 19:00 (Início da noite)</option>
                  <option value="19:00 - 21:00">19:00 - 21:00 (Noite)</option>
                  <option value="19:00 - 23:00">19:00 - 23:00 (Noite livre)</option>
                  <option value="21:30 - 22:30">21:30 - 22:30 (Pós-aula)</option>
                  <option value="22:00 - 23:30">22:00 - 23:30 (Noite tarde)</option>
                  <option value="14:00 - 18:00">14:00 - 18:00 (Tarde de Sprint)</option>
                </select>

                <select
                  value={newMinutes}
                  onChange={(e) => setNewMinutes(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800"
                >
                  <option value={30}>30 min</option>
                  <option value={45}>45 min (Almoço)</option>
                  <option value={60}>1 hora</option>
                  <option value={90}>1h30</option>
                  <option value={120}>2 horas</option>
                  <option value={240}>4 horas (Noite livre)</option>
                </select>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="Identificação (ex: Almoço no trabalho, Noite sem aula)"
                  className="flex-1 bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800 placeholder-slate-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-emerald-700 border border-emerald-300"
                >
                  Adicionar
                </button>
              </div>
            </form>

            <div className="pt-3 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Voltar
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2 transition shadow-sm"
              >
                Continuar para Entregas <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= ETAPA 3: GRANDES ENTREGAS ================= */}
        {currentStep === 3 && (
          <div className="space-y-5">
            <p className="text-xs text-slate-500">
              Coloque as grandes entregas que você tem pela frente e quanto tempo estima para cada uma (ex: 7 dias, 10 horas). A IA vai te ajudar a fragmentá-las depois.
            </p>

            {/* Lista de Entregas Cadastradas */}
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {deliverables.length === 0 ? (
                <div className="p-4 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-center text-xs text-slate-500">
                  Nenhuma entrega cadastrada ainda. Adicione abaixo as entregas ou capítulos planejados!
                </div>
              ) : (
                deliverables.map((d) => (
                  <div
                    key={d.id}
                    className="bg-white border border-slate-200 p-3 rounded-xl flex items-center justify-between gap-3 text-xs shadow-2xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 flex-shrink-0 ${
                        d.track === 'ACADEMIC'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}>
                        {d.track === 'ACADEMIC' ? <BookOpen className="w-3 h-3 text-amber-600" /> : <Code2 className="w-3 h-3 text-emerald-600" />}
                        {d.track === 'ACADEMIC' ? 'Escrita' : 'Prática'}
                      </span>
                      <span className="text-slate-800 font-semibold truncate">{d.title}</span>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        {d.estimate}
                      </span>
                      <button
                        onClick={() => handleRemoveDeliverable(d.id)}
                        className="text-slate-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Adicionar Nova Entrega */}
            <form onSubmit={handleAddDeliverable} className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl space-y-2.5">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-emerald-600" /> Cadastrar Nova Entrega / Capítulo:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={newDelivTitle}
                  onChange={(e) => setNewDelivTitle(e.target.value)}
                  placeholder="Nome da entrega (ex: Telas no Figma)"
                  className="sm:col-span-2 bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800 placeholder-slate-400"
                />

                <select
                  value={newDelivTrack}
                  onChange={(e) => setNewDelivTrack(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800"
                >
                  <option value="ACADEMIC">Escrita (Relatório / Artigo)</option>
                  <option value="PRACTICAL">Prática (Software / MVP)</option>
                </select>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newDelivEstimate}
                  onChange={(e) => setNewDelivEstimate(e.target.value)}
                  placeholder="Prazo ou tempo estimado (ex: 7 dias ou 10 horas)"
                  className="flex-1 bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800 placeholder-slate-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-emerald-700 border border-emerald-300"
                >
                  Adicionar
                </button>
              </div>
            </form>

            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Voltar
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2 transition shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" /> Concluir e Salvar Meu TCC
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
