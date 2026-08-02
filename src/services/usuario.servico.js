export class UsuarioServico {
  constructor(usuarioRepositorio) {
    this.usuarioRepositorio = usuarioRepositorio;
  }

  cadastrar({ nome, email, senha } = {}) {
    if (!nome || !email || !senha) {
      return {
        status: 400,
        mensagem:
          "Todos os campos de cadastro são obrigatórios"
      };
    }

    const usuarioSalvo = this.usuarioRepositorio.salvar({
      nome,
      email,
      senha
    });

    return {
      status: 201,
      id: usuarioSalvo.id
    };
  }

  logar({ email, senha } = {}) {
    const usuario =
      this.usuarioRepositorio.buscarPorEmail(email);

    if (usuario && usuario.senha === senha) {
      return {
        status: 200,
        token: `token_teste_${usuario.id}`
      };
    }

    return {
      status: 401,
      erro: "Credenciais inválidas"
    };
  }
}