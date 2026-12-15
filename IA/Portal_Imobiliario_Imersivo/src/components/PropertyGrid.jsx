import React, { useState } from 'react'
import { Sparkles, Search, SlidersHorizontal, LayoutGrid, Map } from 'lucide-react'
import PropertyCard from './PropertyCard.jsx'
import PropertyMap from './PropertyMap.jsx'

export default function PropertyGrid({
  properties,
  selectedCategory = 'todos',
  onSelectCategory,
  onOpenVirtualTour,
  onScheduleVisit
}) {
  const [localCategory, setLocalCategory] = useState(selectedCategory)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'map'

  // Mantém sincronia se selectedCategory vier via props
  const activeCategory = onSelectCategory ? selectedCategory : localCategory
  const setCategory = onSelectCategory || setLocalCategory

  const categories = [
    { id: 'todos', label: 'Todos os Imóveis' },
    { id: 'beira-rio', label: 'Mansões Beira-Rio' },
    { id: 'historico', label: 'Casarões Históricos' },
    { id: 'condominio', label: 'Condomínios Fechados' },
  ]

  const filteredProperties = properties.filter((property) => {
    const query = (searchQuery || '').trim().toLowerCase()
    const matchesCategory = activeCategory === 'todos' || property.category === activeCategory
    const matchesSearch =
      (property.title || '').toLowerCase().includes(query) ||
      (property.location || '').toLowerCase().includes(query) ||
      (property.description || '').toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  return (
    <section id="imoveis" className="py-24 bg-areia relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Cabeçalho da Seção com Título Serifado Nobre */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 badge-prime">
              <Sparkles className="w-3.5 h-3.5 text-ouro" />
              <span>Portfólio de Alto Padrão</span>
            </div>

            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-oliva leading-tight">
              Imóveis Selecionados no Recôncavo
            </h2>

            <p className="text-sm sm:text-base text-oliva/80 font-montserrat leading-relaxed">
              Curadoria exclusiva de mansões ribeirinhas, casarões históricos tombados e residências em condomínios de luxo. Cada propriedade conta com tour virtual tridimensional compatível com WebXR.
            </p>
          </div>

          {/* Barra de Busca Rápida e Alternador de Visão (Grade vs Mapa) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Alternador Grade vs Mapa estilo Airbnb */}
            <div className="inline-flex p-1 rounded-xl bg-white/80 border border-oliva/20 shadow-sm shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-montserrat uppercase font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-terracota text-white shadow-sm'
                    : 'text-oliva hover:text-terracota'
                }`}
                aria-label="Visualização em Grade"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grade</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-montserrat uppercase font-semibold transition-all ${
                  viewMode === 'map'
                    ? 'bg-terracota text-white shadow-sm'
                    : 'text-oliva hover:text-terracota'
                }`}
                aria-label="Busca por Mapa Interativo"
              >
                <Map className="w-3.5 h-3.5" />
                <span>Mapa</span>
              </button>
            </div>

            {/* Input de Busca */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-oliva/50 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por cidade ou nome..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/80 border border-oliva/20 rounded-lg pl-11 pr-4 py-3 text-xs text-oliva placeholder:text-oliva/50 focus:outline-none focus:ring-2 focus:ring-terracota/30 focus:border-terracota transition-all shadow-sm font-montserrat"
              />
            </div>
          </div>
        </div>

        {/* Barra de Filtros por Categoria */}
        <div className="flex flex-wrap items-center gap-2.5 pb-8 border-b border-oliva/15 mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-oliva/60 font-montserrat mr-2 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filtrar:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all duration-300 font-montserrat ${
                activeCategory === cat.id
                  ? 'bg-terracota text-white shadow-md'
                  : 'bg-white/70 text-oliva hover:bg-white hover:text-terracota border border-oliva/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Exibição: Mapa Interativo ou Grade de Cards */}
        {viewMode === 'map' ? (
          <div id="mapa-interativo" className="space-y-4">
            <div className="flex items-center justify-between text-xs text-oliva/70 font-montserrat">
              <span>Exibindo <strong>{filteredProperties.length}</strong> imóveis no mapa interativo</span>
              <button
                onClick={() => setViewMode('grid')}
                className="text-terracota font-bold hover:underline"
              >
                Voltar para visualização em grade
              </button>
            </div>

            <PropertyMap
              properties={filteredProperties}
              onOpenVirtualTour={onOpenVirtualTour}
              onScheduleVisit={onScheduleVisit}
            />
          </div>
        ) : (
          /* Grade de Cards dos Imóveis */
          filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onOpenVirtualTour={onOpenVirtualTour}
                  onScheduleVisit={onScheduleVisit}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white/60 border border-oliva/10 rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4">
              <p className="font-cinzel text-xl text-oliva uppercase font-bold">Nenhum imóvel encontrado</p>
              <p className="text-xs text-oliva/70 font-montserrat">
                Tente redefinir os filtros ou buscar por termos mais genéricos como "Cachoeira", "Solar" ou "Mansão".
              </p>
              <button
                onClick={() => {
                  setCategory('todos')
                  setSearchQuery('')
                }}
                className="btn-outline !py-2 !px-4 !text-xs"
              >
                Limpar Filtros
              </button>
            </div>
          )
        )}

        {/* Rodapé da Grade com Convite para Catálogo Reservado */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-oliva via-oliva-light/95 to-oliva text-areia border border-ouro/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-prime">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold uppercase text-white">
              Buscando um imóvel 'off-market' sob sigilo?
            </h3>
            <p className="text-xs text-areia/80 font-montserrat">
              Possuímos um acervo restrito de fazendas históricas e ilhas privadas com visitas mediante termo de confidencialidade.
            </p>
          </div>

          <button
            onClick={() => onScheduleVisit({ title: 'Acesso ao Catálogo Off-Market Exclusivo' })}
            className="btn-gold !px-6 !py-3 whitespace-nowrap !text-xs font-bold"
          >
            Acessar Catálogo Reservado
          </button>
        </div>
      </div>
    </section>
  )
}
