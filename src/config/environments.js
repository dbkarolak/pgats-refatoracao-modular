const variaveisObrigatorias = [
  "BASE_URL",
  "USUARIO_PADRAO_EMAIL",
  "USUARIO_PADRAO_SENHA"
];

for (const nome of variaveisObrigatorias) {
  if (!process.env[nome]) {
    throw new Error(
      `A variável ${nome} não foi definida no arquivo .env.`
    );
  }
}

export const environment = {
  baseUrl: process.env.BASE_URL,

  usuarioPadrao: {
    email: process.env.USUARIO_PADRAO_EMAIL,
    senha: process.env.USUARIO_PADRAO_SENHA
  }
};
