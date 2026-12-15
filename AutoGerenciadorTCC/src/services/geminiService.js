/**
 * Serviço de Integração com o Google Gemini API
 * Inclui:
 * 1. sendCopilotMessage: Chat Copiloto interativo
 * 2. breakdownTaskWithGemini: Fragmenta entregas em micro-passos de 15 minutos
 * 3. generateHandoverWithGemini: Estrutura notas de handover
 */

// 1. Mensagem para o Copiloto Interativo
export async function sendCopilotMessage(apiKey, { message, history, project }) {
  const { title, targetDate, routineSlots, deliverables, lastHandover } = project;

  const contextSummary = `
Você é o Copiloto de Gestão do TCC da estudante.
Seu objetivo é ser um orientador ágil, compreensivo e ultra-prático, combatendo a ansiedade e a paralisia de recomeço.
Ela trabalha, estuda e tem pouco tempo livre, então suas respostas devem ser SEMPRE diretas ao ponto, encorajadoras e focadas em MICRO-AÇÕES práticas (15 a 45 minutos).

Dados do TCC dela:
- Tema/Título: "${title || 'Meu TCC'}"
- Data Limite de Entrega: "${targetDate || 'A definir'}"
- Dedicação semanal livre cadastrada: ${routineSlots?.map(s => `${s.day}: ${s.timeRange} (${s.minutes}m)`).join(', ') || 'Rotina flexível'}
- Grandes Entregas cadastradas: ${deliverables?.map(d => `[${d.track}] ${d.title} (estimativa: ${d.estimate})`).join('; ') || 'A definir'}
- Último Handover (onde ela parou): "${lastHandover?.nextImmediateAction || 'Iniciando o projeto agora'}"

DIRETRIZES:
1. Responda a QUALQUER pergunta relacionada ao TCC (fases, metodologia, introdução, referencial teórico, normas ABNT, banco de dados, prototipagem, testes TAM, slides e apresentação da banca) de forma clara, prática e personalizada para o tema dela.
2. Se ela disser quanto tempo tem livre (ex: 20 min, 30 min, 1h), indique EXATAMENTE UMA micro-tarefa para fazer agora e dê uma dica de como começar nos primeiros 5 minutos.
3. Se ela pedir para fragmentar ou estimar uma entrega, quebre em passos concretos e mostre como distribuir na semana.
4. Se ela mencionar ajustes do orientador, ajude a priorizar a correção antes de criar coisas novas.
5. Mantenha as respostas objetivas (2 a 4 parágrafos curtos ou lista prática), formatadas em Markdown limpo.
`;

  if (!apiKey || !apiKey.trim()) {
    return getLocalCopilotFallback(message, project);
  }

  const contents = [
    { role: 'user', parts: [{ text: `[INSTRUÇÕES DO SISTEMA]:\n${contextSummary}\n\nOlá, sou a aluna. Vamos começar!` }] },
    { role: 'model', parts: [{ text: `Olá! Sou seu Copiloto do TCC. Estou com todo o seu plano de "${title || 'TCC'}" em mente. Como posso te ajudar a avançar hoje?` }] }
  ];

  if (history && history.length > 0) {
    history.slice(-6).forEach(h => {
      contents.push({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      });
    });
  }

  contents.push({
    role: 'user',
    parts: [{ text: message }]
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 600
      }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Erro ${response.status} na API do Gemini.`);
  }

  const data = await response.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Desculpe, não consegui processar a resposta.';
}

// 2. Fragmentar Entrega com IA (Micro-passos práticos e específicos)
export async function breakdownTaskWithGemini(apiKey, task) {
  if (!apiKey || !apiKey.trim()) {
    return getLocalBreakdownFallback(task);
  }

  const prompt = `
O estudante universitário tem uma macro-atividade do TCC: "${task.title}".
Contexto: ${task.description || 'Entrega acadêmica ou desenvolvimento do projeto prático do TCC'}.

IMPORTANTE: O estudante reclamou que sub-tarefas como "Início rápido", "Desenvolvimento principal" e "Revisão" são muito abstratas e genéricas.
Ele quer sub-tarefas CONCRETAS, ESPECÍFICAS e DIRETAS do que realmente precisa ser feito (como partes reais da entrega).
Exemplo para "Prototipagem das telas":
- "Tela Principal (Dashboard e Menus)"
- "Tela de Login e Cadastro de Usuários"
- "Tela Principal de Operação / Cadastro"
- "Validação e Teste do Fluxo das Telas com Orientador"

Exemplo para "Escrever Introdução":
- "Redigir contextualização do problema e justificativa"
- "Definir questão norteadora e objetivo geral/específicos"
- "Revisão bibliográfica inicial sobre o tema"

Divida a atividade em 3 a 4 sub-tarefas ESPECÍFICAS com estimativas de 15 a 45 minutos.

Responda APENAS em JSON válido no formato:
{
  "steps": [
    { "title": "Nome concreto e específico da sub-tarefa", "minutes": 30 }
  ]
}
`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      })
    });

    if (!response.ok) throw new Error('Erro ao dividir entrega com Gemini.');
    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return JSON.parse(rawText.replace(/```json/g, '').replace(/```/g, '').trim());
  } catch (err) {
    console.warn('Fallback para divisão local:', err);
    return getLocalBreakdownFallback(task);
  }
}

// Fallback inteligente para divisão de tarefas quando sem API ou com erro
export function getLocalBreakdownFallback(task) {
  const t = (task.title || '').toLowerCase();

  if (t.includes('tela') || t.includes('figma') || t.includes('prototip') || t.includes('design') || t.includes('ui')) {
    return {
      steps: [
        { title: 'Tela Principal (Dashboard e Visão Geral)', minutes: 30 },
        { title: 'Tela de Login, Recuperação e Cadastro', minutes: 25 },
        { title: 'Tela de Detalhes e Operação Principal', minutes: 40 },
        { title: 'Validação e Teste de Usabilidade das Telas', minutes: 30 }
      ]
    };
  }

  if (t.includes('banco') || t.includes('dados') || t.includes('sql') || t.includes('modelagem')) {
    return {
      steps: [
        { title: 'Modelagem do Diagrama Entidade-Relacionamento (DER)', minutes: 30 },
        { title: 'Criação das Tabelas e Relacionamentos Principais', minutes: 35 },
        { title: 'Scripts de Carga e Validação de Chaves Estrangeiras', minutes: 25 }
      ]
    };
  }

  if (t.includes('introdução') || t.includes('problema') || t.includes('justificativa')) {
    return {
      steps: [
        { title: 'Redação da Declaração do Problema de Pesquisa', minutes: 30 },
        { title: 'Formulação dos Objetivos Geral e Específicos', minutes: 25 },
        { title: 'Estruturação da Justificativa Social e Tecnológica', minutes: 25 }
      ]
    };
  }

  if (t.includes('metodologia') || t.includes('dsr')) {
    return {
      steps: [
        { title: 'Caracterização da Metodologia de Pesquisa', minutes: 30 },
        { title: 'Descrição das Etapas e Instrumentos de Coleta', minutes: 35 },
        { title: 'Definição das Métricas de Validação / Avaliação', minutes: 25 }
      ]
    };
  }

  // Fallback padrão concreto
  return {
    steps: [
      { title: `Estruturação inicial e levantamento de itens: ${task.title}`, minutes: 20 },
      { title: `Desenvolvimento do núcleo central de: ${task.title}`, minutes: 40 },
      { title: `Revisão técnica e validação dos critérios: ${task.title}`, minutes: 25 }
    ]
  };
}

// 3. Estruturar Handover Rápido com IA
export async function generateHandoverWithGemini(apiKey, quickNote, taskTitle) {
  if (!apiKey || !apiKey.trim()) throw new Error('Chave da API do Gemini não configurada.');

  const prompt = `
O aluno terminou uma sessão rápida da tarefa "${taskTitle}".
Ele anotou correndo: "${quickNote}".
Transforme isso em um Handover claro para ele retomar amanhã sem perder o contexto.

Responda APENAS em JSON válido:
{
  "accomplished": "Frase clara do que foi concluído hoje",
  "nextImmediateAction": "Frase objetiva da primeira coisa exata a fazer na próxima sessão"
}
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    })
  });

  if (!response.ok) throw new Error('Erro ao estruturar handover.');
  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return JSON.parse(rawText.replace(/```json/g, '').replace(/```/g, '').trim());
}

