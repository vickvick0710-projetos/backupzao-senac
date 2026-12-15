import React, { useState } from 'react'
import { X, Lock, User, PlusCircle, CheckCircle2, ShieldCheck, Trash2, Home, MapPin, Sparkles } from 'lucide-react'

export default function AdminPanelModal({ properties, onAddProperty, onDeleteProperty, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginEmail, setLoginEmail] = useState('corretor@reconcavoprime.com.br')
  const [loginPassword, setLoginPassword] = useState('prime2026')
  const [loginError, setLoginError] = useState('')

  const [activeTab, setActiveTab] = useState('novo') // 'novo' | 'lista'
  const [feedbackSuccess, setFeedbackSuccess] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    category: 'beira-rio',
    location: '',
    price: '',
    beds: 4,
    baths: 4,
    cars: 2,
    area: '',
    tag: 'Exclusividade Prime',
    tagType: 'gold',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    panoramaImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
    hasWebXR: true,
    lat: -12.6035,
    lng: -38.9648,
    brokerPhone: '5575999887711',
    brokerName: 'Rodrigo Mendonça',
    description: ''
  })

  const handleLogin = (e) => {
    e.preventDefault()
    if (loginEmail.trim() && loginPassword.trim()) {
      setIsAuthenticated(true)
      setLoginError('')
    } else {
      setLoginError('Por favor, informe credenciais válidas.')
    }
  }

  const handleSaveProperty = (e) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.location.trim() || !formData.price.trim()) {
      alert('Preencha os campos obrigatórios (Título, Localização e Preço).')
      return
    }

    const categoryLabels = {
      'beira-rio': 'Mansões Beira-Rio',
      'historico': 'Casarões Históricos',
      'condominio': 'Condomínios Fechados'
    }

    const newProp = {
      ...formData,
      id: Date.now(),
      beds: Number(formData.beds) || 1,
      baths: Number(formData.baths) || 1,
      cars: Number(formData.cars) || 0,
      area: formData.area.includes('m²') ? formData.area : `${formData.area} m²`,
      price: formData.price.startsWith('R$') ? formData.price : `R$ ${formData.price}`,
      categoryLabel: categoryLabels[formData.category] || 'Alto Padrão',
      featured: false
    }

    onAddProperty(newProp)
    setFeedbackSuccess(`Imóvel "${newProp.title}" cadastrado com sucesso no catálogo!`)
    setTimeout(() => setFeedbackSuccess(''), 4000)

    // Reset formulário
    setFormData({
      title: '',
      category: 'beira-rio',
      location: '',
      price: '',
      beds: 4,
      baths: 4,
      cars: 2,
      area: '',
      tag: 'Exclusividade Prime',
      tagType: 'gold',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      panoramaImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
      hasWebXR: true,
      lat: -12.6035,
      lng: -38.9648,
      brokerPhone: '5575999887711',
      brokerName: 'Rodrigo Mendonça',
      description: ''
    })
    setActiveTab('lista')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-oliva-dark/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-areia border border-ouro/40 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative">
        {/* Cabeçalho do Painel */}
        <div className="bg-oliva text-areia px-6 py-4 flex items-center justify-between border-b border-ouro/30">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-ouro/20 border border-ouro/40 text-ouro">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="badge-prime text-[10px] !py-0.5">Acesso Restrito</span>
              <h3 className="font-cinzel text-lg sm:text-xl font-bold uppercase text-white">
                Painel Administrativo do Corretor
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-areia hover:text-white rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Fechar painel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Conteúdo: Login ou Gerenciador */}
        <div className="p-6 overflow-y-auto flex-1">
          {!isAuthenticated ? (
            <div className="max-w-md mx-auto py-8 space-y-6">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-ouro/20 border border-ouro/40 text-ouro mx-auto flex items-center justify-center">
                  <Lock className="w-7 h-7" />
                </div>
                <h4 className="font-cinzel text-xl font-bold uppercase text-oliva">
                  Autenticação de Corretor
                </h4>
                <p className="text-xs text-oliva/75 font-montserrat">
                  Insira suas credenciais corporativas da <strong>Recôncavo Prime</strong> para gerenciar propriedades.
                </p>
              </div>

              {loginError && (
                <div className="p-3 rounded-lg bg-red-100 text-red-700 text-xs font-montserrat">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                    E-mail Institucional
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2.5 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                    Senha de Acesso
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2.5 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full !py-3 !text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  Entrar no Painel
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Abas e Logout */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-oliva/15">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('novo')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-montserrat flex items-center gap-2 transition-all ${
                      activeTab === 'novo'
                        ? 'bg-terracota text-white shadow-sm'
                        : 'bg-white/70 text-oliva hover:bg-white'
                    }`}
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Cadastrar Novo Imóvel</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('lista')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-montserrat flex items-center gap-2 transition-all ${
                      activeTab === 'lista'
                        ? 'bg-terracota text-white shadow-sm'
                        : 'bg-white/70 text-oliva hover:bg-white'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                    <span>Imóveis Ativos ({properties.length})</span>
                  </button>
                </div>

                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="text-xs text-oliva/60 hover:text-red-600 font-montserrat underline"
                >
                  Sair da Conta
                </button>
              </div>

              {feedbackSuccess && (
                <div className="p-3 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-montserrat flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{feedbackSuccess}</span>
                </div>
              )}

              {/* Formulário de Cadastro */}
              {activeTab === 'novo' ? (
                <form onSubmit={handleSaveProperty} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Título do Imóvel *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Solar das Águas do Paraguaçu"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Categoria
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      >
                        <option value="beira-rio">Mansões Beira-Rio</option>
                        <option value="historico">Casarões Históricos</option>
                        <option value="condominio">Condomínios Fechados</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Preço de Venda *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: R$ 4.500.000"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Metragem de Área *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: 580 m²"
                        value={formData.area}
                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Localização / Cidade *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Cachoeira • Orla Histórica"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Quartos / Suítes
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={formData.beds}
                        onChange={(e) => setFormData({ ...formData, beds: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Banheiros
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={formData.baths}
                        onChange={(e) => setFormData({ ...formData, baths: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Vagas de Garagem
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={formData.cars}
                        onChange={(e) => setFormData({ ...formData, cars: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        WhatsApp do Corretor Responsável
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: 5575999887711"
                        value={formData.brokerPhone}
                        onChange={(e) => setFormData({ ...formData, brokerPhone: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                        Nome do Corretor
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Carlos Barreto"
                        value={formData.brokerName}
                        onChange={(e) => setFormData({ ...formData, brokerName: e.target.value })}
                        className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                      URL da Foto de Capa (Alta Resolução)
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full bg-white border border-oliva/20 rounded-md px-3 py-2 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oliva/80 font-montserrat mb-1">
                      Descrição Detalhada do Imóvel
                    </label>
                    <textarea
                      rows="2"
                      placeholder="Destaque características arquitetônicas, vista, cais ou acabamentos nobres..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-white border border-oliva/20 rounded-md p-3 text-xs text-oliva focus:outline-none focus:border-terracota shadow-sm font-montserrat"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="btn-primary !px-7 !py-2.5 !text-xs font-bold shadow-md"
                    >
                      Salvar e Publicar no Portal
                    </button>
                  </div>
                </form>
              ) : (
                /* Lista de Imóveis para Gerenciamento */
                <div className="space-y-3">
                  {properties.map((prop) => (
                    <div
                      key={prop.id}
                      className="p-3 rounded-xl bg-white border border-oliva/15 flex items-center justify-between gap-4 shadow-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={prop.image}
                          alt={prop.title}
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h5 className="font-cinzel text-xs sm:text-sm font-bold text-oliva uppercase truncate">
                            {prop.title}
                          </h5>
                          <p className="text-[11px] text-oliva/70 font-montserrat truncate">
                            {prop.location} • <strong className="text-terracota">{prop.price}</strong>
                          </p>
                          <span className="text-[9px] uppercase font-semibold text-ouro bg-oliva px-2 py-0.5 rounded-full inline-block mt-0.5">
                            {prop.categoryLabel}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (confirm(`Deseja realmente remover "${prop.title}" do catálogo?`)) {
                            onDeleteProperty(prop.id)
                          }
                        }}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors shrink-0"
                        title="Remover imóvel"
                        aria-label="Remover imóvel"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
