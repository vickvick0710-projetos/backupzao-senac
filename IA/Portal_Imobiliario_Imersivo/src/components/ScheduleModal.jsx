import React, { useState } from 'react'
import { X, Calendar, Clock, User, Mail, Phone, CheckCircle2, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react'

export const formatPhoneNumber = (value) => {
  if (!value) return ''
  const numbers = value.replace(/\D/g, '').slice(0, 11)
  if (numbers.length === 0) return ''
  if (numbers.length <= 2) return `(${numbers}`
  if (numbers.length <= 6) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
  if (numbers.length <= 10) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`
  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`
}

export default function ScheduleModal({ property, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    period: 'tarde',
    type: 'presencial',
    notes: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-oliva-dark/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-areia border border-ouro/40 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative">
        {/* Cabeçalho do Modal */}
        <div className="bg-oliva text-areia px-6 py-5 flex items-center justify-between border-b border-ouro/30">
          <div>
            <div className="flex items-center gap-2">
              <span className="badge-prime text-[10px] !py-0.5">Atendimento VIP</span>
              <span className="text-ouro text-xs font-semibold font-montserrat">Recôncavo Prime</span>
            </div>
            <h3 className="font-cinzel text-xl font-bold uppercase text-white mt-1">
              Agendar Visita Exclusiva
            </h3>
            {property && (
              <p className="text-xs text-areia/80 font-montserrat mt-0.5 font-light">
                Imóvel: <span className="text-ouro font-medium">{property.title}</span>
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 text-areia hover:text-white rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Conteúdo do Formulário */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h4 className="font-cinzel text-2xl font-bold uppercase text-oliva">
                  Solicitação Recebida com Sucesso
                </h4>
                <p className="text-sm text-oliva/80 font-montserrat max-w-sm mx-auto leading-relaxed">
                  Nosso consultor executivo entrará em contato em até 15 minutos via WhatsApp para confirmar o horário e preparar o acesso imersivo ou recepção no imóvel.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/80 border border-oliva/10 text-xs text-oliva/70 font-montserrat max-w-md mx-auto space-y-1">
                <p><strong className="text-oliva">Cliente:</strong> {formData.name || 'Cliente Prime'}</p>
                <p><strong className="text-oliva">Modalidade:</strong> {formData.type === 'webxr' ? 'Tour Guiado WebXR Online' : 'Visita Presencial VIP'}</p>
                <p><strong className="text-oliva">Data pretendida:</strong> {formData.date || 'A combinar'}</p>
              </div>

              <button
                onClick={onClose}
                className="btn-primary !px-8 !py-3 !text-xs mt-4"
              >
                Concluir
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Modalidade da Visita */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-oliva font-montserrat mb-2">
                  Tipo de Experiência Desejada
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'presencial' })}
                    className={`p-3 rounded-lg border text-xs font-semibold uppercase tracking-wider font-montserrat flex items-center justify-center gap-2 transition-all ${
                      formData.type === 'presencial'
                        ? 'bg-terracota text-white border-terracota shadow-sm'
                        : 'bg-white/80 text-oliva border-oliva/20 hover:bg-white'
                    }`}
                  >
                    <span>Visita Presencial VIP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'webxr' })}
                    className={`p-3 rounded-lg border text-xs font-semibold uppercase tracking-wider font-montserrat flex items-center justify-center gap-2 transition-all ${
                      formData.type === 'webxr'
                        ? 'bg-ouro text-oliva-dark border-ouro shadow-sm font-bold'
                        : 'bg-white/80 text-oliva border-oliva/20 hover:bg-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tour WebXR Guiado</span>
                  </button>
                </div>
              </div>

              {/* Nome & Telefone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                    Nome Completo *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-oliva/50 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Carlos Albuquerque"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-oliva/20 rounded-md pl-10 pr-3 py-2.5 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                    WhatsApp / Telefone *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-oliva/50 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="(75) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: formatPhoneNumber(e.target.value) })}
                      className="w-full bg-white border border-oliva/20 rounded-md pl-10 pr-3 py-2.5 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                    />
                  </div>
                </div>
              </div>

              {/* E-mail & Data */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                    E-mail Corporativo / Pessoal *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-oliva/50 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="seuemail@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-oliva/20 rounded-md pl-10 pr-3 py-2.5 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                    Data Pretendida
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-oliva/50 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white border border-oliva/20 rounded-md pl-10 pr-3 py-2.5 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                    />
                  </div>
                </div>
              </div>

              {/* Observações */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                  Preferências ou Solicitações Especiais
                </label>
                <textarea
                  rows="2"
                  placeholder="Ex: Interesse em pouso náutico, heliponto, ou condições de permuta..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border border-oliva/20 rounded-md p-3 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                ></textarea>
              </div>

              {/* Botão de Contato Imediato WhatsApp com o Corretor */}
              {property?.brokerPhone && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-emerald-900">
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Deseja retorno imediato? Fale com <strong>{property.brokerName || 'nosso consultor'}</strong>:</span>
                  </div>
                  <a
                    href={`https://wa.me/${property.brokerPhone}?text=${encodeURIComponent(
                      `Olá ${property.brokerName || 'Consultor Prime'}! Tenho interesse no imóvel "${property.title}" (${property.location}) e gostaria de atendimento prioritário.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] uppercase tracking-wider transition-colors shadow-sm shrink-0"
                  >
                    <span>Abrir WhatsApp</span>
                  </a>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-[11px] text-oliva/70 font-montserrat">
                  <ShieldCheck className="w-4 h-4 text-ouro" />
                  <span>Sigilo Absoluto e Confidencialidade Garantida</span>
                </div>

                <button
                  type="submit"
                  className="btn-primary !px-7 !py-3 !text-xs whitespace-nowrap shadow-md"
                >
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
