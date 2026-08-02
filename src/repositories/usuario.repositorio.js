export class UsuarioRepositorio {
  constructor(usuariosIniciais = []) {
    this.usuarios = new Map();
    this.proximoId = 1;

    for (const usuario of usuariosIniciais) {
      this.salvar(usuario);
    }
  }

  salvar(usuario) {
    const usuarioSalvo = {
      ...usuario,
      id: this.proximoId
    };

    this.proximoId += 1;

    this.usuarios.set(
      usuarioSalvo.email,
      usuarioSalvo
    );

    return { ...usuarioSalvo };
  }

  buscarPorEmail(email) {
    const usuario = this.usuarios.get(email);

    return usuario ? { ...usuario } : null;
  }
}