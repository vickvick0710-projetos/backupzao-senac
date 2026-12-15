import React from 'react'
import { Sparkles, MapPin, Phone, Mail, ShieldCheck, ArrowUp } from 'lucide-react'

export default function Footer({ onOpenScheduleModal, onSelectCategory }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCurationClick = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category)
    }
    const el = document.getElementById('imoveis')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer id="contato" className="bg-oliva text-areia pt-20 pb-12 border-t-2 border-ouro/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Bloco Superior do Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-areia/15">
          {/* Coluna 1: Marca & Manifesto */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src="/assets/logo.png"
                alt="Recôncavo Prime"
                className="h-14 w-auto object-contain brightness-125"
              />
              <div>
                <span className="font-cinzel text-2xl font-bold tracking-[0.2em] text-white uppercase block">
                  Recôncavo
                </span>
                <span className="font-montserrat text-xs tracking-[0.35em] text-ouro font-semibold uppercase block">
                  Prime • Imóveis & WebXR
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-areia/80 font-montserrat leading-relaxed max-w-md font-light">
              Pioneira no mercado imobiliário de altíssimo padrão na Bahia com integração WebXR. Unimos a nobreza cultural dos casarões coloniais e a vanguarda da arquitetura contemporânea ribeirinha.
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs text-ouro font-montserrat">
              <ShieldCheck className="w-4 h-4 text-ouro" />
              <span>CRECI Bahia Prime: 8492-J • Registro Imobiliário Homologado</span>
            </div>
          </div>

          {/* Coluna 2: Navegação Rápida */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-cinzel text-sm font-bold tracking-widest text-ouro uppercase">
              Curadoria de Imóveis
            </h4>
            <ul className="space-y-2.5 text-xs font-montserrat uppercase tracking-wider text-areia/75">
              <li>
                <button
                  onClick={() => handleCurationClick('beira-rio')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left uppercase text-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-terracota"></span>
                  Mansões no Rio Paraguaçu
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCurationClick('historico')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left uppercase text-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-ouro"></span>
                  Solares Históricos Tombados
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCurationClick('condominio')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left uppercase text-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-areia"></span>
                  Condomínios Ecológicos Prime
                </button>
              </li>
              <li>
                <a href="#experiencia-webxr" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Experiências 360° em Realidade Virtual
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Atendimento VIP */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-cinzel text-sm font-bold tracking-widest text-ouro uppercase">
              Private Concierge & Visitas
            </h4>

            <div className="space-y-2.5 text-xs text-areia/80 font-montserrat">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-terracota shrink-0 mt-0.5" />
                <span>Escritório Central: Santo Antônio de Jesus & Cachoeira - BA</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-terracota shrink-0" />
                <span>Plantão Private: +55 (75) 3631-9900</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-terracota shrink-0" />
                <span>concierge@reconcavoprime.com.br</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenScheduleModal}
                className="btn-gold !px-5 !py-3 w-full !text-xs font-bold shadow-md"
              >
                Solicitar Contato com Private Banker
              </button>
            </div>
          </div>
        </div>

        {/* Rodapé Inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-areia/60 font-montserrat">
          <p>© 2026 Recôncavo Prime Empreendimentos Imobiliários. Todos os direitos reservados.</p>

          <div className="flex items-center gap-6">
            <span className="text-ouro font-medium">Plataforma WebXR Otimizada</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/10 hover:bg-terracota text-white transition-colors"
              title="Voltar ao Topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
