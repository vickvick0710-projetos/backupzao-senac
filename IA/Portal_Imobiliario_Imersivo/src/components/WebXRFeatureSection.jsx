import React from 'react'
import { Eye, Sparkles, Compass, ShieldCheck, ArrowRight, Laptop, Smartphone, Glasses } from 'lucide-react'

export default function WebXRFeatureSection({ onOpenVirtualTour }) {
  const devices = [
    {
      icon: Glasses,
      title: 'Óculos VR & Headsets',
      desc: 'Meta Quest 3, Apple Vision Pro e Pico 4 com imersão total 6DoF.'
    },
    {
      icon: Laptop,
      title: 'Desktop & Navegador',
      desc: 'Navegação fluida em alta resolução com mouse e teclado em 60fps.'
    },
    {
      icon: Smartphone,
      title: 'Smartphones & Tablets',
      desc: 'Giroscópio integrado para você apontar o celular e explorar os cômodos.'
    }
  ]

  return (
    <section id="experiencia-webxr" className="py-24 bg-oliva text-areia relative overflow-hidden border-b border-ouro/25">
      {/* Elementos Decorativos de Fundo */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-ouro/10 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-terracota/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Coluna Texto */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ouro/15 border border-ouro/40 text-ouro text-xs uppercase tracking-widest font-semibold font-montserrat">
              <Sparkles className="w-4 h-4 text-ouro" />
              <span>Inovação Tecnológica Patenteada</span>
            </div>

            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white leading-tight">
              A Revolução Imersiva do WebXR Chegou ao Recôncavo
            </h2>

            <p className="text-sm sm:text-base text-areia/80 font-montserrat leading-relaxed font-light">
              Eliminamos as barreiras geográficas para investidores de todo o Brasil e do mundo. 
              Caminhe pelos pátios coloniais, verifique a insolação da piscina e admire a vista do Rio Paraguaçu em escala real através do seu navegador ou dispositivo de realidade virtual.
            </p>

            {/* Grid dos Dispositivos Compatíveis */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {devices.map((device, idx) => {
                const Icon = device.icon
                return (
                  <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <Icon className="w-5 h-5 text-ouro" />
                    <h4 className="font-cinzel text-xs font-bold uppercase text-white tracking-wider">
                      {device.title}
                    </h4>
                    <p className="text-[11px] text-areia/70 font-montserrat leading-normal">
                      {device.desc}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Botão de CTA em Terracota */}
            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={() => onOpenVirtualTour(0)}
                className="btn-primary !px-7 !py-4 !text-xs group"
              >
                <Eye className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>Testar Demonstração WebXR</span>
              </button>
            </div>
          </div>

          {/* Coluna Visual: Mockup Interativo 3D com Moldura Nobre */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border-2 border-ouro/40 shadow-2xl bg-black group">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Demonstração WebXR"
                className="w-full h-[440px] object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-oliva-dark/90 via-transparent to-black/40"></div>

              {/* Tag Superior */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-xs text-ouro border border-ouro/30 font-montserrat flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Renderização WebXR Ativa • 60 FPS</span>
              </div>

              {/* Botão Central de Play no Tour */}
              <button
                onClick={() => onOpenVirtualTour(0)}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-terracota/90 hover:bg-terracota text-white flex flex-col items-center justify-center gap-1 shadow-2xl transition-transform hover:scale-110 border-2 border-white/40 cursor-pointer"
                aria-label="Abrir tour virtual"
              >
                <Eye className="w-7 h-7" />
                <span className="text-[10px] font-bold uppercase tracking-wider font-montserrat">Tour 360°</span>
              </button>

              {/* Legenda Inferior */}
              <div className="absolute bottom-4 left-4 right-4 bg-oliva/80 backdrop-blur-md border border-white/10 p-3 rounded-xl flex items-center justify-between text-xs font-montserrat">
                <div>
                  <span className="text-white font-semibold block uppercase">Mansão Solar do Paraguaçu</span>
                  <span className="text-areia/70 text-[11px]">Tour em Alta Resolução • Living & Cais</span>
                </div>
                <span className="text-ouro font-bold uppercase tracking-wider text-[11px]">Clique para Iniciar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
