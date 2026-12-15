import React, { useState } from 'react'
import { X, Maximize2, Compass, Eye, Sparkles, RotateCw, Volume2, VolumeX, ShieldCheck, MessageCircle } from 'lucide-react'
import PanoramicViewer360 from './PanoramicViewer360.jsx'

export default function VirtualTourModal({ property, onClose, onScheduleVisit }) {
  const [activeRoom, setActiveRoom] = useState('living')
  const [isMuted, setIsMuted] = useState(true)
  const [zoomLevel, setZoomLevel] = useState(1)

  if (!property) return null

  const rooms = [
    { id: 'living', name: 'Living Principal & Varanda', image: property.panoramaImage || property.image },
    { id: 'master', name: 'Suíte Master & Vista Panorâmica', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85' },
    { id: 'deck', name: 'Píer Náutico & Deck Rio Paraguaçu', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85' },
  ]

  const currentRoom = rooms.find((r) => r.id === activeRoom) || rooms[0]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-oliva-dark/95 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-oliva border border-ouro/40 rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-2xl relative">
        {/* Barra Superior do Modal */}
        <div className="bg-oliva-dark/90 px-4 sm:px-6 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-ouro/20 border border-ouro/40 text-ouro shrink-0">
              <Eye className="w-5 h-5 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="badge-prime text-[10px] !py-0.5">WebXR Imersivo 360°</span>
                <span className="text-white/60 text-xs hidden sm:inline">• Giroscópio & VR Box</span>
              </div>
              <h3 className="font-cinzel text-base sm:text-lg font-bold text-white uppercase tracking-wider truncate">
                {property.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 text-areia hover:text-white rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title={isMuted ? 'Ativar ambientação sonora' : 'Silenciar'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-ouro" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-areia hover:text-white rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Visualizador 360° Interativo com Suporte a Drag, Giroscópio e VR Box */}
        <div className="relative flex-1 bg-black overflow-hidden flex items-center justify-center">
          <PanoramicViewer360
            imageSrc={currentRoom.image}
            title={currentRoom.name}
            zoomLevel={zoomLevel}
            onResetZoom={() => setZoomLevel(1)}
          />

          {/* Hotspots Arquitetônicos */}
          <div className="absolute top-1/3 left-1/4 group/spot pointer-events-auto">
            <div className="w-6 h-6 rounded-full bg-ouro/90 border-2 border-white flex items-center justify-center text-oliva-dark cursor-pointer animate-bounce shadow-lg">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-oliva/95 text-areia border border-ouro/40 p-2.5 rounded-lg text-xs whitespace-nowrap shadow-xl opacity-0 group-hover/spot:opacity-100 transition-opacity pointer-events-none z-20">
              <p className="font-semibold text-ouro uppercase font-cinzel">Pé-direito Duplo 4.20m</p>
              <p className="text-[11px] text-white/80">Ventilação natural cruzada com vista rio</p>
            </div>
          </div>

          {/* Controles Flutuantes de Zoom */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/70 backdrop-blur-md border border-white/15 p-1.5 rounded-xl text-white z-20">
            <button
              onClick={() => setZoomLevel((z) => Math.min(z + 0.2, 1.8))}
              className="px-2.5 py-1 text-xs hover:bg-white/20 rounded font-mono"
              title="Aumentar zoom"
            >
              +
            </button>
            <span className="text-[11px] font-mono px-1">{Math.round(zoomLevel * 100)}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.max(z - 0.2, 1))}
              className="px-2.5 py-1 text-xs hover:bg-white/20 rounded font-mono"
              title="Diminuir zoom"
            >
              -
            </button>
            <div className="w-px h-4 bg-white/20 mx-1"></div>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1 hover:bg-white/20 rounded text-areia"
              title="Resetar visão"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Barra Inferior com Seletor de Ambientes & CTA */}
        <div className="bg-oliva-dark px-4 sm:px-6 py-3.5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-[11px] uppercase tracking-wider text-areia/60 font-montserrat mr-1 font-semibold shrink-0">
              Ambientes:
            </span>
            {rooms.map((room) => (
              <button
                key={room.id}
                onClick={() => {
                  setActiveRoom(room.id)
                  setZoomLevel(1)
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-montserrat uppercase tracking-wider whitespace-nowrap transition-colors ${
                  activeRoom === room.id
                    ? 'bg-ouro text-oliva-dark font-bold'
                    : 'bg-white/10 text-areia hover:bg-white/20'
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
            <div className="text-right hidden sm:block mr-2">
              <span className="text-[10px] text-areia/60 uppercase block font-montserrat">Investimento</span>
              <span className="font-cinzel text-base font-bold text-white">{property.price}</span>
            </div>

            {/* Botão Dinâmico WhatsApp Corretor */}
            <a
              href={`https://wa.me/${property.brokerPhone || '5575999887766'}?text=${encodeURIComponent(
                `Olá! Estou visualizando o Tour 360° da "${property.title}" e gostaria de atendimento.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 sm:px-3 sm:py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 text-xs font-semibold transition-colors shadow-sm"
              title="Falar com corretor via WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              onClick={() => {
                onClose()
                onScheduleVisit(property)
              }}
              className="btn-primary !px-4 !py-2.5 !text-xs whitespace-nowrap shadow-lg"
            >
              Agendar Visita Presencial
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
