import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import ScheduleModal, { formatPhoneNumber } from '../../components/ScheduleModal.jsx'
import { propertiesData } from '../../data/properties.js'

describe('Validação de Telefone e WhatsApp no ScheduleModal', () => {
  it('função helper formatPhoneNumber deve aplicar a máscara brasileira corretamente', () => {
    expect(formatPhoneNumber('75')).toBe('(75')
    expect(formatPhoneNumber('7598')).toBe('(75) 98')
    expect(formatPhoneNumber('75988887777')).toBe('(75) 98888-7777')
    expect(formatPhoneNumber('7536214455')).toBe('(75) 3621-4455')
    expect(formatPhoneNumber('abc123def456')).toBe('(12) 3456')
  })

  it('deve formatar o campo de telefone automaticamente à medida que o usuário digita', async () => {
    const user = userEvent.setup()
    render(<ScheduleModal property={propertiesData[0]} onClose={vi.fn()} />)

    const phoneInput = screen.getByPlaceholderText(/\(75\) 99999-9999/i)
    await user.type(phoneInput, '75999887766')

    expect(phoneInput).toHaveValue('(75) 99988-7766')
  })

  it('deve exibir botão de contato direto no WhatsApp do corretor quando o imóvel possuir brokerPhone', () => {
    render(<ScheduleModal property={propertiesData[0]} onClose={vi.fn()} />)

    const whatsappLink = screen.getByRole('link', { name: /abrir whatsapp/i })
    expect(whatsappLink).toBeInTheDocument()
    expect(whatsappLink).toHaveAttribute('href', expect.stringContaining('wa.me/5575999887711'))
  })
})
