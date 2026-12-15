import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, Play, Bot, User, Clock, ArrowRight, CornerDownLeft } from 'lucide-react';
import { sendCopilotMessage } from '../services/geminiService';

export default function CopilotChat({ project, onStartFocus }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Olá! Analisei o seu TCC sobre **"${project.title || 'sua pesquisa'}"** e vi que temos **${project.deliverables?.length || 0} grandes entregas** mapeadas${project.targetDate ? ` até **${project.targetDate}**` : ''}.\n\nQuando quiser adiantar algo, me diga quanto tempo tem livre ou qual entrega quer planejar hoje!`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg = { id: 'msg-' + Date.now(), sender: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await sendCopilotMessage(project.geminiApiKey, {
        message: text.trim(),
        history: messages,
        project
      });

      const botMsg = { id: 'reply-' + Date.now(), sender: 'bot', text: reply };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        { id: 'err-' + Date.now(), sender: 'bot', text: 'Tive uma instabilidade ao conectar. Você pode tentar novamente em alguns segundos.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    '🎯 O que devo fazer hoje com base na minha rotina?',
    '⏱️ Cheguei do trabalho e tenho 30 min livres, o que adianto?',
    '✂️ Me ajude a fragmentar a entrega das telas em passos de 1 por vez',
    '📅 Como montar meu cronograma deste mês para não atrasar?'
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl flex flex-col h-[650px] shadow-sm relative overflow-hidden">
      {/* CABEÇALHO DO CHAT ESTILO OMIE */}
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              Copiloto do Seu TCC
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-1" />
            </h2>
            <p className="text-[11px] text-slate-500">
              Orientação personalizada com Gemini IA para o seu TCC
            </p>
          </div>
        </div>

        <button
          onClick={() => onStartFocus({
            id: 'focus-quick',
            title: 'Sessão de Foco Livre no TCC',
            description: 'Trabalho concentrado na entrega prioritária.',
            estimatedMinutes: 30,
            track: 'ACADEMIC'
          })}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition"
        >
          <Play className="w-3.5 h-3.5 fill-current" /> Abrir Timer (30m)
        </button>
      </div>

      {/* ÁREA DE MENSAGENS COM FUNDO LIMPO */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/40">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'bot' && (
              <div className="w-7 h-7 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0 text-xs mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                msg.sender === 'user'
                  ? 'bg-slate-800 text-white rounded-tr-xs'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs space-y-2'
              }`}
            >
              {/* Formatação simples de parágrafos */}
              {msg.text.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-wrap">
                  {paragraph}
                </p>
              ))}
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0 text-xs mt-1">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2.5 text-xs text-slate-500 pl-1 animate-pulse">
            <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            </div>
            <span>Copiloto analisando seu cronograma e preparando orientações...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* PROMPTS RÁPIDOS (CHIPS ESTILO OMIE) */}
      <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 overflow-x-auto flex gap-2 scrollbar-none">
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            disabled={loading}
            className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 whitespace-nowrap transition active:scale-95 flex-shrink-0 shadow-2xs"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* CAMPO DE ENTRADA DE MENSAGEM */}
      <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte ao Copiloto (ex: 'Tenho 45 min agora, o que adianto?')..."
            className="flex-1 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 transition"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white transition shadow-sm flex-shrink-0"
            title="Enviar mensagem"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
