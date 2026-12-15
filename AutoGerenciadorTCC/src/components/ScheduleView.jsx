import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, ChevronRight, ChevronLeft, Plus, Sparkles, BookOpen, Code2, AlertCircle, Info, MapPin, Palette } from 'lucide-react';

export default function ScheduleView({ project, customization, onUpdateDeliverables, onStartFocus, onOpenPersonalization, onUpdateCustomization }) {
  const [viewType, setViewType] = useState('anual');
  const [calendarYear, setCalendarYear] = useState(2026);
  const [selectedDayInfo, setSelectedDayInfo] = useState(null);

  // Data de início do TCC (da customização, se definida)
  const startDateStr = customization?.startDate || '';
  const tccStartDate = startDateStr ? new Date(startDateStr + 'T00:00:00') : null;
  const hasValidStartDate = Boolean(tccStartDate && !isNaN(tccStartDate.getTime()));

  // Data de hoje
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Fases dinâmicas definidas pelo usuário em Personalização
  const userPhases = customization?.phases || [];
  const dayOverrides = customization?.dayOverrides || {};

  const parseDate = (str) => {
    if (!str) return null;
    const d = new Date(str + 'T00:00:00');
    return isNaN(d.getTime()) ? null : d;
  };

  // Detectar fase atual com base nas fases definidas pelo usuário
  const getCurrentPhase = () => {
    if (hasValidStartDate && today < tccStartDate) return null;
    for (const ph of userPhases) {
      const s = parseDate(ph.start);
      const e = parseDate(ph.deadline);
      if (s && e && today >= s && today <= e) {
        return { ...ph, startObj: s, deadlineObj: e };
      }
    }
    return null;
  };
  const currentPhase = getCurrentPhase();

  // Dias da semana
  const daysOfWeek = [
    { key: 'Segunda-feira', label: 'Segunda', short: 'SEG' },
    { key: 'Terça-feira', label: 'Terça', short: 'TER' },
    { key: 'Quarta-feira', label: 'Quarta', short: 'QUA' },
    { key: 'Quinta-feira', label: 'Quinta', short: 'QUI' },
    { key: 'Sexta-feira', label: 'Sexta', short: 'SEX' },
    { key: 'Sábado', label: 'Sábado', short: 'SÁB' },
    { key: 'Domingo', label: 'Domingo', short: 'DOM' },
  ];

  // Distribuir entregas na semana baseada nos rotinaSlots cadastradas
  const getDeliverablesForDay = (dayKey, dayIndex) => {
    const slot = project.routineSlots?.find(s => s.day === dayKey);
    // Atribui entregas aos dias da semana conforme a ordem dos routineSlots
    const assigned = (project.deliverables || []).filter(d => {
      const dDay = d.routineDay || d.day;
      // Se a entrega tem um dia da semana explícito, usa-o; senão, distribuiRound-robin
      if (dDay) return dDay === dayKey;
      // Distribution: espalha deliveries pelos dias que têm horário livre
      const slotsForDay = project.routineSlots?.filter(s => s.day === dayKey);
      return slotsForDay && slotsForDay.length > 0;
    });
    return { slot, assigned };
  };

  // Helper de texto legível sobre cor customizada (contraste automático)
  const getContrastText = (hex) => {
    if (!hex || !hex.startsWith('#') || hex.length < 7) return '#0f172a';
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.6 ? '#0f172a' : '#ffffff';
  };

  const formatDateBR = (val) => {
    if (!val) return null;
    if (val instanceof Date) {
      return isNaN(val.getTime()) ? null : val.toLocaleDateString('pt-BR');
    }
    if (typeof val !== 'string') return String(val);
    const parts = val.split('-');
    if (parts.length !== 3) return val;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  // Converte estimativa de tempo (ex: "7 dias", "2 semanas", "10 horas") em meses aproximados
  const estimateToMonths = (estimate) => {
    if (!estimate) return 0;
    const lower = estimate.toLowerCase();
    // Padrões diretos
    if (lower.includes('mês') || lower.includes('meses')) {
      const num = parseInt(lower);
      return isNaN(num) ? 1 : num;
    }
    if (lower.includes('semana') || lower.includes('semanas')) {
      return 0.25; // 1 semana ≈ 0.25 mês
    }
    if (lower.includes('dia') || lower.includes('dias')) {
      return 1 / 30; // 1 dia ≈ 1/30 mês
    }
    if (lower.includes('hora') || lower.includes('horas')) {
      return 1 / 720; // 1 hora ≈ 1/720 mês (30 dias * 24h)
    }
    // Extrair número de semanas/meses/dias de textos como "7 dias", "2 semanas"
    const match = lower.match(/(\d+)\s*(dia|dias|semana|semanas|mês|meses)/);
    if (match) {
      const value = parseInt(match[1]);
      const unit = match[2];
      if (unit.startsWith('m')) return value;
      if (unit.startsWith('s')) return value * 0.25;
      if (unit.startsWith('d')) return value * (1 / 30);
    }
    return 0;
  };

  // Legenda 100% dinâmica vinda das fases definidas pela aluna
  const legendItems = userPhases.map(ph => ({
    key: ph.key,
    code: ph.code || 'FASE',
    label: ph.label,
    customColor: ph.color || '#cbd5e1',
    deadline: formatDateBR(ph.deadline),
  }));

  // Datas Críticas
  const criticalMilestones = customization?.milestones || [];

  // Salvar atribuição manual de um dia no calendário
  const handleSaveDayOverride = (isoDate, phaseKey, note) => {
    if (!onUpdateCustomization) return;
    const nextOverrides = { ...(customization?.dayOverrides || {}) };
    if (!phaseKey && !note?.trim()) {
      delete nextOverrides[isoDate];
    } else {
      nextOverrides[isoDate] = { phaseKey: phaseKey || '', note: note || '' };
    }
    onUpdateCustomization({
      ...customization,
      dayOverrides: nextOverrides,
    });
  };

  // Helper para gerar os dias de um mês no formato padrão Seg-Dom
  const getMonthDays = (year, monthIndex) => {
    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    const totalDays = lastDay.getDate();

    // 0 = Segunda, 1 = Terça ... 6 = Domingo
    let startingDayOfWeek = firstDay.getDay() - 1;
    if (startingDayOfWeek === -1) startingDayOfWeek = 6;

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({ empty: true });
    }

    for (let day = 1; day <= totalDays; day++) {
      const thisDate = new Date(year, monthIndex, day);
      thisDate.setHours(0, 0, 0, 0);
      const isoDate = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      // Dias antes do início do TCC ficam cinzas
      if (hasValidStartDate && thisDate < tccStartDate) {
        days.push({ day, isoDate, phase: 'BEFORE_START', note: 'Período anterior ao início do TCC', isBeforeStart: true });
        continue;
      }

      const isToday = thisDate.getTime() === today.getTime();
      const override = dayOverrides[isoDate];

      let phaseKey = null;
      let note = '';

      if (override) {
        phaseKey = override.phaseKey || null;
        note = override.note || '';
      } else {
        // Verifica se alguma fase definida pela usuária cobre este dia pelo intervalo [start, deadline]
        for (const ph of userPhases) {
          const s = parseDate(ph.start);
          const e = parseDate(ph.deadline);
          if (s && e && thisDate >= s && thisDate <= e) {
            phaseKey = ph.key;
            note = ph.label;
            break;
          }
        }
      }

      days.push({ day, isoDate, phase: phaseKey, note, isToday });
    }

    return days;
  };

  const monthNames = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {/* Barra de Controle de Visualização do Cronograma (Estilo Omie) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200">
              <CalendarIcon className="w-4 h-4" />
            </span>
            <h2 className="text-base sm:text-lg font-bold text-slate-800">
              Cronograma & Calendário de TCC
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Visualize sua rotina semanal, roteiro mensal e a matriz anual colorida de entregas.
          </p>
        </div>

        {/* Chave Seletora com 3 Abas (Semanal, Mensal, Calendário Anual) */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold overflow-x-auto">
          <button
            onClick={() => setViewType('anual')}
            className={`px-3.5 py-1.5 rounded-lg transition-all whitespace-nowrap ${
              viewType === 'anual'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            📆 Calendário Anual (Matriz Colorida)
          </button>
          <button
            onClick={() => setViewType('semanal')}
            className={`px-3.5 py-1.5 rounded-lg transition-all whitespace-nowrap ${
              viewType === 'semanal'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            📅 Semanal (Horários)
          </button>
          <button
            onClick={() => setViewType('mensal')}
            className={`px-3.5 py-1.5 rounded-lg transition-all whitespace-nowrap ${
              viewType === 'mensal'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            🗓️ Roteiro Mensal
          </button>
        </div>
      </div>

      {/* ================= 1. CALENDÁRIO ANUAL COLORIDO ================= */}
      {viewType === 'anual' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
          {/* Banner de Topo com Título do Curso e Ano */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-blue-700 tracking-tight">
                {calendarYear}
              </span>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-800 uppercase tracking-wide">
                  {project.title || 'CRONOGRAMA DO MEU TCC'}
                </h3>
                <span className="text-xs text-slate-500 font-medium">
                  Cronograma Operacional do TCC &bull; Meta: {project.targetDate || 'A definir'}
                </span>
              </div>
            </div>

            {/* Alternador de Ano */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
              <button
                onClick={() => setCalendarYear(2026)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                  calendarYear === 2026 ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-500'
                }`}
              >
                2026
              </button>
              <button
                onClick={() => setCalendarYear(2027)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                  calendarYear === 2027 ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-500'
                }`}
              >
                2027
              </button>
            </div>
          </div>

          {/* BANNER: FASE ATUAL */}
          {currentPhase && (
            <div className="flex items-center gap-3 p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div className="flex-1">
                <span className="text-xs font-black text-emerald-800 block">
                  📍 Você está aqui: {currentPhase.code} — {currentPhase.label}
                </span>
                <span className="text-[11px] text-emerald-700">
                  Prazo desta fase: <strong>{currentPhase.deadlineObj.toLocaleDateString('pt-BR')}</strong>
                  {' · '}{Math.max(0, Math.ceil((currentPhase.deadlineObj - today) / (1000 * 60 * 60 * 24)))} dias restantes
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-600 text-white flex-shrink-0">
                EM ANDAMENTO
              </span>
            </div>
          )}
          {hasValidStartDate && today < tccStartDate && (
            <div className="flex items-center gap-3 p-3.5 bg-slate-50 border border-slate-300 rounded-2xl">
              <Info className="w-5 h-5 text-slate-500 flex-shrink-0" />
              <span className="text-xs text-slate-600 font-medium">
                O TCC inicia em <strong>{tccStartDate.toLocaleDateString('pt-BR')}</strong>. Os dias antes da data de início aparecem em cinza.
              </span>
            </div>
          )}

          {/* GRID DOS 12 MESES (4 colunas x 3 linhas como na imagem) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {monthNames.map((monthName, mIdx) => {
              const days = getMonthDays(calendarYear, mIdx);
              const isTargetMonth = (calendarYear === 2027 && mIdx === 2) || (calendarYear === 2026 && mIdx === 10);
              const hasToday = days.some(d => d.isToday);

              return (
                <div
                  key={monthName}
                  className={`border rounded-xl p-2.5 bg-white shadow-2xs ${
                    hasToday ? 'border-emerald-500 ring-2 ring-emerald-500/20' :
                    isTargetMonth ? 'border-blue-500 ring-2 ring-blue-500/10' : 'border-slate-200'
                  }`}
                >
                  {/* Cabeçalho do Mês (Azul Escuro como na Imagem) */}
                  <div className={`text-white text-center py-1 rounded-md text-xs font-bold uppercase tracking-wider mb-2 ${
                    hasToday ? 'bg-emerald-600' : 'bg-blue-600'
                  }`}>
                    {monthName}
                    {hasToday && <span className="ml-1">📍</span>}
                  </div>

                  {/* Dias da Semana (S T Q Q S S D) */}
                  <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-1 border-b border-slate-100 pb-1">
                    <span>S</span>
                    <span>T</span>
                    <span>Q</span>
                    <span>Q</span>
                    <span>S</span>
                    <span>S</span>
                    <span>D</span>
                  </div>

                  {/* Dias do Mês com as Cores da Legenda */}
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {days.map((d, dIdx) => {
                      if (d.empty) {
                        return <div key={dIdx} className="h-6" />;
                      }

                      const customPhaseObj = d.phase ? userPhases.find(p => p.key === d.phase) : null;
                      const customBgColor = !d.isBeforeStart && !d.isToday && customPhaseObj?.color ? customPhaseObj.color : null;
                      const customTextColor = customBgColor ? getContrastText(customBgColor) : undefined;

                      const colorClass = d.isBeforeStart
                        ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                        : d.isToday
                        ? 'bg-emerald-700 text-white font-extrabold ring-2 ring-emerald-400 ring-offset-1 rounded z-10 scale-110'
                        : customBgColor
                        ? 'font-bold'
                        : 'text-slate-700 hover:bg-slate-100';

                      return (
                        <button
                          key={dIdx}
                          onClick={() => !d.isBeforeStart && setSelectedDayInfo({
                            day: d.day,
                            month: monthName,
                            year: calendarYear,
                            isoDate: d.isoDate,
                            note: d.note || '',
                            phase: d.phase || ''
                          })}
                          disabled={d.isBeforeStart}
                          style={customBgColor ? { backgroundColor: customBgColor, color: customTextColor } : undefined}
                          className={`h-6 w-full rounded flex items-center justify-center text-[11px] font-medium transition-transform ${
                            d.isBeforeStart ? 'cursor-not-allowed' : 'hover:scale-110 active:scale-95'
                          } ${colorClass}`}
                          title={d.note || `${d.day} de ${monthName} (clique para definir fase)`}
                        >
                          {d.day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Modal / Card de Edição ao Clicar em um Dia */}
          {selectedDayInfo && (
            <div className="p-4 bg-slate-50 border border-slate-300 rounded-2xl space-y-3 text-xs animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <strong className="text-slate-800 text-sm">
                  {selectedDayInfo.day} de {selectedDayInfo.month} de {selectedDayInfo.year}
                </strong>
                <button
                  onClick={() => setSelectedDayInfo(null)}
                  className="text-xs text-slate-500 hover:text-slate-800 underline"
                >
                  Fechar
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select
                  value={selectedDayInfo.phase}
                  onChange={(e) => {
                    const nextPhase = e.target.value;
                    setSelectedDayInfo(prev => ({ ...prev, phase: nextPhase }));
                    handleSaveDayOverride(selectedDayInfo.isoDate, nextPhase, selectedDayInfo.note);
                  }}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                >
                  <option value="">Sem fase definida</option>
                  {userPhases.map(ph => (
                    <option key={ph.key} value={ph.key}>
                      {ph.code} — {ph.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={selectedDayInfo.note}
                  onChange={(e) => setSelectedDayInfo(prev => ({ ...prev, note: e.target.value }))}
                  placeholder="Anotação deste dia (ex: Reunião, Entregar capítulo...)"
                  className="sm:col-span-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleSaveDayOverride(selectedDayInfo.isoDate, selectedDayInfo.phase, selectedDayInfo.note);
                    setSelectedDayInfo(null);
                  }}
                  className="px-4 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition"
                >
                  Salvar Marcação do Dia
                </button>
              </div>
            </div>
          )}

          {/* PARTE INFERIOR: LEGENDA DE CORES (ESQUERDA) + QUADRO DE APRESENTAÇÕES (DIREITA) */}
          <div className="pt-6 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* LEGENDA (Colunas 1 e 2) */}
            <div className="lg:col-span-2 space-y-2">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-blue-600" /> Legenda de Cores & Fases do TCC
                </h4>
                {onOpenPersonalization && (
                  <button
                    type="button"
                    onClick={onOpenPersonalization}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> Adicionar / Editar Fases
                  </button>
                )}
              </div>

              {legendItems.length === 0 ? (
                <div className="p-4 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-xs text-slate-500">
                  Nenhuma fase definida ainda. Clique em <strong>+ Adicionar / Editar Fases</strong> para criar as etapas e cores do seu TCC.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {legendItems.map((item, idx) => {
                    const isCurrentPhase = currentPhase?.key === item.key;
                    return (
                      <div
                        key={item.key || idx}
                        className={`flex items-start gap-2.5 p-2 rounded-xl border transition ${
                          isCurrentPhase
                            ? 'bg-emerald-50/80 border-emerald-400 ring-1 ring-emerald-400'
                            : 'bg-slate-50/60 border-slate-200/80'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded flex-shrink-0 border border-slate-300 shadow-2xs mt-0.5"
                          style={{ backgroundColor: item.customColor }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                              {item.code}
                            </span>
                            {item.deadline && (
                              <span className="text-[10px] font-semibold text-slate-500">
                                Prazo: <strong className="text-slate-700">{item.deadline}</strong>
                              </span>
                            )}
                            {isCurrentPhase && (
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-emerald-600 text-white">
                                Fase Atual
                              </span>
                            )}
                          </div>
                          <span className="text-slate-700 text-[11px] font-medium leading-tight block mt-1">
                            {item.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* QUADRO DE APRESENTAÇÕES E MARCOS (Coluna 3 - Estilo Caixa Direita da Imagem) */}
            <div className="lg:col-span-1 bg-slate-50 border-2 border-slate-800 rounded-2xl p-4 shadow-xs space-y-2.5">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-2">
                Apresentações & Depósito Final
              </h4>

              <div className="space-y-2">
                {criticalMilestones.length === 0 ? (
                  <p className="text-[11px] text-slate-500">
                    Nenhum marco cadastrado. Adicione em <strong>Personalizar &rarr; Marcos &amp; Datas</strong>.
                  </p>
                ) : (
                  criticalMilestones.map((milestone, idx) => (
                    <div key={idx} className="text-[11px] leading-tight pb-1.5 border-b border-slate-200 last:border-none">
                      <span className="font-extrabold text-blue-800 block">{milestone.date}</span>
                      <span className="text-slate-800 font-bold uppercase text-[10px]">{milestone.label}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 2. VISÃO SEMANAL (HORÁRIOS & ENTREGAS DIÁRIAS) ================= */}
      {viewType === 'semanal' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 px-5 shadow-sm flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-800">Semana Ativa:</span>
              <span className="text-slate-600 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 font-medium">
                {formatDateBR(today)} a {formatDateBR(new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000))}
              </span>
            </div>
            <div className="text-slate-500 text-[11px] hidden sm:block">
              Horários sincronizados com sua grade livre
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {daysOfWeek.map((day, idx) => {
              const { slot, assigned } = getDeliverablesForDay(day.key, idx);
              const isToday = idx === 0;

              return (
                <div
                  key={day.key}
                  className={`bg-white border rounded-2xl p-3.5 flex flex-col min-h-[220px] transition-all shadow-sm ${
                    isToday ? 'border-emerald-400 ring-2 ring-emerald-500/10' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="border-b border-slate-100 pb-2 mb-2 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        {day.short}
                      </span>
                      <span className={`text-xs font-bold ${isToday ? 'text-emerald-700' : 'text-slate-700'}`}>
                        {day.label}
                      </span>
                    </div>
                    {isToday && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Hoje" />}
                  </div>

                  <div className="mb-2.5">
                    {slot ? (
                      <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-lg p-1.5 text-[10px] text-emerald-800 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                        <span className="truncate font-semibold">{slot.minutes}m livre</span>
                      </div>
                    ) : (
                      <div className="text-[10px] text-slate-400 bg-slate-50 p-1.5 rounded-lg border border-dashed border-slate-200 text-center">
                        Sem bloco fixo
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-1.5">
                    {assigned.length > 0 ? (
                      assigned.map((task) => (
                        <div
                          key={task.id}
                          onClick={() => onStartFocus({
                            id: task.id,
                            title: task.title,
                            description: `Foco do cronograma semanal: ${task.title}`,
                            estimatedMinutes: 30,
                            track: task.track
                          })}
                          className={`p-2 rounded-xl border text-[11px] leading-tight cursor-pointer transition-all hover:scale-[1.02] shadow-2xs ${
                            task.isCompleted
                              ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                              : task.track === 'ACADEMIC'
                              ? 'bg-amber-50/60 border-amber-200/80 text-amber-900 hover:bg-amber-100/50'
                              : 'bg-emerald-50/60 border-emerald-200/80 text-emerald-900 hover:bg-emerald-100/50'
                          }`}
                        >
                          <div className="font-semibold truncate">{task.title}</div>
                          <div className="text-[9px] text-slate-500 mt-1 flex items-center justify-between">
                            <span>{task.track === 'ACADEMIC' ? 'Escrita' : 'Prática'}</span>
                            <span className="font-medium text-slate-700">{task.estimate}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex items-center justify-center text-center text-[10px] text-slate-400">
                        Livre / Descanso
                      </div>
                    )}
                  </div>

                  {slot && (
                    <button
                      onClick={() => onStartFocus({
                        id: 'focus-' + day.key,
                        title: `Sessão de Foco: ${day.label}`,
                        description: `Horário livre de ${slot.minutes} minutos.`,
                        estimatedMinutes: slot.minutes,
                        track: 'ACADEMIC'
                      })}
                      className="mt-2 w-full py-1 text-[10px] font-bold text-emerald-700 hover:bg-emerald-50 rounded-lg border border-emerald-200 transition"
                    >
                      Iniciar ({slot.minutes}m)
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= 3. ROTEIRO MENSAL ================= */}
      {viewType === 'mensal' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 px-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-bold text-slate-800">Roteiro Mensal até a Entrega:</span>{' '}
              <span className="text-emerald-700 font-semibold">{project.targetDate || 'A definir (próximos 4 meses)'}</span>
            </div>
            <div className="text-slate-500 text-[11px]">
              Evolução e metas de cada mês
            </div>
          </div>

          {/* Roadmap mensal dinâmico calculado a partir das entregas */}
          <div className="space-y-3">
            {(() => {
              const months = [];
              const parsedTarget = project.targetDate ? new Date(project.targetDate + 'T00:00:00') : null;
              const target = parsedTarget && !isNaN(parsedTarget.getTime())
                ? parsedTarget
                : new Date(today.getFullYear(), today.getMonth() + 4, 1);
              const start = hasValidStartDate ? tccStartDate : today;
              const now = new Date(today.getTime());

              // Se ainda não iniciou, conta do início
              const startDate = now < start ? start : now;
              const monthsBetween = Math.min(24, Math.max(1, Math.ceil((target.getTime() - startDate.getTime()) / (30 * 24 * 60 * 60 * 1000))));

              // Distribuir entregas por mês
              const deliverablesByMonth = {};
              const allDeliverables = project.deliverables || [];

              // Calcula meses relativos a partir da data de início do TCC
              for (let i = 0; i < monthsBetween; i++) {
                const mDate = new Date(startDate.getTime() + i * 30 * 24 * 60 * 60 * 1000);
                const year = mDate.getFullYear();
                const key = `${year}-${String(mDate.getMonth() + 1).padStart(2, '0')}`;
                if (!deliverablesByMonth[key]) {
                  deliverablesByMonth[key] = { progress: 0, goal: '', total: 0, done: 0 };
                }
              }

              // Contabiliza entregas por mês (usando a data estimativa de cada entrega)
              allDeliverables.forEach(d => {
                const est = d.estimate || '30 min';
                // Tenta extrair meses ou semanas do estimate
                const monthsAgo = estimateToMonths(est);
                const relMonth = Math.max(0, monthsBetween - monthsAgo);
                if (relMonth < monthsBetween) {
                  const mKey = `${target.getFullYear() - Math.floor(relMonth / 12)}-${String((target.getMonth() - Math.floor(relMonth) + 12) % 12 + 1).padStart(2, '0')}`;
                  if (!deliverablesByMonth[mKey]) {
                    deliverablesByMonth[mKey] = { progress: 0, goal: '', total: 0, done: 0 };
                  }
                  deliverablesByMonth[mKey].total++;
                  if (d.isCompleted) {
                    deliverablesByMonth[mKey].done++;
                  }
                }
              });

              // Gera labels de meses a partir da data de início
              const startM = start;
              for (let i = 0; i < monthsBetween; i++) {
                const mDate = new Date(startM.getTime() + i * 30 * 24 * 60 * 60 * 1000);
                const monthLabel = `${mDate.toLocaleString('pt-BR', { month: 'short' })} ${mDate.getFullYear()}`;
                const key = `${mDate.getFullYear()}-${String(mDate.getMonth() + 1).padStart(2, '0')}`;
                const data = deliverablesByMonth[key] || { progress: 0, goal: '', total: 0, done: 0 };
                const isCurrent = mDate.getFullYear() === today.getFullYear() && mDate.getMonth() === today.getMonth();
                months.push({
                  month: monthLabel,
                  progress: data.total > 0 ? Math.round((data.done / data.total) * 100) : 0,
                  goal: data.total > 0 ? `${data.done} de ${data.total} entregas` : 'Nenhuma entrega',
                  current: isCurrent,
                  total: data.total,
                  done: data.done,
                });
              }
              return months;
            })().map((m, idx) => (
              <div
                key={idx}
                className={`bg-white border rounded-2xl p-5 shadow-sm transition-all ${
                  m.current ? 'border-emerald-500 ring-2 ring-emerald-500/10' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-800">{m.month}</h3>
                      {m.current && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          Mês Atual
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{m.goal}</p>
                  </div>

                  <div className="flex items-center gap-3 w-full md:w-56">
                    <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${m.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
                      {m.progress}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
