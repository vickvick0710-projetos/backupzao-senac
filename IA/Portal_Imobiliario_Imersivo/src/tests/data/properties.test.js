import { describe, it, expect } from 'vitest'
import { propertiesData } from '../../data/properties.js'

describe('Contrato de Dados e Schema: propertiesData', () => {
  it('deve conter uma lista não vazia de propriedades', () => {
    expect(Array.isArray(propertiesData)).toBe(true)
    expect(propertiesData.length).toBeGreaterThan(0)
  })

  it('deve garantir que todos os IDs sejam numéricos, positivos e únicos', () => {
    const ids = propertiesData.map((p) => p.id)
    const uniqueIds = new Set(ids)

    expect(ids.length).toBe(uniqueIds.size)
    ids.forEach((id) => {
      expect(typeof id).toBe('number')
      expect(id).toBeGreaterThan(0)
    })
  })

  it('deve garantir que todos os campos obrigatórios estejam presentes e válidos', () => {
    const validCategories = ['beira-rio', 'condominio', 'historico']
    const validTagTypes = ['gold', 'terracota', 'default']

    propertiesData.forEach((property) => {
      // Título e Descrição
      expect(property.title).toBeDefined()
      expect(typeof property.title).toBe('string')
      expect(property.title.trim().length).toBeGreaterThan(3)

      expect(property.description).toBeDefined()
      expect(typeof property.description).toBe('string')
      expect(property.description.trim().length).toBeGreaterThan(10)

      // Categoria
      expect(validCategories).toContain(property.category)
      expect(typeof property.categoryLabel).toBe('string')
      expect(property.categoryLabel.trim().length).toBeGreaterThan(0)

      // Localização e Preço
      expect(typeof property.location).toBe('string')
      expect(property.location).toMatch(/•/)
      expect(property.price).toMatch(/^R\$\s?[\d.,]+/)

      // Métricas estruturais
      expect(property.beds).toBeGreaterThanOrEqual(1)
      expect(property.baths).toBeGreaterThanOrEqual(1)
      expect(property.cars).toBeGreaterThanOrEqual(0)
      expect(property.area).toMatch(/\d+\s*m²/)

      // Tags e WebXR
      expect(validTagTypes).toContain(property.tagType)
      expect(typeof property.tag).toBe('string')
      expect(typeof property.hasWebXR).toBe('boolean')

      // Mídia
      expect(property.image).toMatch(/^https?:\/\/.+/)
      expect(property.panoramaImage).toMatch(/^https?:\/\/.+/)

      // Geolocalização e Corretor
      expect(typeof property.lat).toBe('number')
      expect(typeof property.lng).toBe('number')
      expect(property.brokerPhone).toMatch(/^55\d{10,11}$/)
    })
  })
})
