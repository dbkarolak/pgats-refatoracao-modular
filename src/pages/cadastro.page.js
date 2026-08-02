import {
  cadastroElements
} from "../elements/cadastro.elements.js";

export class CadastroPage {
  constructor(usuarioService, baseUrl) {
    this.usuarioService = usuarioService;
    this.urlCadastro = `${baseUrl}/cadastro`;
  }

  acessar() {
    console.log(
      `[UI] Carregando tela de cadastro: ${this.urlCadastro}`
    );
  }
  
  preencherFormulario({ nome, email, senha }) {
    console.log(
      `[UI] Preenchendo ${cadastroElements.campoNome}: ${nome}`
    );

    console.log(
      `[UI] Preenchendo ${cadastroElements.campoEmail}: ${email}`
    );

    console.log(
      `[UI] Preenchendo ${cadastroElements.campoSenha}`
    );

    return { nome, email, senha };
  }

  enviarFormulario(usuario) {
    console.log(
      `[UI] Clicando no ${cadastroElements.botaoCadastrar}`
    );

    return this.usuarioService.cadastrar(usuario);
  }

  cadastrar(usuario) {
    this.acessar();

    const formularioPreenchido =
      this.preencherFormulario(usuario);

    return this.enviarFormulario(formularioPreenchido);
  }
}