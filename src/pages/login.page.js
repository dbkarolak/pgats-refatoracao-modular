import {
  loginElements
} from "../elements/login.elements.js";

export class LoginPage {
  constructor(usuarioService, baseUrl) {
    this.usuarioService = usuarioService;
    this.urlLogin = `${baseUrl}/login`;
  }

  acessar() {
    console.log(
      `[UI] Carregando tela de login: ${this.urlLogin}`
    );
  }

  preencherCredenciais({ email, senha }) {
    console.log(
      `[UI] Preenchendo ${loginElements.campoEmail}: ${email}`
    );

    console.log(
      `[UI] Preenchendo ${loginElements.campoSenha}`
    );

    return { email, senha };
  }

  enviarLogin(credenciais) {
    console.log(
      `[UI] Clicando no ${loginElements.botaoEntrar}`
    );

    return this.usuarioService.logar(credenciais);
  }

  logar(usuario) {
    this.acessar();

    const credenciais =
      this.preencherCredenciais(usuario);

    return this.enviarLogin(credenciais);
  }
}