// Fallback local inteligente do Copiloto (quando sem chave de API do Gemini)
function getLocalCopilotFallback(message, project) {
  const q = message.toLowerCase();
  const title = project.title || 'seu TCC';
  const targetDate = project.targetDate || 'A definir';
  const firstDeliv = project.deliverables?.[0]?.title || 'sua primeira entrega';
  const pendingCount = (project.deliverables || []).filter(d => !d.isCompleted).length;

  // 1. Definir fases / cronograma / etapas do TCC
  if (q.includes('fase') || q.includes('etapa') || q.includes('cronograma') || q.includes('planej')) {
    return `Para estruturar bem o TCC **"${title}"** até **${targetDate}**, o ideal é dividir em fases claras que você mesma controla no seu Cronograma:\n\n1. **Levantamento & Requisitos:** Definir problema, objetivos e entender as regras do cenário real.\n2. **Fundamentação & Metodologia:** Revisão bibliográfica e escolha do método (ex.: DSR).\n3. **Prototipagem / Modelagem:** Desenho de telas (Figma) e modelagem do banco de dados.\n4. **Desenvolvimento do MVP:** Implementação das funcionalidades essenciais.\n5. **Validação & Escrita Final:** Testes com usuários (ex.: TAM), análise de resultados, ABNT e revisão.\n\n💡 **Dica:** Você pode criar e ajustar exatamente essas fases no botão **Personalizar (paleta no topo)** → **Fases & Cores** e marcar os dias no **Cronograma**!`;
  }

  // 2. Introdução, problema, objetivos e justificativa
  if (q.includes('introdu') || q.includes('problema') || q.includes('objetivo') || q.includes('justificativa')) {
    return `Para escrever uma **Introdução sólida** para **"${title}"**, siga uma estrutura em 4 blocos curtos:\n\n- **Contextualização:** Apresente o cenário e por que esse tema é relevante hoje.\n- **Problema de Pesquisa:** Qual dor ou gargalo específico seu trabalho resolve?\n- **Objetivo Geral e Específicos:** Use verbos no infinitivo (*Desenvolver, Analisar, Validar, Modelar*).\n- **Justificativa:** Por que essa solução traz impacto técnico e social?\n\nComece escrevendo 3 tópicos em rascunho de 15 minutos antes de lapidar o texto formal.`;
  }

  // 3. Metodologia (DSR, estudo de caso, etc.)
  if (q.includes('metodologia') || q.includes('dsr') || q.includes('método') || q.includes('pesquisa')) {
    return `Na **Metodologia** de um TCC de software aplicado, vale deixar explícitos 4 pontos:\n\n1. **Natureza e Abordagem:** Pesquisa aplicada, qualitativa/quantitativa.\n2. **Método (ex.: Design Science Research - DSR):** Explique os ciclos de entendimento do problema, construção do artefato e avaliação.\n3. **Instrumentos de Coleta:** Entrevistas, observação ou questionário (como o modelo **TAM**).\n4. **Ferramentas Técnicas:** Tecnologias escolhidas para front-end, back-end e banco de dados.`;
  }

  // 4. Referencial teórico / revisão bibliográfica / artigos
  if (q.includes('referencial') || q.includes('bibliog') || q.includes('artigo') || q.includes('teóric') || q.includes('literatura')) {
    return `Para destravar o **Referencial Teórico** sem se perder em dezenas de PDFs:\n\n- Escolha **3 pilares conceituais** ligados diretamente ao seu tema.\n- Para cada pilar, selecione **3 a 5 artigos recentes** (últimos 5 anos) no Google Acadêmico, SciELO ou CAPES.\n- Leia apenas **Resumo + Conclusão** primeiro e anote 2 frases-chave por artigo antes de escrever os parágrafos conectando os autores.`;
  }

  // 5. Banco de dados / backend / arquitetura / código
  if (q.includes('banco') || q.includes('sql') || q.includes('backend') || q.includes('api') || q.includes('código') || q.includes('sistema') || q.includes('mvp')) {
    return `Para avançar na parte prática (**MVP / Banco de Dados**) sem travar:\n\n- **Regra do MVP:** Foque apenas no fluxo principal (*cadastro → registro principal → consulta/relatório*). Deixe extras para trabalhos futuros.\n- Comece desenhando as **entidades principais** e seus relacionamentos antes de escrever código.\n- Quebre cada tela ou endpoint em sub-tarefas de 30 minutos na aba **Entregas & Tarefas**.`;
  }

  // 6. Testes, usabilidade e TAM
  if (q.includes('teste') || q.includes('tam') || q.includes('usabilidade') || q.includes('validação') || q.includes('validar')) {
    return `Para a etapa de **Testes e Validação (TAM)**:\n\n- Prepare um **roteiro curto com 3 a 5 tarefas reais** para o usuário testar no sistema.\n- Aplique o questionário de **Utilidade Percebida** e **Facilidade de Uso** (escala Likert de 1 a 5) logo após o teste.\n- Registre prints e feedbacks qualitativos — eles enriquecem muito o capítulo de Resultados!`;
  }

  // 7. ABNT, formatação e escrita
  if (q.includes('abnt') || q.includes('formata') || q.includes('citação') || q.includes('referência') || q.includes('norma')) {
    return `Dica prática sobre **Normas ABNT** para não perder tempo no meio da escrita:\n\n- **Não formate enquanto cria o texto!** Primeiro escreva o conteúdo; deixe margens, sumário automático e espaçamento para uma revisão dedicada.\n- Use um gerenciador como **Zotero** ou **Mendeley** (ou anote autor/ano/título em cada parágrafo) para nunca perder a fonte de uma citação.`;
  }

  // 8. Banca, slides e apresentação
  if (q.includes('banca') || q.includes('slide') || q.includes('apresenta') || q.includes('defesa')) {
    return `Para uma **apresentação de Banca** segura (15 a 20 minutos):\n\n1. **Contextualização e Problema** (2 min)\n2. **Objetivos e Metodologia** (3 min)\n3. **Demonstração do Sistema / Telas** (5 min — leve prints ou vídeo de backup!)\n4. **Resultados / Validação** (4 min)\n5. **Conclusão e Trabalhos Futuros** (2 min)\n\nMenos texto nos slides, mais diagramas e evidências visuais do que você construiu.`;
  }

  // 9. Orientador / reuniões / ajustes
  if (q.includes('orientador') || q.includes('ajuste') || q.includes('reunião') || q.includes('feedback')) {
    return `Ajustes solicitados pelo orientador sempre têm prioridade máxima!\n\n📌 **Dica prática:**\nAntes de avançar em partes novas, liste exatamente o que o professor apontou e resolva item por item. Assim você chega na próxima reunião com a pendência 100% resolvida e ganha confiança no processo.`;
  }

  // 10. Telas / Figma / fragmentar
  if (q.includes('telas') || q.includes('figma') || q.includes('fragmentar') || q.includes('dividir')) {
    return `Para não travar no design ou em entregas grandes, quebre em **partes concretas**:\n\n1. **Fluxo de Acesso:** Login, cadastro e recuperação.\n2. **Tela Principal:** Dashboard com atalhos e visão geral.\n3. **Telas de Operação:** Cadastros e registros principais do sistema.\n\nNa aba **Entregas & Tarefas**, você mesma pode abrir qualquer bloco grande e digitar exatamente as sub-tarefas que quer destrinchar!`;
  }

  // 11. Tempo livre / o que fazer hoje
  if (q.includes('tempo') || q.includes('min') || q.includes('hora') || q.includes('fazer hoje') || q.includes('adianto') || q.includes('rotina')) {
    return `Com base na sua rotina e nas suas entregas (${pendingCount} pendentes), sua prioridade agora é avançar em: **"${firstDeliv}"**.\n\n🎯 **Sua micro-ação para hoje:**\nDedique os primeiros 5 minutos apenas para abrir o arquivo e listar 3 tópicos centrais. Fechar apenas uma pequena parte já garante consistência!`;
  }

  // 12. Bloqueio / cansaço / motivação
  if (q.includes('cansad') || q.includes('travad') || q.includes('ansied') || q.includes('desanim') || q.includes('difícil')) {
    return `É completamente normal sentir cansaço quando você concilia trabalho, estudo e TCC. Não exija perfeição hoje!\n\n✨ **Regra dos 15 minutos:** Faça um bloco curto de apenas **15 minutos** em uma única sub-tarefa simples e registre onde parou no Painel de Controle. Consistência leve vence esforço perfeito.`;
  }

  // Resposta padrão informando sobre o contexto + dica da API Key para perguntas abertas ilimitadas
  return `Sobre **"${message}"** no contexto do seu TCC (**"${title}"**, meta **${targetDate}**):\n\nPosso te ajudar agora com **definição de fases, introdução, metodologia, referencial teórico, banco de dados, testes TAM, ABNT ou preparação para a banca**.\n\n💡 *Dica:* Se quiser respostas totalmente abertas com IA generativa para qualquer pergunta específica de código ou redação, você pode adicionar sua chave gratuita da API do Gemini em **Configurações (ícone de engrenagem no topo)**!`;
}
