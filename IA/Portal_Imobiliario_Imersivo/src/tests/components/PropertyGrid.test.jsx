import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import PropertyGrid from '../../components/PropertyGrid.jsx'
import { propertiesData } from '../../data/properties.js'

describe('Componente PropertyGrid: Filtros, Busca e Ações', () => {
  it('deve renderizar todos os imóveis inicialmente', () => {
    render(
      <PropertyGrid
        properties={propertiesData}
        onOpenVirtualTour={vi.fn()}
        onScheduleVisit={vi.fn()}
      />
    )

    // Verifica se os títulos dos imóveis são renderizados
    propertiesData.forEach((property) => {
      expect(screen.getByText(property.title)).toBeInTheDocument()
    })
  })

  it('deve filtrar imóveis corretamente pela categoria selecionada', async () => {
    render(
      <PropertyGrid
        properties={propertiesData}
        onOpenVirtualTour={vi.fn()}
        onScheduleVisit={vi.fn()}
      />
    )

    // Clica na categoria 'Casarões Históricos'
    const historicoButton = screen.getByRole('button', { name: /casarões históricos/i })
    fireEvent.click(historicoButton)

    // Imóveis históricos devem estar visíveis
    const historicos = propertiesData.filter((p) => p.category === 'historico')
    historicos.forEach((p) => {
      expect(screen.getByText(p.title)).toBeInTheDocument()
    })

    // Imóvel beira-rio não deve estar visível
    const beiraRio = propertiesData.find((p) => p.category === 'beira-rio')
    if (beiraRio) {
      expect(screen.queryByText(beiraRio.title)).not.toBeInTheDocument()
    }
  })

  it('deve filtrar imóveis por termo de busca no input (case insensitive)', async () => {
    const user = userEvent.setup()
    render(
      <PropertyGrid
        properties={propertiesData}
        onOpenVirtualTour={vi.fn()}
        onScheduleVisit={vi.fn()}
      />
    )

    const searchInput = screen.getByPlaceholderText(/buscar por cidade ou nome/i)
    await user.type(searchInput, 'paraguaçu')

    // Deve exibir imóveis com Paraguaçu no título, localização ou descrição
    expect(screen.getByText(/Mansão Solar do Paraguaçu/i)).toBeInTheDocument()
    expect(screen.queryByText(/Villa Mandacaru do Vale/i)).not.toBeInTheDocument()
  })

  it('deve exibir mensagem de estado vazio (Empty State) quando nenhum imóvel for encontrado e permitir limpar filtros', async () => {
    const user = userEvent.setup()
    render(
      <PropertyGrid
        properties={propertiesData}
        onOpenVirtualTour={vi.fn()}
        onScheduleVisit={vi.fn()}
      />
    )

    const searchInput = screen.getByPlaceholderText(/buscar por cidade ou nome/i)
    await user.type(searchInput, 'TermoInexistenteXYZ123')

    expect(screen.getByText(/nenhum imóvel encontrado/i)).toBeInTheDocument()

    // Clicar em Limpar Filtros
    const clearButton = screen.getByRole('button', { name: /limpar filtros/i })
    await user.click(clearButton)

    // Campo de busca deve ter sido resetado e os imóveis retornam
    expect(searchInput.value).toBe('')
    expect(screen.getByText(/Mansão Solar do Paraguaçu/i)).toBeInTheDocument()
  })

  it('deve acionar as callbacks onScheduleVisit e onOpenVirtualTour ao clicar nos botões do card', async () => {
    const user = userEvent.setup()
    const handleSchedule = vi.fn()
    const handleTour = vi.fn()

    render(
      <PropertyGrid
        properties={propertiesData}
        onOpenVirtualTour={handleTour}
        onScheduleVisit={handleSchedule}
      />
    )

    // Agendar Visita
    const scheduleButtons = screen.getAllByRole('button', { name: /agendar visita/i })
    await user.click(scheduleButtons[0])
    expect(handleSchedule).toHaveBeenCalledWith(propertiesData[0])

    // Tour WebXR 360°
    const tourButtons = screen.getAllByRole('button', { name: /tour webxr 360°/i })
    await user.click(tourButtons[0])
    expect(handleTour).toHaveBeenCalledWith(propertiesData[0])
  })

  it('não deve quebrar a aplicação caso propriedades contenham campos opcionais, nulos ou indefinidos na busca', async () => {
    const user = userEvent.setup()
    const incompleteProperties = [
      {
        id: 99,
        title: 'Solar Teste Nulo',
        category: 'beira-rio',
        categoryLabel: 'Mansões Beira-Rio',
        location: 'Cachoeira',
        price: 'R$ 1.000.000',
        beds: 2,
        baths: 2,
        cars: 1,
        area: '200 m²',
        tag: 'Destaque',
        tagType: 'gold',
        image: 'https://example.com/img.jpg',
        description: null, // Nulo
        hasWebXR: true,
      }
    ]

    render(
      <PropertyGrid
        properties={incompleteProperties}
        onOpenVirtualTour={vi.fn()}
        onScheduleVisit={vi.fn()}
      />
    )

    const searchInput = screen.getByPlaceholderText(/buscar por cidade ou nome/i)
    // Digita um termo não presente no título para forçar avaliação do description
    await user.type(searchInput, 'piscina')

    expect(screen.getByText(/nenhum imóvel encontrado/i)).toBeInTheDocument()
  })
})
