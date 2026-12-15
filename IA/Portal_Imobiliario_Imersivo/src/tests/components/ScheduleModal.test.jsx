import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import ScheduleModal from '../../components/ScheduleModal.jsx'
import { propertiesData } from '../../data/properties.js'

describe('Componente ScheduleModal: Agendamento VIP e Validação de Fluxo', () => {
  const mockProperty = propertiesData[0]

  it('deve renderizar o modal com os dados do imóvel especificado', () => {
    render(<ScheduleModal property={mockProperty} onClose={vi.fn()} />)

    expect(screen.getByText(/agendar visita exclusiva/i)).toBeInTheDocument()
    expect(screen.getByText(mockProperty.title)).toBeInTheDocument()
  })

  it('deve renderizar o modal genérico quando nenhuma propriedade específica for passada', () => {
    render(<ScheduleModal property={null} onClose={vi.fn()} />)

    expect(screen.getByText(/agendar visita exclusiva/i)).toBeInTheDocument()
    expect(screen.queryByText(/imóvel:/i)).not.toBeInTheDocument()
  })

  it('deve alternar a seleção entre Visita Presencial e Tour WebXR', async () => {
    const user = userEvent.setup()
    render(<ScheduleModal property={mockProperty} onClose={vi.fn()} />)

    const btnWebXR = screen.getByRole('button', { name: /tour webxr guiado/i })
    const btnPresencial = screen.getByRole('button', { name: /visita presencial vip/i })

    // Inicialmente presencial está selecionado (classe bg-terracota)
    expect(btnPresencial).toHaveClass('bg-terracota')

    // Alterna para WebXR
    await user.click(btnWebXR)
    expect(btnWebXR).toHaveClass('bg-ouro')
  })

  it('deve permitir preenchimento de campos e submissão com sucesso', async () => {
    const user = userEvent.setup()
    render(<ScheduleModal property={mockProperty} onClose={vi.fn()} />)

    const inputName = screen.getByPlaceholderText(/carlos albuquerque/i)
    const inputPhone = screen.getByPlaceholderText(/\(75\) 99999-9999/i)
    const inputEmail = screen.getByPlaceholderText(/seuemail@exemplo.com/i)

    await user.type(inputName, 'Dra. Helena Barreto')
    await user.type(inputPhone, '(75) 98888-7777')
    await user.type(inputEmail, 'helena.barreto@prime.com.br')

    expect(inputName).toHaveValue('Dra. Helena Barreto')
    expect(inputPhone).toHaveValue('(75) 98888-7777')
    expect(inputEmail).toHaveValue('helena.barreto@prime.com.br')

    const submitBtn = screen.getByRole('button', { name: /confirmar agendamento/i })
    await user.click(submitBtn)

    // Tela de confirmação deve aparecer
    expect(screen.getByText(/solicitação recebida com sucesso/i)).toBeInTheDocument()
    expect(screen.getByText(/Dra. Helena Barreto/i)).toBeInTheDocument()
  })

  it('deve chamar onClose ao clicar no botão fechar (X) ou no botão Concluir', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()

    const { rerender } = render(<ScheduleModal property={mockProperty} onClose={handleClose} />)

    // Clica no botão X
    const closeBtn = screen.getByRole('button', { name: /fechar/i })
    await user.click(closeBtn)
    expect(handleClose).toHaveBeenCalledTimes(1)

    // Rerender e conclui o formulário para testar o botão Concluir
    rerender(<ScheduleModal property={mockProperty} onClose={handleClose} />)
    const inputName = screen.getByPlaceholderText(/carlos albuquerque/i)
    const inputPhone = screen.getByPlaceholderText(/\(75\) 99999-9999/i)
    const inputEmail = screen.getByPlaceholderText(/seuemail@exemplo.com/i)

    await user.type(inputName, 'Ana')
    await user.type(inputPhone, '123')
    await user.type(inputEmail, 'a@b.com')

    const submitBtn = screen.getByRole('button', { name: /confirmar agendamento/i })
    await user.click(submitBtn)

    const concluirBtn = screen.getByRole('button', { name: /concluir/i })
    await user.click(concluirBtn)
    expect(handleClose).toHaveBeenCalledTimes(2)
  })
})
