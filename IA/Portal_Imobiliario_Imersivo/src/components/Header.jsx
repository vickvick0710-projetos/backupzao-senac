import React, { useState, useEffect } from 'react'
import { PhoneCall, Menu, X, Eye, Map, ShieldCheck, UserCheck } from 'lucide-react'

export default function Header({ onOpenScheduleModal, onSelectCategory, onOpenAdmin }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavCategory = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category)
    }
    setMobileMenuOpen(false)
    const el = document.getElementById('imoveis')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleScrollToSection = (sectionId) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-3 sm:py-4">
      {/* Camadas de Fundo para Transição 100% Suave */}
      <div
        className={`absolute inset-0 bg-gradient-to-b from-oliva-dark/95 via-oliva/80 to-transparent transition-opacity duration-700 pointer-events-none ${
          isScrolled ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        className={`absolute inset-0 bg-areia/95 backdrop-blur-md shadow-prime border-b border-oliva/15 transition-opacity duration-700 pointer-events-none ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Logotipo Horizontal Institucional */}
        <a href="#" className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0 shrink">
          <img
            src="/assets/logo.png"
            alt="Recôncavo Prime"
            className={`h-9 sm:h-11 md:h-12 w-auto object-contain transition-all duration-300 group-hover:scale-105 shrink-0 ${
              !isScrolled ? 'filter drop-shadow-[0_2px_10px_rgba(255,255,255,0.45)] brightness-110 contrast-125' : ''
            }`}
          />
          <div className="flex flex-col justify-center min-w-0">
            <span
              className={`font-cinzel text-lg sm:text-xl md:text-2xl font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase transition-colors truncate ${
                isScrolled ? 'text-oliva' : 'text-white'
              }`}
            >
              Recôncavo
            </span>
            <span className="font-montserrat text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.25em] sm:tracking-[0.35em] text-ouro font-semibold uppercase -mt-0.5 truncate">
              Prime • Imóveis & WebXR
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden xl:flex items-center gap-6 text-[11px] font-semibold tracking-wider uppercase font-montserrat">
          <button
            onClick={() => handleNavCategory('todos')}
            className={`transition-colors py-1 hover:text-terracota ${isScrolled ? 'text-oliva' : 'text-white/90'}`}
          >
            Todos os Imóveis
          </button>
          <button
            onClick={() => handleNavCategory('beira-rio')}
            className={`transition-colors py-1 hover:text-terracota ${isScrolled ? 'text-oliva' : 'text-white/90'}`}
          >
            Mansões Beira-Rio
          </button>
          <button
            onClick={() => handleNavCategory('historico')}
            className={`transition-colors py-1 hover:text-terracota ${isScrolled ? 'text-oliva' : 'text-white/90'}`}
          >
            Casarões Históricos
          </button>
          <button
            onClick={() => handleNavCategory('condominio')}
            className={`transition-colors py-1 hover:text-terracota ${isScrolled ? 'text-oliva' : 'text-white/90'}`}
          >
            Condomínios Fechados
          </button>
          <button
            onClick={() => handleScrollToSection('mapa-interativo')}
            className={`transition-colors py-1 flex items-center gap-1.5 hover:text-terracota ${isScrolled ? 'text-oliva' : 'text-white/90'}`}
          >
            <Map className="w-3.5 h-3.5 text-ouro" />
            Mapa
          </button>
          <button
            onClick={() => handleScrollToSection('experiencia-webxr')}
            className={`transition-colors py-1 flex items-center gap-1.5 hover:text-terracota ${isScrolled ? 'text-oliva' : 'text-white/90'}`}
          >
            <Eye className="w-3.5 h-3.5 text-ouro animate-pulse" />
            Tours 360°
          </button>
        </nav>

        {/* Ações: Painel do Corretor, CTA e Menu Hambúrguer */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Botão de Acesso ao Painel do Corretor */}
          <button
            onClick={onOpenAdmin}
            className={`text-[11px] font-semibold uppercase tracking-wider font-montserrat px-2.5 sm:px-3 py-2 rounded-lg border transition-all flex items-center gap-1.5 ${
              isScrolled
                ? 'border-oliva/20 text-oliva hover:bg-oliva/10'
                : 'border-white/30 text-white/90 hover:bg-white/10 hover:text-white'
            }`}
            title="Acessar Painel Administrativo de Corretores"
          >
            <UserCheck className="w-3.5 h-3.5 text-ouro" />
            <span className="hidden md:inline">Área do Corretor</span>
          </button>

          {/* CTA Principal de Agendamento */}
          <button
            onClick={onOpenScheduleModal}
            className="btn-primary !px-3 sm:!px-4 !py-2 sm:!py-2.5 !text-xs shadow-md whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Falar com Consultor</span>
            <span className="sm:hidden">Consultor</span>
          </button>

          {/* Botão Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`xl:hidden p-2 rounded-md transition-colors ${
              isScrolled ? 'text-oliva hover:bg-oliva/10' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Gaveta Mobile */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-areia border-b border-oliva/15 px-6 py-6 space-y-4 text-oliva animate-in fade-in slide-in-from-top-4 duration-300 shadow-xl relative z-50">
          <div className="text-[10px] uppercase font-bold tracking-widest text-oliva/50 font-montserrat">
            Curadorias de Imóveis
          </div>
          <nav className="flex flex-col gap-3 text-sm font-semibold tracking-wider uppercase font-montserrat">
            <button
              onClick={() => handleNavCategory('todos')}
              className="text-left py-2 border-b border-oliva/10 hover:text-terracota"
            >
              Todos os Imóveis
            </button>
            <button
              onClick={() => handleNavCategory('beira-rio')}
              className="text-left py-2 border-b border-oliva/10 hover:text-terracota"
            >
              Mansões Beira-Rio
            </button>
            <button
              onClick={() => handleNavCategory('historico')}
              className="text-left py-2 border-b border-oliva/10 hover:text-terracota"
            >
              Casarões Históricos
            </button>
            <button
              onClick={() => handleNavCategory('condominio')}
              className="text-left py-2 border-b border-oliva/10 hover:text-terracota"
            >
              Condomínios Fechados
            </button>
            <button
              onClick={() => handleScrollToSection('mapa-interativo')}
              className="text-left py-2 border-b border-oliva/10 flex items-center gap-2 hover:text-terracota"
            >
              <Map className="w-4 h-4 text-ouro" />
              Busca por Mapa Interativo
            </button>
            <button
              onClick={() => handleScrollToSection('experiencia-webxr')}
              className="text-left py-2 border-b border-oliva/10 flex items-center gap-2 text-terracota"
            >
              <Eye className="w-4 h-4 text-ouro" />
              Tours WebXR 360°
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                if (onOpenAdmin) onOpenAdmin()
              }}
              className="text-left py-2 flex items-center gap-2 text-oliva font-bold"
            >
              <UserCheck className="w-4 h-4 text-ouro" />
              Painel do Corretor (Admin)
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
