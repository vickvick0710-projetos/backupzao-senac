/* ==========================================
           ARQUIVO: app.js (Simulado)
           ========================================== */
           
        // 1. Array principal (Estado da Aplicação)
let tarefas = [
  { id: 1690000000002, titulo: "Configurar ambiente de desenvolvimento", responsavel: "Lucas", dificuldade: "Fácil", status: "concluido" },
  { id: 1690000000003, titulo: "Desenvolver API de login", responsavel: "Mariana", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000004, titulo: "Criar tela de cadastro", responsavel: "João", dificuldade: "Fácil", status: "em-andamento" },
  { id: 1690000000005, titulo: "Escrever testes unitários", responsavel: "Ana", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000006, titulo: "Configurar CI/CD Pipeline", responsavel: "Carlos", dificuldade: "Difícil", status: "em-andamento" },
  { id: 1690000000007, titulo: "Modelar tabelas de usuários", responsavel: "Beatriz", dificuldade: "Média", status: "concluido" },
  { id: 1690000000008, titulo: "Otimizar consultas SQL", responsavel: "Pedro", dificuldade: "Difícil", status: "a-fazer" },
  { id: 1690000000009, titulo: "Integrar gateway de pagamento", responsavel: "Ana", dificuldade: "Difícil", status: "a-fazer" },
  { id: 1690000000010, titulo: "Criar documentação da API", responsavel: "Lucas", dificuldade: "Fácil", status: "em-andamento" },
  { id: 1690000000011, titulo: "Corrigir bug no carrinho de compras", responsavel: "João", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000012, titulo: "Implementar cache com Redis", responsavel: "Carlos", dificuldade: "Difícil", status: "a-fazer" },
  { id: 1690000000013, titulo: "Atualizar dependências do projeto", responsavel: "Mariana", dificuldade: "Fácil", status: "concluido" },
  { id: 1690000000014, titulo: "Realizar code review", responsavel: "Beatriz", dificuldade: "Média", status: "em-andamento" },
  { id: 1690000000015, titulo: "Criar layout responsivo", responsavel: "Pedro", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000016, titulo: "Configurar monitoramento de erros", responsavel: "Carlos", dificuldade: "Média", status: "concluido" },
  { id: 1690000000017, titulo: "Desenvolver dashboard admin", responsavel: "Ana", dificuldade: "Difícil", status: "em-andamento" },
  { id: 1690000000018, titulo: "Criar script de migração de dados", responsavel: "João", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000019, titulo: "Implementar autenticação JWT", responsavel: "Lucas", dificuldade: "Difícil", status: "concluido" },
  { id: 1690000000020, titulo: "Configurar servidor Nginx", responsavel: "Carlos", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000021, titulo: "Testar usabilidade da interface", responsavel: "Mariana", dificuldade: "Fácil", status: "em-andamento" },
  { id: 1690000000022, titulo: "Implementar envio de e-mails", responsavel: "Beatriz", dificuldade: "Média", status: "concluido" },
  { id: 1690000000023, titulo: "Criar sistema de notificações", responsavel: "Pedro", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000024, titulo: "Ajustar paleta de cores", responsavel: "Mariana", dificuldade: "Fácil", status: "concluido" },
  { id: 1690000000025, titulo: "Otimizar imagens do site", responsavel: "João", dificuldade: "Fácil", status: "em-andamento" },
  { id: 1690000000026, titulo: "Configurar backup automático", responsavel: "Carlos", dificuldade: "Difícil", status: "a-fazer" },
  { id: 1690000000027, titulo: "Desenvolver bot para Discord", responsavel: "Lucas", dificuldade: "Média", status: "em-andamento" },
  { id: 1690000000028, titulo: "Implementar busca full-text", responsavel: "Ana", dificuldade: "Difícil", status: "a-fazer" },
  { id: 1690000000029, titulo: "Revisar acessibilidade (a11y)", responsavel: "Beatriz", dificuldade: "Média", status: "concluido" },
  { id: 1690000000030, titulo: "Criar testes de integração", responsavel: "Pedro", dificuldade: "Difícil", status: "em-andamento" },
  { id: 1690000000031, titulo: "Atualizar termos de uso", responsavel: "Mariana", dificuldade: "Fácil", status: "a-fazer" },
  { id: 1690000000032, titulo: "Implementar login com Google", responsavel: "Lucas", dificuldade: "Média", status: "concluido" },
  { id: 1690000000033, titulo: "Configurar roteamento no frontend", responsavel: "João", dificuldade: "Média", status: "em-andamento" },
  { id: 1690000000034, titulo: "Criar animações CSS", responsavel: "Mariana", dificuldade: "Fácil", status: "a-fazer" },
  { id: 1690000000035, titulo: "Resolver conflitos de merge", responsavel: "Carlos", dificuldade: "Média", status: "concluido" },
  { id: 1690000000036, titulo: "Monitorar performance da aplicação", responsavel: "Ana", dificuldade: "Difícil", status: "em-andamento" },
  { id: 1690000000037, titulo: "Estruturar pastas do projeto", responsavel: "Lucas", dificuldade: "Fácil", status: "concluido" },
  { id: 1690000000038, titulo: "Criar endpoint de relatórios", responsavel: "Beatriz", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000039, titulo: "Implementar paginação na listagem", responsavel: "Pedro", dificuldade: "Média", status: "em-andamento" },
  { id: 1690000000040, titulo: "Ajustar fuso horário do servidor", responsavel: "Carlos", dificuldade: "Fácil", status: "concluido" },
  { id: 1690000000041, titulo: "Implementar upload de arquivos", responsavel: "Ana", dificuldade: "Difícil", status: "a-fazer" },
  { id: 1690000000042, titulo: "Criar filtro avançado de busca", responsavel: "João", dificuldade: "Média", status: "em-andamento" },
  { id: 1690000000043, titulo: "Escrever README do projeto", responsavel: "Mariana", dificuldade: "Fácil", status: "a-fazer" },
  { id: 1690000000044, titulo: "Configurar Docker compose", responsavel: "Lucas", dificuldade: "Difícil", status: "concluido" },
  { id: 1690000000045, titulo: "Deploy em ambiente de staging", responsavel: "Carlos", dificuldade: "Média", status: "em-andamento" },
  { id: 1690000000046, titulo: "Corrigir falha de segurança (XSS)", responsavel: "Pedro", dificuldade: "Difícil", status: "a-fazer" },
  { id: 1690000000047, titulo: "Implementar websockets para chat", responsavel: "Ana", dificuldade: "Difícil", status: "concluido" },
  { id: 1690000000048, titulo: "Realizar teste de carga", responsavel: "Beatriz", dificuldade: "Média", status: "em-andamento" },
  { id: 1690000000049, titulo: "Criar fluxo de redefinição de senha", responsavel: "João", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000050, titulo: "Integrar API do Google Maps", responsavel: "Lucas", dificuldade: "Média", status: "a-fazer" },
  { id: 1690000000051, titulo: "Publicar versão 1.0.0", responsavel: "Carlos", dificuldade: "Difícil", status: "a-fazer" }
];
 
        // 2. Mapeamento do DOM
        const listaAFazer = document.getElementById('lista-a-fazer');
        const listaEmAndamento = document.getElementById('lista-em-andamento');
        const listaConcluido = document.getElementById('lista-concluido');
        const formTarefa = document.getElementById('formTarefa');
 
        // Função de cor visual
        function getCorDificuldade(dificuldade) {
            if (dificuldade === 'Fácil') return 'bg-success';
            if (dificuldade === 'Médio') return 'bg-warning text-dark';
            return 'bg-danger';
        }
 
        // 3. Renderização Dinâmica
        function renderizarQuadro() {
            listaAFazer.innerHTML = '';
            listaEmAndamento.innerHTML = '';
            listaConcluido.innerHTML = '';
 
            const tarefasAFazer = tarefas.filter(t => t.status === 'a-fazer');
            const tarefasEmAndamento = tarefas.filter(t => t.status === 'em-andamento');
            const tarefasConcluido = tarefas.filter(t => t.status === 'concluido');
 
            document.getElementById('count-a-fazer').innerText = tarefasAFazer.length;
            document.getElementById('count-em-andamento').innerText = tarefasEmAndamento.length;
            document.getElementById('count-concluido').innerText = tarefasConcluido.length;
 
            // Mantemos os botões para acessibilidade (clique), além do Drag&Drop
            tarefasAFazer.forEach(tarefa => {
                listaAFazer.innerHTML += criarCardHTML(tarefa, `<button class="btn btn-sm btn-outline-primary w-100 fw-bold mt-2" onclick="mudarStatus(${tarefa.id}, 'em-andamento')">Iniciar (Click)</button>`);
            });
 
            tarefasEmAndamento.forEach(tarefa => {
                listaEmAndamento.innerHTML += criarCardHTML(tarefa, `<button class="btn btn-sm btn-outline-success w-100 fw-bold mt-2" onclick="finalizarTarefa(${tarefa.id}, '${tarefa.responsavel}')">Finalizar (Click)</button>`);
            });
 
            tarefasConcluido.forEach(tarefa => {
                listaConcluido.innerHTML += criarCardHTML(tarefa, "");
            });
        }
 
        // 4. Construtor HTML do Card com Atributos de Arrastar (draggable)
        function criarCardHTML(tarefa, botoesAcao) {
            const corBadge = getCorDificuldade(tarefa.dificuldade);
            // draggable="true" ativa a API nativa de drag do HTML5
            return `
                <div class="card kanban-card bg-white border-0"
                     draggable="true"
                     ondragstart="drag(event, ${tarefa.id})"
                     ondragend="dragEnd(event)">
                    <div class="card-body p-3">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge ${corBadge} badge-dificuldade">${tarefa.dificuldade}</span>
                            <i class="bi bi-grip-vertical text-muted fs-5" title="Arraste-me"></i>
                        </div>
                        <h6 class="card-title fw-bold text-dark mb-1">${tarefa.titulo}</h6>
                        <p class="card-text text-muted small mb-1">
                            <i class="bi bi-person-fill"></i> Resp: <strong>${tarefa.responsavel}</strong>
                        </p>
                        ${botoesAcao}
                    </div>
                </div>
            `;
        }
 
       
        // ==========================================
        // LÓGICA DO DRAG AND DROP (ARRASTAR E SOLTAR)
        // ==========================================
       
        // Função chamada quando começamos a arrastar o card
        window.drag = function(event, idDaTarefa) {
            // Guardamos o ID do card na memória de transferência do navegador
            event.dataTransfer.setData("text/plain", idDaTarefa);
            // Adiciona um atraso mínimo para que a classe visual aplique após a captura
            setTimeout(() => event.target.classList.add('dragging'), 0);
        };
 
        // Função chamada quando o card é solto (limpa o efeito visual)
        window.dragEnd = function(event) {
            event.target.classList.remove('dragging');
        };
 
        // Necessário para permitir que um elemento receba o "Drop"
        window.allowDrop = function(event) {
            event.preventDefault();
        };
 
        // Efeito visual quando o card "entra" na área da coluna
        window.dragEnter = function(event) {
            event.preventDefault();
            const coluna = event.currentTarget;
            coluna.classList.add('drag-over');
        };
 
        // Remove o efeito visual se o card "sair" da área da coluna sem soltar
        window.dragLeave = function(event) {
            const coluna = event.currentTarget;
            // Prevenção contra flickering do navegador
            if (!coluna.contains(event.relatedTarget)) {
                coluna.classList.remove('drag-over');
            }
        };
 
        // O evento principal: Quando o card é "solto" na coluna
        window.drop = function(event, novoStatus) {
            event.preventDefault();
            const coluna = event.currentTarget;
            coluna.classList.remove('drag-over'); // Tira o highlight
 
            // Recupera o ID salvo no início do drag
            const idDaTarefa = parseInt(event.dataTransfer.getData("text/plain"));
           
            // Encontra a tarefa e muda o status
            const tarefa = tarefas.find(t => t.id === idDaTarefa);
            if (tarefa && tarefa.status !== novoStatus) {
                tarefa.status = novoStatus;
                renderizarQuadro();
 
                // Mostra notificação se cair na coluna de concluído
                if (novoStatus === 'concluido') {
                    dispararToast(tarefa.responsavel);
                }
            }
        };
 
        // ==========================================
        // LÓGICA DE CADASTRO E BOTÕES (ACESSIBILIDADE)
        // ==========================================
       
        // Manipulando o Submit do formulário
        formTarefa.addEventListener('submit', function(event) {
            event.preventDefault();
            const titulo = document.getElementById('tituloTarefa').value.trim();
            const responsavel = document.getElementById('responsavelTarefa').value.trim();
            const dificuldade = document.getElementById('dificuldadeTarefa').value;
 
            tarefas.push({
                id: Date.now(),
                titulo: titulo,
                responsavel: responsavel,
                dificuldade: dificuldade,
                status: "a-fazer"
            });
 
            renderizarQuadro();
           
            const modalElement = document.getElementById('modalTarefa');
            const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
            modalInstance.hide();
            this.reset();
        });
 
        // Alternativa de movimentação via botão (Clique)
        window.mudarStatus = function(idDaTarefa, novoStatus) {
            const tarefa = tarefas.find(t => t.id === idDaTarefa);
            if (tarefa) {
                tarefa.status = novoStatus;
                renderizarQuadro();
            }
        };
 
        window.finalizarTarefa = function(idDaTarefa, nomeResponsavel) {
            mudarStatus(idDaTarefa, 'concluido');
            dispararToast(nomeResponsavel);
        };
 
        function dispararToast(nome) {
            document.getElementById('msgToast').innerText = `🚀 Parabéns, ${nome}! Tarefa concluída.`;
            const toastElement = document.getElementById('toastParabens');
            const toast = new bootstrap.Toast(toastElement);
            toast.show();
        }
 
        // Inicializa o sistema desenhando o quadro
        renderizarQuadro();