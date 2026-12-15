import React, { useState, useEffect, useCallback } from 'react';
import { X, Bell, Star, Zap, Heart, Trophy } from 'lucide-react';

const motivationalPhrases = [
  { text: "Cada linha escrita hoje é um passo mais perto da banca! 💪", icon: "💪" },
  { text: "Você trabalha, estuda e ainda faz TCC. Isso é extraordinário!", icon: "⭐" },
  { text: "30 minutos de foco hoje valem mais que 3 horas de procrastinação. Vamos!", icon: "⚡" },
  { text: "Cada bloco concluído constrói o resultado do seu TCC. Continue firme! 🚀", icon: "🚀" },
  { text: "Não precisa ser perfeito, precisa estar feito. Um passo de cada vez.", icon: "🎯" },
  { text: "Você está mais perto da defesa do que estava ontem!", icon: "🎓" },
  { text: "Cada entrega concluída é uma vitória real. Celebre o progresso!", icon: "🏆" },
  { text: "Sua dedicação faz diferença. O resultado vai aparecer!", icon: "✨" },
  { text: "Momento de foco: desligue as notificações e mergulhe no TCC!", icon: "🔥" },
  { text: "Acredite no processo. Você tem o conhecimento e a força para isso.", icon: "💡" },
];

let toastQueue = [];
let toastListeners = [];

export const showToast = (message, type = 'info', duration = 5000) => {
  const id = Date.now() + Math.random();
  const toast = { id, message, type, duration };
  toastQueue = [...toastQueue, toast];
  toastListeners.forEach(fn => fn([...toastQueue]));
  return id;
};

// Fallback: usa frases customizadas do usuário (antiga showMotivacional removida export)
// A frase motivacional é agora gerenciada pelo ToastNotification a partir das props
export function showMotivationalCustom(incomingPhrases = motivationalPhrases) {
  const idx = Math.floor(Math.random() * incomingPhrases.length);
  const phrase = typeof incomingPhrases[idx] === 'string' ? incomingPhrases[idx] : incomingPhrases[idx].text;
  showToast(phrase, 'motivational', 6000);
};

export default function ToastNotification({ showMotivational = true, phrases: incomingPhrases }) {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const listener = (q) => setToasts([...q]);
    toastListeners.push(listener);
    return () => {
      toastListeners = toastListeners.filter(fn => fn !== listener);
    };
  }, []);

  const dismiss = useCallback((id) => {
    toastQueue = toastQueue.filter(t => t.id !== id);
    setToasts([...toastQueue]);
  }, []);

  // Frase motivacional ao iniciar o app (depois de 2s), respeitando a preferência
  useEffect(() => {
    let timer;
    if (showMotivational) {
      timer = setTimeout(() => showMotivationalCustom(incomingPhrases), 2000);
    }
    return () => clearTimeout(timer);
  }, [showMotivational, incomingPhrases]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 max-w-xs w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Animação de entrada
    const t1 = setTimeout(() => setVisible(true), 10);
    // Auto-dismiss
    const t2 = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(toast.id), 300);
    }, toast.duration || 5000);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [toast.id, toast.duration, onDismiss]);

  const styles = {
    motivational: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-500',
    success: 'bg-white border-emerald-400 text-slate-800',
    warning: 'bg-white border-amber-400 text-slate-800',
    error: 'bg-white border-rose-400 text-slate-800',
    info: 'bg-white border-blue-400 text-slate-800',
  };

  const icons = {
    motivational: <Star className="w-4 h-4 text-yellow-300 flex-shrink-0" />,
    success: <Trophy className="w-4 h-4 text-emerald-500 flex-shrink-0" />,
    warning: <Bell className="w-4 h-4 text-amber-500 flex-shrink-0" />,
    error: <X className="w-4 h-4 text-rose-500 flex-shrink-0" />,
    info: <Zap className="w-4 h-4 text-blue-500 flex-shrink-0" />,
  };

  return (
    <div
      className={`pointer-events-auto border rounded-2xl p-3.5 shadow-xl flex items-start gap-3 transition-all duration-300 ${
        styles[toast.type] || styles.info
      } ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}`}
    >
      {icons[toast.type] || icons.info}
      <p className="text-xs font-medium flex-1 leading-relaxed">{toast.message}</p>
      <button
        onClick={() => { setVisible(false); setTimeout(() => onDismiss(toast.id), 300); }}
        className={`flex-shrink-0 p-0.5 rounded hover:bg-white/20 transition ${
          toast.type === 'motivational' ? 'text-white/70 hover:text-white' : 'text-slate-400 hover:text-slate-700'
        }`}
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
