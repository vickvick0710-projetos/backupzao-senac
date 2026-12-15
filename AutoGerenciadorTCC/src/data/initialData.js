export const initialProjectData = {
  title: "Sistema Web de Gestão Clínica (NAPI) - IFBA SAJ",
  targetDate: "2027-03-31", // Meta final
  geminiApiKey: "",

  // Próxima Reunião de Orientação
  nextMeeting: {
    title: "Orientação com Professor Orientador",
    date: "2026-11-16T14:30", // Data da próxima reunião
    agenda: "Apresentar os 3 novos objetivos específicos e o rascunho do problema de pesquisa"
  },

  // Meta da Semana
  weeklyGoal: {
    text: "Ajustar objetivos específicos e escrever rascunho da seção 1.1 da Introdução",
    targetCount: 4 // meta de 4 micro-tarefas na semana
  },

  // Grade de horários semanais livres (em minutos)
  routineSlots: [
    { id: '1', day: 'Segunda-feira', timeRange: '19:00 - 23:00', minutes: 240, label: 'Noite livre (Sem aula)' },
    { id: '2', day: 'Terça-feira', timeRange: '12:30 - 13:15', minutes: 45, label: 'Almoço no trabalho' },
    { id: '3', day: 'Quarta-feira', timeRange: '21:40 - 22:30', minutes: 50, label: 'Retorno da faculdade' },
    { id: '4', day: 'Quinta-feira', timeRange: '12:30 - 13:15', minutes: 45, label: 'Almoço no trabalho' },
    { id: '5', day: 'Sábado', timeRange: '14:00 - 18:00', minutes: 240, label: 'Tarde de Sprint' },
  ],

  // Último Handover (Resumo de Retomada)
  lastHandover: {
    taskId: 'acad-1',
    taskTitle: 'Ajustar Objetivos Específicos (Feedback do Orientador)',
    date: 'Hoje',
    accomplished: 'Analisei a sugestão de reduzir para 3 objetivos focados em Diagnóstico, Solução e Validação TAM.',
    nextImmediateAction: 'Passar a limpo os 3 objetivos específicos no documento do pré-projeto.',
    estimatedMinutes: 30
  },

  // Catálogo com suporte ao Ciclo Acadêmico (TODO | DOING | REVIEW | CHANGES_REQUESTED | DONE)
  tasks: [
    {
      id: 'acad-0',
      track: 'ACADEMIC',
      chapter: 'Pré-Projeto',
      title: 'Ajustar Objetivos Específicos conforme orientação',
      description: 'Reduzir de 5 fases de desenvolvimento para 3 objetivos focados no problema real do NAPI.',
      estimatedMinutes: 30,
      status: 'CHANGES_REQUESTED',
      advisorFeedback: 'Orientador pediu: "Reduzi-los para 3 objetivos específicos e neles fazer a relação entre o sistema e o problema do mundo real."',
      completedAt: null
    },
    {
      id: 'acad-1',
      track: 'ACADEMIC',
      chapter: '1.1',
      title: 'Escrever Declaração do Problema (Introdução)',
      description: 'Descrever a realidade do NAPI, manejo manual de fichas físicas e riscos de perda de dados.',
      estimatedMinutes: 45,
      status: 'DOING',
      advisorFeedback: '',
      completedAt: null
    },
    {
      id: 'acad-2',
      track: 'ACADEMIC',
      chapter: '1.2',
      title: 'Redigir Proposta de Solução de Software',
      description: 'Apresentar a aplicação web em nível conceitual, prontuário digital e monitoramento evolutivo.',
      estimatedMinutes: 45,
      status: 'TODO',
      advisorFeedback: '',
      completedAt: null
    },
    {
      id: 'acad-3',
      track: 'ACADEMIC',
      chapter: '1.3',
      title: 'Documentar Tecnologias Digitais Adotadas',
      description: 'Especificar e justificar a stack (Node, React, Tailwind, Firebase) conforme apontamento do orientador.',
      estimatedMinutes: 30,
      status: 'TODO',
      advisorFeedback: '',
      completedAt: null
    },
    {
      id: 'acad-4',
      track: 'ACADEMIC',
      chapter: '1.4',
      title: 'Fichar Trabalhos Relacionados (Sistemas Clínicos)',
      description: 'Buscar no Google Scholar 2 artigos de softwares para psicopedagogia e montar quadro comparativo.',
      estimatedMinutes: 60,
      status: 'TODO',
      advisorFeedback: '',
      completedAt: null
    },
    {
      id: 'acad-5',
      track: 'ACADEMIC',
      chapter: '2.1',
      title: 'Documentar Tabela de Requisitos Funcionais',
      description: 'Formalizar RF01 a RF10 com foco nas necessidades reais mapeadas na 1ª entrevista.',
      estimatedMinutes: 45,
      status: 'TODO',
      advisorFeedback: '',
      completedAt: null
    },
    {
      id: 'prat-1',
      track: 'PRACTICAL',
      chapter: 'Requisitos',
      title: 'Consolidar Dores da 1ª Entrevista em Histórias de Usuário',
      description: 'Mapear necessidades das psicopedagogas a partir dos áudios gravados.',
      estimatedMinutes: 30,
      status: 'DONE',
      advisorFeedback: '',
      completedAt: '2026-11-10'
    },
    {
      id: 'prat-2',
      track: 'PRACTICAL',
      chapter: 'Design',
      title: 'Figma: Prototipar Login e Layout Base Responsivo',
      description: 'Desenhar menu lateral/bottom-bar, cabeçalho e estrutura mobile no Figma.',
      estimatedMinutes: 45,
      status: 'DOING',
      advisorFeedback: '',
      completedAt: null
    },
    {
      id: 'prat-3',
      track: 'PRACTICAL',
      chapter: 'Design',
      title: 'Figma: Prototipar Prontuário e Ficha de Anamnese',
      description: 'Desenhar telas de cadastro de pacientes e registro de evolução.',
      estimatedMinutes: 60,
      status: 'TODO',
      advisorFeedback: '',
      completedAt: null
    },
    {
      id: 'prat-4',
      track: 'PRACTICAL',
      chapter: 'Modelagem',
      title: 'Desenhar Diagrama ER do Banco Relacional',
      description: 'Entidades: Usuários, Aprendentes, Atendimentos, Anamneses, Testes Clínicos.',
      estimatedMinutes: 45,
      status: 'TODO',
      advisorFeedback: '',
      completedAt: null
    }
  ]
};
