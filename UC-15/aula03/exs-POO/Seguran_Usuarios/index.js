const Usuario = require('./Usuario')

const user = new Usuario('Anna', 'annaVickPink@gmail.com', 'pinkAllVerse')

// Tentando ler a senha diretamente
console.log("Tentando ler a senha diretamente:", user.senha)

//Errando a senha antiga
const alterouFalso = user.alterarSenha('pinkAllVerse2', 'Senha@987')
console.log("A alteração da senha antiga funcionou?", alterouFalso)

// Acertando a senha antiga
const alterouVerdadeiro = user.alterarSenha('pinkAllVerse', 'Senha@987')
console.log("A alteração da senha antiga funcionou?", alterouVerdadeiro)

//Autenticação com senha
console.log("Autenticação com senha nova:", user.altenticar("Senha@987"))