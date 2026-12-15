import React, { useState, useEffect } from 'react'
import { Sparkles, ArrowRight, Eye, ChevronLeft, ChevronRight, Compass, ShieldCheck } from 'lucide-react'

export default function Hero({ onOpenVirtualTour, onOpenScheduleModal }) {
  const slides = [
    {
      id: 1,
      tag: 'Coleção Exclusiva 2026',
      title: 'VIVA O EXTRAORDINÁRIO NO CORAÇÃO DO RECÔNCAVO',
      subtitle: 'Mansão Solar do Paraguaçu • Cachoeira - BA',
      description: 'Experiência residencial singular com 740 m², cais privativo e arquitetura histórica restaurada com o mais alto requinte da engenharia contemporânea.',
      price: 'R$ 5.850.000',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85',
      propertyIndex: 0
    },
    {
      id: 2,
      tag: 'Lançamento em Condomínio Fechado',
      title: 'ARQUITETURA NOBRE INTEGRADA À NATUREZA PRESERVADA',
      subtitle: 'Reserva Imperial das Palmeiras • Santo Amaro - BA',
      description: 'Condomínio de altíssimo padrão cercado pela mata atlântica nativa, heliponto e infraestrutura de segurança com inteligência biométrica.',
      price: 'R$ 3.490.000',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85',
      propertyIndex: 1
    },
    {
      id: 3,
      tag: 'Patrimônio Histórico Oitocentista',
      title: 'TRADIÇÃO, HISTÓRIA E SOFISTICAÇÃO SEM IGUAL',
      subtitle: 'Casarão Dom Pedro II Restauro • São Félix - BA',
      description: 'Solar monumental com vista infinita para as águas calmas do Paraguaçu e a secular ponte de ferro. O verdadeiro luxo da herança baiana.',
      price: 'R$ 4.200.000',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=85',
      propertyIndex: 2
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  const active = slides[currentSlide]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-oliva-dark">
      {/* Background Slideshow com Transição Suave */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          } transition-transform duration-10000`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center filter brightness-[0.72] contrast-[1.08]"
          />
          {/* Overlay gradiente refinado com tons da marca */}
          <div className="absolute inset-0 bg-gradient-to-t from-oliva-dark via-oliva/50 to-oliva/70"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-oliva-dark/85 via-oliva-dark/40 to-transparent"></div>
        </div>
      ))}

      {/* Conteúdo Central Hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 space-y-6 text-white">
          {/* Badge Superior WebXR / Exclusividade */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-areia/15 backdrop-blur-md border border-ouro/40 text-ouro text-xs uppercase tracking-widest font-semibold font-montserrat shadow-sm animate-in fade-in duration-500">
            <Sparkles className="w-4 h-4 text-ouro" />
            <span>{active.tag}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-ouro"></span>
            <span className="text-white/90">WebXR Imersivo</span>
          </div>

          {/* Título Principal em Caixa Alta com Fonte Serifada Nobre */}
          <h1 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight uppercase leading-[1.1] text-areia-light drop-shadow-md">
            {active.title}
          </h1>

          <p className="font-playfair italic text-xl text-ouro tracking-wide">
            {active.subtitle}
          </p>

          <p className="text-base sm:text-lg text-areia/90 font-montserrat leading-relaxed max-w-2xl font-light">
            {active.description}
          </p>

          {/* Preço e Botões de Ação na Cor Terracota */}
          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="border-l-2 border-ouro pl-4">
              <span className="block text-[11px] uppercase tracking-widest text-areia/70 font-montserrat">
                Investimento
              </span>
              <span className="font-cinzel text-2xl sm:text-3xl font-bold text-white tracking-wider">
                {active.price}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {/* Botão de Ação Principal (CTA) em Terracota */}
              <button
                onClick={() => onOpenVirtualTour(active.propertyIndex)}
                className="btn-primary !px-7 !py-4 !text-sm group flex-1 sm:flex-none"
              >
                <Eye className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>Explorar em WebXR 360°</span>
              </button>

              {/* Botão Secundário de Agendamento */}
              <button
                onClick={onOpenScheduleModal}
                className="bg-white/10 hover:bg-white/20 text-areia hover:text-white backdrop-blur-md border border-areia/30 px-6 py-4 rounded-md transition-all duration-300 font-medium tracking-wide uppercase text-sm flex items-center justify-center gap-2 flex-1 sm:flex-none"
              >
                <span>Agendar Visita VIP</span>
                <ArrowRight className="w-4 h-4 text-ouro" />
              </button>
            </div>
          </div>

          {/* Destaques Rápidos em Grid */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-areia/20 max-w-xl">
            <div>
              <span className="font-cinzel text-2xl font-bold text-areia block">100%</span>
              <span className="text-[11px] uppercase tracking-wider text-areia/70 font-montserrat">Compatível com Óculos VR</span>
            </div>
            <div>
              <span className="font-cinzel text-2xl font-bold text-ouro block">Curadoria</span>
              <span className="text-[11px] uppercase tracking-wider text-areia/70 font-montserrat">Patrimônio & Contemporâneo</span>
            </div>
            <div>
              <span className="font-cinzel text-2xl font-bold text-terracota-light block">Privacidade</span>
              <span className="text-[11px] uppercase tracking-wider text-areia/70 font-montserrat">Atendimento Exclusivo</span>
            </div>
          </div>
        </div>

        {/* Card Flutuante de Controle do Hero no canto direito */}
        <div className="lg:col-span-4 hidden lg:flex flex-col items-end justify-center">
          <div className="bg-oliva/80 backdrop-blur-xl border border-ouro/30 p-6 rounded-2xl shadow-2xl text-areia max-w-sm w-full space-y-4">
            <div className="flex items-center justify-between border-b border-areia/15 pb-3">
              <span className="text-xs uppercase font-montserrat tracking-widest text-ouro font-semibold">
                Navegação do Catálogo
              </span>
              <span className="font-mono text-xs text-areia/60">
                0{currentSlide + 1} / 0{slides.length}
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="font-cinzel font-bold text-base text-white uppercase leading-snug">
                {active.subtitle}
              </h4>
              <p className="text-xs text-areia/75 font-montserrat line-clamp-2">
                {active.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-2">
                <button
                  onClick={prevSlide}
                  className="p-2.5 rounded-full bg-white/10 hover:bg-terracota text-white transition-colors border border-white/15"
                  aria-label="Slide anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2.5 rounded-full bg-white/10 hover:bg-terracota text-white transition-colors border border-white/15"
                  aria-label="Próximo slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => onOpenVirtualTour(active.propertyIndex)}
                className="text-xs uppercase font-montserrat tracking-wider text-ouro hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>Ver em 360°</span>
                <Compass className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Indicadores de Slide na parte inferior */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full h-1.5 ${
              idx === currentSlide ? 'w-10 bg-ouro' : 'w-2.5 bg-areia/40 hover:bg-areia/70'
            }`}
            aria-label={`Ir para slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
