function validarAcesso(usuario) {
  const { emailConfirmado, termosAceitos, status } = usuario

  if (!emailConfirmado) {
    return "Acesso Negado: confirme seu e-mail";
  }

  if (!termosAceitos) {
    return "Acesso Negado: Aceite os termos de uso";
  }

  if (status !== "Ativo") {
    return "Acesso Negado: Aceite os termos para prosseguir";
  }
   return "Acesso Permitido"
}

const perfilInativo = {
  emailConfirmado: true,
  termosAceitos: true,
  status: "INATIVO",
};
const perfilPerfil = {
  emailConfirmado: false,
  termosAceitos: true,
  status: "ATIVO",
};
const perfilAtivo = {
  emailConfirmado: true,
  termosAceitos: true,
  status: "ATIVO",
};

console.log("=== Area de teste===");

console.log(`Perfil Inativo: ${validarAcesso(perfilInativo)}`);
console.log(`Perfil Pendente: ${validarAcesso(perfilPerfil)}`);
console.log(`Perfil Ativo: ${validarAcesso(perfilAtivo)}`);
