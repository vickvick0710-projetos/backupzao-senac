import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Header from '../../components/Header.jsx'

describe('Componente Header: Curadorias e Acesso Administrativo', () => {
  it('deve chamar onSelectCategory com a categoria correta ao clicar nos botões de curadoria', async () => {
    const user = userEvent.setup()
    const handleSelectCategory = vi.fn()

    render(
      <Header
        onOpenScheduleModal={vi.fn()}
        onSelectCategory={handleSelectCategory}
        onOpenAdmin={vi.fn()}
      />
    )

    const beiraRioBtn = screen.getByRole('button', { name: /mansões beira-rio/i })
    await user.click(beiraRioBtn)
    expect(handleSelectCategory).toHaveBeenCalledWith('beira-rio')

    const historicoBtn = screen.getByRole('button', { name: /casarões históricos/i })
    await user.click(historicoBtn)
    expect(handleSelectCategory).toHaveBeenCalledWith('historico')

    const condominioBtn = screen.getByRole('button', { name: /condomínios fechados/i })
    await user.click(condominioBtn)
    expect(handleSelectCategory).toHaveBeenCalledWith('condominio')
  })

  it('deve chamar onOpenAdmin ao clicar em Área do Corretor', async () => {
    const user = userEvent.setup()
    const handleOpenAdmin = vi.fn()

    render(
      <Header
        onOpenScheduleModal={vi.fn()}
        onSelectCategory={vi.fn()}
        onOpenAdmin={handleOpenAdmin}
      />
    )

    const adminBtn = screen.getByTitle(/acessar painel administrativo de corretores/i)
    await user.click(adminBtn)

    expect(handleOpenAdmin).toHaveBeenCalledTimes(1)
  })
})
