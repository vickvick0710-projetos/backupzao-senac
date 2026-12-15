import React, { useState } from 'react'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import PropertyGrid from '../components/PropertyGrid.jsx'
import WebXRFeatureSection from '../components/WebXRFeatureSection.jsx'
import Footer from '../components/Footer.jsx'
import VirtualTourModal from '../components/VirtualTourModal.jsx'
import ScheduleModal from '../components/ScheduleModal.jsx'
import AdminPanelModal from '../components/AdminPanelModal.jsx'
import { getStoredProperties, saveStoredProperties } from '../data/properties.js'
import { ShieldCheck, HeartHandshake, Award } from 'lucide-react'

export default function Home() {
  const [properties, setProperties] = useState(getStoredProperties)
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [selectedTourProperty, setSelectedTourProperty] = useState(null)
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false)
  const [targetScheduleProperty, setTargetScheduleProperty] = useState(null)
  const [adminModalOpen, setAdminModalOpen] = useState(false)

  const handleOpenVirtualTour = (propertyOrIndex) => {
    if (typeof propertyOrIndex === 'number') {
      setSelectedTourProperty(properties[propertyOrIndex] || properties[0])
    } else {
      setSelectedTourProperty(propertyOrIndex)
    }
  }

  const handleOpenScheduleModal = (property = null) => {
    setTargetScheduleProperty(property)
    setScheduleModalOpen(true)
  }

  const handleAddProperty = (newProperty) => {
    const updated = [newProperty, ...properties]
    setProperties(updated)
    saveStoredProperties(updated)
  }

  const handleDeleteProperty = (propertyId) => {
    const updated = properties.filter((p) => p.id !== propertyId)
    setProperties(updated)
    saveStoredProperties(updated)
  }

  const differentials = [
    {
      icon: Award,
      title: 'Curadoria Restrita',
      desc: 'Apenas propriedades que cumprem rigorosos critérios de valor arquitetônico, histórico e documental.'
    },
    {
      icon: ShieldCheck,
      title: 'Segurança Jurídica Total',
      desc: 'Auditoria minuciosa de títulos e certidões antes da apresentação de qualquer imóvel ao comprador.'
    },
    {
      icon: HeartHandshake,
      title: 'Private Brokerage',
      desc: 'Atendimento estritamente confidencial conduzido por especialistas com mais de 20 anos no mercado baiano.'
    }
  ]

  return (
    <div className="min-h-screen bg-areia text-oliva font-body selection:bg-terracota selection:text-white flex flex-col">
      {/* Header Fixo com Curadorias, Transição Suave e Área do Corretor */}
      <Header
        onOpenScheduleModal={() => handleOpenScheduleModal(null)}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Banner Hero Impactante em Tela Cheia */}
      <Hero
        onOpenVirtualTour={handleOpenVirtualTour}
        onOpenScheduleModal={() => handleOpenScheduleModal(properties[0])}
      />

      {/* Seção de Diferenciais Institucionais */}
      <section id="diferenciais" className="py-16 bg-white/70 border-b border-oliva/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {differentials.map((diff, index) => {
              const Icon = diff.icon
              return (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl">
                  <div className="p-3 rounded-lg bg-ouro/20 border border-ouro/40 text-oliva shrink-0">
                    <Icon className="w-6 h-6 text-terracota" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-cinzel text-lg font-bold text-oliva uppercase">
                      {diff.title}
                    </h3>
                    <p className="text-xs text-oliva/75 font-montserrat leading-relaxed">
                      {diff.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Seção de Grade com os Cards dos Imóveis e Mapa Interativo estilo Airbnb */}
      <PropertyGrid
        properties={properties}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onOpenVirtualTour={handleOpenVirtualTour}
        onScheduleVisit={(prop) => handleOpenScheduleModal(prop)}
      />

      {/* Seção Imersiva WebXR */}
      <WebXRFeatureSection onOpenVirtualTour={handleOpenVirtualTour} />

      {/* Footer Institucional */}
      <Footer
        onOpenScheduleModal={() => handleOpenScheduleModal(null)}
        onSelectCategory={setSelectedCategory}
      />

      {/* Modais Interativos */}
      {selectedTourProperty && (
        <VirtualTourModal
          property={selectedTourProperty}
          onClose={() => setSelectedTourProperty(null)}
          onScheduleVisit={(prop) => handleOpenScheduleModal(prop)}
        />
      )}

      {scheduleModalOpen && (
        <ScheduleModal
          property={targetScheduleProperty}
          onClose={() => {
            setScheduleModalOpen(false)
            setTargetScheduleProperty(null)
          }}
        />
      )}

      {/* Painel Administrativo de Corretores */}
      {adminModalOpen && (
        <AdminPanelModal
          properties={properties}
          onAddProperty={handleAddProperty}
          onDeleteProperty={handleDeleteProperty}
          onClose={() => setAdminModalOpen(false)}
        />
      )}
    </div>
  )
}
