import React, { useState } from 'react';
import { Compass, Play, Bell, Check, Clock, ArrowRight } from 'lucide-react';

export default function DailyBriefingCard({ lastHandover, onStartTask }) {
  const [notificationSent, setNotificationSent] = useState(false);

  const requestAndTriggerNotification = () => {
    if (!("Notification" in window)) {
      alert("Este navegador não suporta notificações de área de trabalho.");
      return;
    }

    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        new Notification("📌 Retomada do TCC - AutoGerenciador", {
          body: `Seu próximo passo: ${lastHandover.nextImmediateAction} (~${lastHandover.estimatedMinutes}m)`,
          icon: "/vite.svg"
        });
        setNotificationSent(true);
        setTimeout(() => setNotificationSent(false), 4000);
      } else {
        alert("Permissão de notificação não foi concedida.");
      }
    });
  };

  if (!lastHandover) return null;

  return (
    <div className="bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
      {/* Glow decorativo de fundo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              Retomada de Contexto <span className="text-xs font-normal text-indigo-300">({lastHandover.date})</span>
            </h2>
            <p className="text-xs text-slate-400">Elimina a paralisia do "onde foi que eu parei?"</p>
          </div>
        </div>

        {/* Botão de teste de Push Notification */}
        <button
          onClick={requestAndTriggerNotification}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition border border-slate-700"
          title="Simular o alerta Push matinal que chega no celular/computador"
        >
          {notificationSent ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" /> Alerta Push Enviado!
            </>
          ) : (
            <>
              <Bell className="w-3.5 h-3.5 text-indigo-400" /> Testar Alerta Push Matinal
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
        {/* O que foi feito */}
        <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            ✓ O que você concluiu na última sessão:
          </div>
          <div className="text-sm text-slate-200">
            {lastHandover.accomplished}
          </div>
        </div>

        {/* Próximo passo imediato */}
        <div className="bg-indigo-950/40 p-3.5 rounded-xl border border-indigo-500/40 relative">
          <div className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>🎯 Próximo passo imediato para fazer agora:</span>
            <span className="flex items-center gap-1 text-indigo-300 font-normal normal-case">
              <Clock className="w-3.5 h-3.5" /> ~{lastHandover.estimatedMinutes} min
            </span>
          </div>
          <div className="text-sm font-medium text-white">
            {lastHandover.nextImmediateAction}
          </div>
        </div>
      </div>

      {/* Botão de Retomada Instantânea */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
        <div className="text-xs text-slate-400">
          Tarefa vinculada: <span className="text-slate-200 font-medium">{lastHandover.taskTitle}</span>
        </div>
        <button
          onClick={() => onStartTask({
            id: lastHandover.taskId,
            title: lastHandover.taskTitle,
            description: lastHandover.nextImmediateAction,
            estimatedMinutes: lastHandover.estimatedMinutes
          })}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 transition active:scale-95"
        >
          <Play className="w-4 h-4 fill-white" /> Retomar Agora ({lastHandover.estimatedMinutes} min)
        </button>
      </div>
    </div>
  );
}
