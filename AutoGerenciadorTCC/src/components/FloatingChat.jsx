import React, { useState } from 'react';
import { MessageSquare, X, Sparkles } from 'lucide-react';
import CopilotChat from './CopilotChat';

export default function FloatingChat({ project, onStartFocus }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Botão Flutuante Circular (Estilo Omie no Canto Inferior Direito) */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 flex items-center justify-center transition-all hover:scale-105 active:scale-95 relative"
          title="Falar com o Copiloto do TCC"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageSquare className="w-6 h-6 fill-current" />
              <span className="w-3 h-3 rounded-full bg-amber-400 absolute top-1 right-1 border-2 border-slate-900 animate-pulse" />
            </>
          )}
        </button>
      </div>

      {/* Janela Flutuante do Chat Copiloto */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-full max-w-md sm:max-w-lg shadow-2xl rounded-3xl animate-in slide-in-from-bottom-6 duration-200">
          <CopilotChat
            project={project}
            onStartFocus={(task) => {
              setIsOpen(false);
              onStartFocus(task);
            }}
          />
        </div>
      )}
    </>
  );
}
