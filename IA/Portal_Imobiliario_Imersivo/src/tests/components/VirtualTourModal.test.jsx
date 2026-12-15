import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import VirtualTourModal from '../../components/VirtualTourModal.jsx'
import { propertiesData } from '../../data/properties.js'

describe('Componente VirtualTourModal: Navegação Imersiva e Controles WebXR', () => {
  const mockProperty = propertiesData[0]

  it('deve retornar null e não renderizar quando a propriedade for nula', () => {
    const { container } = render(<VirtualTourModal property={null} onClose={vi.fn()} onScheduleVisit={vi.fn()} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('deve renderizar o título do imóvel e o ambiente inicial ("Living Principal & Varanda")', () => {
    render(<VirtualTourModal property={mockProperty} onClose={vi.fn()} onScheduleVisit={vi.fn()} />)

    expect(screen.getByText(mockProperty.title)).toBeInTheDocument()
    expect(screen.getByText(/webxr imersivo 360°/i)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /living principal & varanda/i })).toBeInTheDocument()
  })

  it('deve permitir trocar de ambiente e resetar o zoom para 100%', async () => {
    const user = userEvent.setup()
    render(<VirtualTourModal property={mockProperty} onClose={vi.fn()} onScheduleVisit={vi.fn()} />)

    // Aumenta o zoom no primeiro cômodo
    const zoomInBtn = screen.getByRole('button', { name: '+' })
    await user.click(zoomInBtn)
    expect(screen.getByText('120%')).toBeInTheDocument()

    // Troca para o ambiente Suíte Master
    const masterRoomBtn = screen.getByRole('button', { name: /suíte master/i })
    await user.click(masterRoomBtn)

    // Canvas do novo ambiente deve estar presente com o label atualizado
    expect(screen.getByRole('img', { name: /suíte master & vista panorâmica/i })).toBeInTheDocument()
    // O zoom deve ter voltado para 100%
    expect(screen.getByText('100%')).toBeInTheDocument()
  })

  it('deve respeitar os limites de zoom máximo (180%) e mínimo (100%)', async () => {
    const user = userEvent.setup()
    render(<VirtualTourModal property={mockProperty} onClose={vi.fn()} onScheduleVisit={vi.fn()} />)

    const zoomInBtn = screen.getByRole('button', { name: '+' })
    const zoomOutBtn = screen.getByRole('button', { name: '-' })

    // Não deve descer abaixo de 100% ao clicar em menos
    await user.click(zoomOutBtn)
    expect(screen.getByText('100%')).toBeInTheDocument()

    // Clica várias vezes no mais para atingir o teto de 1.8 (180%)
    for (let i = 0; i < 6; i++) {
      await user.click(zoomInBtn)
    }
    expect(screen.getByText('180%')).toBeInTheDocument()

    // Mais um clique não deve ultrapassar 180%
    await user.click(zoomInBtn)
    expect(screen.getByText('180%')).toBeInTheDocument()
  })

  it('deve alternar o estado de áudio (mudo / ativado)', async () => {
    const user = userEvent.setup()
    render(<VirtualTourModal property={mockProperty} onClose={vi.fn()} onScheduleVisit={vi.fn()} />)

    const soundBtn = screen.getByTitle(/ativar ambientação sonora/i)
    await user.click(soundBtn)

    expect(screen.getByTitle(/silenciar/i)).toBeInTheDocument()
  })

  it('deve acionar onClose e onScheduleVisit com o imóvel ao clicar em "Agendar Visita Presencial"', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()
    const handleSchedule = vi.fn()

    render(
      <VirtualTourModal
        property={mockProperty}
        onClose={handleClose}
        onScheduleVisit={handleSchedule}
      />
    )

    const scheduleBtn = screen.getByRole('button', { name: /agendar visita presencial/i })
    await user.click(scheduleBtn)

    expect(handleClose).toHaveBeenCalled()
    expect(handleSchedule).toHaveBeenCalledWith(mockProperty)
  })
})
