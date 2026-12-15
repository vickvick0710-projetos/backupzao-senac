// Arquivo: frontend/js/cadastro.js

const formCadastro = document.getElementById('formCadastro');
const mensagemAlerta = document.getElementById('mensagemAlerta');

formCadastro.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const setor = document.getElementById('setor').value;
  const senha = document.getElementById('senha').value;
  const confirmaSenha = document.getElementById('confirmaSenha').value;

  // Validação rápida no front-end
  if (senha !== confirmaSenha) {
    mensagemAlerta.innerText = "As senhas não coincidem!";
    mensagemAlerta.style.display = 'block';
    return;
  }

  try {
    const resposta = await fetch('http://localhost:3000/api/registrar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, setor, senha })
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      alert("Cadastro realizado com sucesso! Faça login para continuar.");
      window.location.href = 'index.html'; // Volta para o login
    } else {
      mensagemAlerta.innerText = dados.mensagem;
      mensagemAlerta.style.display = 'block';
    }

  } catch (erro) {
    mensagemAlerta.innerText = "Erro ao conectar com o servidor.";
    mensagemAlerta.style.display = 'block';
  }
});