import { test } from "node:test";
import assert from "node:assert/strict";

import {
  environment
} from "../src/config/environments.js";

import {
  criarUsuarioValido,
  usuarioSemEmail
} from "../src/data/usuarios.js";

import {
  UsuarioRepositorio
} from "../src/repositories/usuario.repositorio.js";

import {
  UsuarioServico
} from "../src/services/usuario.servico.js";

import {
  CadastroPage
} from "../src/pages/cadastro.page.js";

function criarPaginaCadastro() {
  const usuarioRepositorio = new UsuarioRepositorio();

  const usuarioServico = new UsuarioServico(
    usuarioRepositorio
  );

  return new CadastroPage(
    usuarioServico,
    environment.baseUrl
  );
}

test("deve cadastrar um usuário com sucesso", () => {
  const cadastroPage = criarPaginaCadastro();
  const usuario = criarUsuarioValido();

  const resposta = cadastroPage.cadastrar(usuario);

  assert.equal(resposta.status, 201);
  assert.ok(resposta.id);
});

test("deve validar os campos obrigatórios", () => {
  const cadastroPage = criarPaginaCadastro();

  const resposta = cadastroPage.cadastrar(
    usuarioSemEmail
  );

  assert.equal(resposta.status, 400);

  assert.equal(
    resposta.mensagem,
    "Todos os campos de cadastro são obrigatórios"
  );
});