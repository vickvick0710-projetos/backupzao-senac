import React from 'react'
import { MapPin, Bed, Bath, Car, Maximize2, Eye, Sparkles, Calendar, MessageCircle } from 'lucide-react'

export default function PropertyCard({ property, onOpenVirtualTour, onScheduleVisit }) {
  const getBadgeClass = (tagType) => {
    switch (tagType) {
      case 'gold':
        return 'bg-ouro/90 text-oliva-dark border-ouro font-semibold'
      case 'terracota':
        return 'bg-terracota text-white border-terracota-light font-semibold'
      default:
        return 'bg-oliva/80 text-areia border-white/20'
    }
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-prime border border-oliva/10 group hover:shadow-prime-hover transition-all duration-500 flex flex-col justify-between">
      {/* Imagem do Imóvel & Badges */}
      <div className="relative h-72 overflow-hidden bg-oliva-dark">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Gradiente de proteção para legibilidade dos badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-oliva-dark/80 via-transparent to-black/30 pointer-events-none"></div>

        {/* Tag Superior de Exclusividade */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider backdrop-blur-md border shadow-sm ${getBadgeClass(
              property.tagType
            )}`}
          >
            {property.tagType === 'gold' && <Sparkles className="w-3 h-3 text-oliva-dark" />}
            {property.tag}
          </span>
        </div>

        {/* Botão Flutuante de Tour WebXR 360° */}
        {property.hasWebXR && (
          <button
            onClick={() => onOpenVirtualTour(property)}
            className="absolute bottom-4 right-4 bg-terracota hover:bg-terracota-dark text-white text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 transition-all transform hover:scale-105"
            title="Abrir Tour Virtual 360° em WebXR"
          >
            <Eye className="w-3.5 h-3.5 animate-pulse" />
            <span>Tour WebXR 360°</span>
          </button>
        )}

        {/* Localização em destaque sobre a imagem */}
        <div className="absolute bottom-4 left-4 text-areia text-xs flex items-center gap-1 font-montserrat">
          <MapPin className="w-3.5 h-3.5 text-ouro" />
          <span className="font-medium tracking-wide drop-shadow-sm">{property.location}</span>
        </div>
      </div>

      {/* Conteúdo do Card */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracota font-montserrat block">
            {property.categoryLabel}
          </span>

          {/* Título com Fonte Serifada Nobre (Cinzel / Playfair Display) */}
          <h3 className="font-cinzel text-xl md:text-2xl font-bold uppercase text-oliva group-hover:text-terracota transition-colors line-clamp-1">
            {property.title}
          </h3>

          <p className="text-xs text-oliva/75 font-montserrat leading-relaxed line-clamp-2">
            {property.description}
          </p>
        </div>

        {/* Especificações da Propriedade */}
        <div className="grid grid-cols-4 gap-2 py-3 border-y border-oliva/10 text-xs text-oliva font-montserrat">
          <div className="flex flex-col items-center justify-center p-2 rounded bg-areia-light/50">
            <Bed className="w-4 h-4 text-terracota mb-1" />
            <span className="font-semibold text-oliva">{property.beds}</span>
            <span className="text-[10px] text-oliva/60 uppercase">Suítes</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded bg-areia-light/50">
            <Bath className="w-4 h-4 text-terracota mb-1" />
            <span className="font-semibold text-oliva">{property.baths}</span>
            <span className="text-[10px] text-oliva/60 uppercase">Banhos</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded bg-areia-light/50">
            <Car className="w-4 h-4 text-terracota mb-1" />
            <span className="font-semibold text-oliva">{property.cars}</span>
            <span className="text-[10px] text-oliva/60 uppercase">Vagas</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded bg-areia-light/50">
            <Maximize2 className="w-4 h-4 text-terracota mb-1" />
            <span className="font-semibold text-oliva">{property.area}</span>
            <span className="text-[10px] text-oliva/60 uppercase">Área</span>
          </div>
        </div>

        {/* Rodapé do Card: Valor & CTA em Terracota */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-oliva/60 font-montserrat block">
              Investimento
            </span>
            <span className="font-cinzel text-xl sm:text-2xl font-bold text-oliva tracking-tight">
              {property.price}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${property.brokerPhone || '5575999887766'}?text=${encodeURIComponent(
                `Olá! Tenho interesse no imóvel "${property.title}" (${property.location}) anunciado no Recôncavo Prime.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm flex items-center justify-center"
              title={`Falar com ${property.brokerName || 'Corretor Prime'} no WhatsApp`}
              aria-label="WhatsApp do Corretor"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => onScheduleVisit(property)}
              aria-label="Agendar Visita"
              className="btn-primary !px-3.5 !py-2.5 !text-xs whitespace-nowrap shadow-sm hover:shadow-prime-hover"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Agendar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
