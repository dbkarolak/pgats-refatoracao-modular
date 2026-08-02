export function criarUsuarioValido() {
  const identificador = `${Date.now()}-${Math.random()
    .toString(16)
    .slice(2)}`;

  return {
    nome: "João da Silva",
    email: `joao-${identificador}@email.com`,
    senha: "Senha@123"
  };
}

export const usuarioSemEmail = {
  nome: "Usuário Sem Email",
  email: "",
  senha: "Senha123"
};

export const usuarioInvalido = {
  email: "errado@email.com",
  senha: "senha_incorreta"
};