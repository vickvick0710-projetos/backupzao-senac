function validarAcesso(usuario){
    // 1- Desestruturando o objeto para facilitar a leitura das variaveis
    const {emailConfirmado, termosAceitos, status} = usuario

    // 2 - Validação de confirmacao do e-mail
    if(!emailConfirmado){
        return'Acesso Negado! Confirme seu e-mail!'
    }

    // 3- Aceitou os termos?
    if(!termosAceitos){
        return'Acesso Negado! Aceite os termos de uso para prossegir!'
    }

    // 4 - Verificar o status da conta
    if(status !== 'ATIVO'){
        return 'Acesso Negado! Sua conta está inativa!'
    }

    return'Acesso Permitido!!'

}

//Testando a Função

//criando os objetos
const perfilInativo = {emailConfirmado: true, termosAceitos: true, status: 'INATIVO'}
const perfilPentende = {emailConfirmado: false, termosAceitos: true, status: 'ATIVO'}
const perfilAtivo = {emailConfirmado: true, termosAceitos: true, status: 'ATIVO'}

console.log('=== Área de Teste ===')
console.log(`Perfil Inativo: ${validarAcesso(perfilInativo)}`)
console.log(`Perfil Pendente: ${validarAcesso(perfilPentende)}`)
console.log(`Perfil Ativo: ${validarAcesso(perfilAtivo)}`)