// Arquivo: frontend/js/login.js

const formLogin = document.getElementById('formLogin');
const mensagemErro = document.getElementById('mensagemErro'); // Uma <div> oculta no HTML para mostrar erros

formLogin.addEventListener('submit', async (evento) => {
  evento.preventDefault(); // Impede o recarregamento da página

  // Captura os valores digitados
  const email = document.getElementById('email').value;
  const senha = document.getElementById('senha').value;

  // Mostra "Carregando..." no botão (Opcional, mas ótimo para UX)
  const btnSubmit = document.getElementById('btnEntrar');
  btnSubmit.innerText = 'Autenticando...';

  try {
    const resposta = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include', // CRÍTICO: Permite receber o cookie de sessão!
      body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      // Sucesso! Redireciona para a tela do relógio/painel
      window.location.href = 'painel.html';
    } else {
      // Erro 400 ou 401 (Senha incorreta, etc)
      mensagemErro.innerText = dados.mensagem;
      mensagemErro.style.display = 'block';
      btnSubmit.innerText = 'Entrar'; // Restaura o botão
    }

  } catch (erro) {
    console.error("Falha na requisição:", erro);
    mensagemErro.innerText = "Servidor indisponível. Tente novamente mais tarde.";
    mensagemErro.style.display = 'block';
    btnSubmit.innerText = 'Entrar';
  }
});