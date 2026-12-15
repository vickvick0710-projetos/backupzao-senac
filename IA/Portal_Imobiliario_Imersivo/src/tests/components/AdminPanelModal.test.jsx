import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import AdminPanelModal from '../../components/AdminPanelModal.jsx'
import { propertiesData } from '../../data/properties.js'

describe('Componente AdminPanelModal: Área Restrita e Cadastro de Imóveis', () => {
  it('deve exibir inicialmente a tela de login para corretores', () => {
    render(
      <AdminPanelModal
        properties={propertiesData}
        onAddProperty={vi.fn()}
        onDeleteProperty={vi.fn()}
        onClose={vi.fn()}
      />
    )

    expect(screen.getByText(/autenticação de corretor/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /entrar no painel/i })).toBeInTheDocument()
  })

  it('deve autenticar o corretor e permitir cadastrar um novo imóvel', async () => {
    const user = userEvent.setup()
    const handleAdd = vi.fn()

    render(
      <AdminPanelModal
        properties={propertiesData}
        onAddProperty={handleAdd}
        onDeleteProperty={vi.fn()}
        onClose={vi.fn()}
      />
    )

    // Fazer login
    const loginBtn = screen.getByRole('button', { name: /entrar no painel/i })
    await user.click(loginBtn)

    // Aba de cadastro deve estar ativa
    expect(screen.getByText(/cadastrar novo imóvel/i)).toBeInTheDocument()

    // Preenche campos obrigatórios
    const titleInput = screen.getByPlaceholderText(/solar das águas do paraguaçu/i)
    const priceInput = screen.getByPlaceholderText(/r\$ 4\.500\.000/i)
    const areaInput = screen.getByPlaceholderText(/580 m²/i)
    const locationInput = screen.getByPlaceholderText(/cachoeira • orla histórica/i)

    await user.type(titleInput, 'Fazenda Imperial Engenho Novo')
    await user.type(priceInput, '7.200.000')
    await user.type(areaInput, '1200 m²')
    await user.type(locationInput, 'Santo Amaro • Zona Rural Histórica')

    const saveBtn = screen.getByRole('button', { name: /salvar e publicar no portal/i })
    await user.click(saveBtn)

    expect(handleAdd).toHaveBeenCalledTimes(1)
    expect(handleAdd).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Fazenda Imperial Engenho Novo',
        price: 'R$ 7.200.000',
        area: '1200 m²',
        location: 'Santo Amaro • Zona Rural Histórica',
        category: 'beira-rio'
      })
    )
  })
})
