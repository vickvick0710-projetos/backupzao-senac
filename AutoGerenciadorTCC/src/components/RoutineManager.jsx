import React, { useState } from 'react';
import { Clock, Plus, Trash2, Calendar, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export default function RoutineManager({ routineSlots, onUpdateSlots }) {
  const [day, setDay] = useState('Segunda-feira');
  const [timeRange, setTimeRange] = useState('19:00 - 23:00');
  const [minutes, setMinutes] = useState(240);
  const [label, setLabel] = useState('Noite livre');

  // Calcular total de horas livres na semana
  const totalMinutes = routineSlots.reduce((acc, slot) => acc + slot.minutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  const handleAddSlot = (e) => {
    e.preventDefault();
    const newSlot = {
      id: 'slot-' + Date.now(),
      day,
      timeRange,
      minutes: Number(minutes) || 60,
      label: label.trim() || 'Horário livre'
    };

    onUpdateSlots([...routineSlots, newSlot]);
    setLabel('');
  };

  const handleDeleteSlot = (id) => {
    onUpdateSlots(routineSlots.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* BANNER SUPERIOR ESTILO COCKPIT OMIE: TOTAL DE HORAS MAPEADAS */}
      <div className="bg-white border border-slate-200 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Gestão de Capacidade & Horários
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {routineSlots.length} blocos ativos
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">
            Sua Grade Semanal Disponível
          </h2>
          <p className="text-xs text-slate-500 max-w-xl">
            O sistema cruza suas horas reais livres com o cronograma para que você execute tarefas sem sobrecarga, aproveitando desde 30 min no almoço até noites livres.
          </p>
        </div>

        {/* Card Resumo Omie */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left md:text-right flex-shrink-0">
          <div className="text-xs text-slate-500 font-medium">Dedicação Semanal Total</div>
          <div className="text-3xl font-extrabold text-slate-800 tracking-tight mt-0.5">
            {totalHours} <span className="text-sm font-semibold text-slate-500">horas/semana</span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-700 mt-1 flex items-center md:justify-end gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Ritmo consistente para a entrega final
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* FORMULÁRIO DE ADICIONAR HORÁRIO (COLUNA ESQUERDA) */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Plus className="w-4 h-4" />
            </span>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Adicionar Bloco Livre
            </h3>
          </div>

          <form onSubmit={handleAddSlot} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Dia da Semana
              </label>
              <select
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 transition"
              >
                <option value="Segunda-feira">Segunda-feira</option>
                <option value="Terça-feira">Terça-feira</option>
                <option value="Quarta-feira">Quarta-feira</option>
                <option value="Quinta-feira">Quinta-feira</option>
                <option value="Sexta-feira">Sexta-feira</option>
                <option value="Sábado">Sábado</option>
                <option value="Domingo">Domingo</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Faixa de Horário
              </label>
              <input
                type="text"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                placeholder="Ex: 12:30 - 13:15 ou 19h às 23h"
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 transition"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Duração Estimada
              </label>
              <select
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 transition"
              >
                <option value={30}>30 minutos (Pausa rápida)</option>
                <option value={45}>45 minutos (Almoço)</option>
                <option value={60}>60 minutos (1 hora)</option>
                <option value={90}>90 minutos (1h30)</option>
                <option value={120}>120 minutos (2 horas)</option>
                <option value={180}>180 minutos (3 horas)</option>
                <option value={240}>240 minutos (4 horas)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                Rótulo / Observação (Opcional)
              </label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Ex: Noite livre sem aula, Almoço no trabalho"
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-2.5 text-xs text-slate-800 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Salvar Horário na Grade
            </button>
          </form>
        </div>

        {/* LISTA DE HORÁRIOS MAPEADOS (COLUNA DIREITA) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Blocos Livres Cadastrados ({routineSlots.length})
            </h3>
            <span className="text-[11px] text-slate-400">Ordenados por semana</span>
          </div>

          {routineSlots.length === 0 ? (
            <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-400 text-xs">
              Nenhum horário livre cadastrado ainda. Use o formulário ao lado para mapear suas brechas semanais.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {routineSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-sm rounded-xl p-4 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {slot.day}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {slot.minutes} min
                      </span>
                    </div>

                    <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {slot.timeRange}
                    </div>

                    <div className="text-[11px] text-slate-500 mt-1">
                      {slot.label}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => handleDeleteSlot(slot.id)}
                      className="text-[11px] text-slate-400 hover:text-red-500 font-semibold flex items-center gap-1 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
