import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Eye, Calendar, Sparkles, MapPin, X } from 'lucide-react'

export default function PropertyMap({ properties, onOpenVirtualTour, onScheduleVisit }) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])
  const [selectedProperty, setSelectedProperty] = useState(null)

  useEffect(() => {
    if (!mapContainerRef.current) return

    // Evita reinicialização do mapa
    if (!mapInstanceRef.current) {
      // Centro geográfico do Recôncavo Baiano (Cachoeira / São Félix / Baía de Todos-os-Santos)
      const map = L.map(mapContainerRef.current, {
        center: [-12.6035, -38.9648],
        zoom: 10,
        scrollWheelZoom: false,
        attributionControl: false
      })

      // Camada de tiles CartoDB Positron (clean, elegante e de alta performance)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd',
      }).addTo(map)

      mapInstanceRef.current = map
    }

    const map = mapInstanceRef.current

    // Limpa marcadores anteriores
    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []

    // Adiciona marcadores estilo Airbnb com preço em pílula
    properties.forEach((property) => {
      if (typeof property.lat !== 'number' || typeof property.lng !== 'number') return

      // Pílula com o preço em destaque
      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="
            background: #283618;
            color: #FEFAE0;
            border: 2px solid #D4AF37;
            padding: 4px 8px;
            border-radius: 9999px;
            font-family: 'Cinzel', serif;
            font-size: 11px;
            font-weight: 700;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            white-space: nowrap;
            cursor: pointer;
            transform: translate(-50%, -50%);
            display: inline-flex;
            align-items: center;
            gap: 4px;
            transition: all 0.2s ease;
          " onmouseover="this.style.transform='translate(-50%, -50%) scale(1.1)'; this.style.background='#BC6C25';"
             onmouseout="this.style.transform='translate(-50%, -50%) scale(1)'; this.style.background='#283618';">
            <span>${property.price}</span>
          </div>
        `,
        iconSize: [0, 0]
      })

      const marker = L.marker([property.lat, property.lng], { icon: customIcon }).addTo(map)

      marker.on('click', () => {
        setSelectedProperty(property)
        map.flyTo([property.lat, property.lng], 13, { duration: 1.2 })
      })

      markersRef.current.push(marker)
    })

    return () => {
      // Manter instância enquanto o componente existir
    }
  }, [properties])

  return (
    <div className="relative w-full h-[520px] rounded-2xl overflow-hidden border border-oliva/15 shadow-prime">
      {/* Contêiner do Mapa Leaflet */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Cabeçalho Flutuante do Mapa */}
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-oliva/10 shadow-md text-xs text-oliva font-montserrat flex items-center gap-2">
        <MapPin className="w-4 h-4 text-terracota" />
        <span className="font-semibold">Navegação Georreferenciada no Recôncavo Baiano</span>
      </div>

      {/* Card Flutuante de Detalhes do Imóvel Selecionado (Estilo Airbnb) */}
      {selectedProperty && (
        <div className="absolute bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-10 bg-white rounded-2xl p-4 shadow-2xl border border-ouro/40 animate-in slide-in-from-bottom-6 duration-300">
          <button
            onClick={() => setSelectedProperty(null)}
            className="absolute top-3 right-3 p-1 rounded-full bg-black/10 hover:bg-black/20 text-oliva transition-colors z-10"
            aria-label="Fechar prévia"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex gap-3">
            <img
              src={selectedProperty.image}
              alt={selectedProperty.title}
              className="w-24 h-24 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-terracota font-montserrat">
                  {selectedProperty.categoryLabel}
                </span>
                <h4 className="font-cinzel text-sm font-bold text-oliva uppercase truncate">
                  {selectedProperty.title}
                </h4>
                <p className="text-[11px] text-oliva/70 font-montserrat truncate mt-0.5">
                  {selectedProperty.location}
                </p>
              </div>

              <div className="font-cinzel text-base font-bold text-oliva mt-1">
                {selectedProperty.price}
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-oliva/10 flex items-center justify-between gap-2">
            {selectedProperty.hasWebXR && (
              <button
                onClick={() => onOpenVirtualTour(selectedProperty)}
                className="btn-outline !py-1.5 !px-3 !text-[11px] flex items-center gap-1.5 font-bold"
              >
                <Eye className="w-3.5 h-3.5 text-ouro" />
                <span>Tour 360°</span>
              </button>
            )}

            <button
              onClick={() => onScheduleVisit(selectedProperty)}
              className="btn-primary !py-1.5 !px-3 !text-[11px] flex items-center gap-1.5 ml-auto"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Agendar</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
