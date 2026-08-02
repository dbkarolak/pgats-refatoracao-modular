import { test } from "node:test";
import assert from "node:assert/strict";

import {
  environment
} from "../src/config/environments.js";

import {
  usuarioInvalido
} from "../src/data/usuarios.js";

import {
  UsuarioRepositorio
} from "../src/repositories/usuario.repositorio.js";

import {
  UsuarioServico
} from "../src/services/usuario.servico.js";

import {
  LoginPage
} from "../src/pages/login.page.js";

function criarPaginaLogin() {
  const usuarioRepositorio = new UsuarioRepositorio([
    environment.usuarioPadrao
  ]);

  const usuarioServico = new UsuarioServico(
    usuarioRepositorio
  );

  return new LoginPage(
    usuarioServico,
    environment.baseUrl
  );
}

test("deve realizar login com o usuário padrão", () => {
  const loginPage = criarPaginaLogin();

  const resposta = loginPage.logar(
    environment.usuarioPadrao
  );

  assert.equal(resposta.status, 200);
  assert.ok(resposta.token);
});

test("deve recusar credenciais inválidas", () => {
  const loginPage = criarPaginaLogin();

  const resposta = loginPage.logar(
    usuarioInvalido
  );

  assert.equal(resposta.status, 401);

  assert.equal(
    resposta.erro,
    "Credenciais inválidas"
  );
});