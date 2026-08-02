# Trabalho de Conclusão - Fundamentos e Padrões de Projeto de Automação de Testes

## Tarefa

Reescreva o código seguindo os princípios de organização modular e utilizando os conceitos aprendidos durante as aulas.

## Código original

Você recebeu um trecho de código de automação que está desorganizado, acoplado e sem boas práticas:

```javascript
// antigo-teste-monolitico.js

// --- VARIÁVEIS GLOBAIS DE ESTADO (MÁ PRÁTICA) ---
let usuarioCadastradoNoBanco = null;
const URL_SISTEMA = "https://api.sistema-moderno.local/v1"; // Hardcoded aqui no meio

// --- HELPER DE ESPERA EXPLÍCITA (MÁ PRÁTICA: FLAKY TEST / TESTE LENTO) ---
function esperarTempoFixo(ms) {
  const date = Date.now();
  let currentDate = null;

  do {
    currentDate = Date.now();
  } while (currentDate - date < ms); // Trava a thread do JS de forma síncrona
}

// --- CLASSE MONOLÍTICA PAGE OBJECT COM TUDO MISTURADO (MÁ PRÁTICA) ---
class SistemaCompletoPage {
  constructor() {
    this.urlLogin = URL_SISTEMA + "/login";
    this.urlCadastro = URL_SISTEMA + "/cadastro";
  }

  // Preenche cadastro e salva no "banco" global
  cadastrar(nome, email, senha) {
    console.log("   [UI] Carregando tela de cadastro: " + this.urlCadastro);
    esperarTempoFixo(500);

    if (!nome || !email || !senha) {
      console.log("   [UI] Erro: Campos em branco detectados na tela!");

      return {
        status: 400,
        mensagem: "Todos os campos de cadastro são obrigatórios"
      };
    }

    console.log("   [UI] Digitando nome: " + nome);
    esperarTempoFixo(300);

    console.log("   [UI] Digitando e-mail: " + email);
    esperarTempoFixo(300);

    console.log("   [UI] Digitando senha: " + senha);
    esperarTempoFixo(400);

    // Grava no estado global (Alto acoplamento)
    usuarioCadastradoNoBanco = { nome, email, senha };

    console.log("   [UI] Clicando no botão de cadastrar...");
    esperarTempoFixo(600);

    return { status: 201, id: 999 };
  }

  // Realiza login buscando no estado global
  logar(email, senha) {
    console.log("   [UI] Carregando tela de login: " + this.urlLogin);
    esperarTempoFixo(500);

    console.log("   [UI] Digitando login: " + email);
    esperarTempoFixo(300);

    console.log("   [UI] Digitando senha: " + senha);
    esperarTempoFixo(300);

    console.log("   [UI] Clicando no botão de entrar...");
    esperarTempoFixo(500);

    // Validação acoplada com variável global
    if (
      usuarioCadastradoNoBanco &&
      email === usuarioCadastradoNoBanco.email &&
      senha === usuarioCadastradoNoBanco.senha
    ) {
      return { status: 200, token: "token_seguro_123" };
    } else if (
      email === "usuario.padrao@sistema.com" &&
      senha === "SenhaSegura123!"
    ) {
      return { status: 200, token: "token_padrao_abc" };
    }

    return { status: 401, erro: "Credenciais inválidas" };
  }
}

// --- EXECUÇÃO DOS TESTES ACOPLADOS (MÁ PRÁTICA: EXECUÇÃO EM SCRIPT ÚNICO) ---
function executarTestesLegados() {
  console.log("==============================================================");
  console.log("⚠️  INICIANDO EXECUÇÃO DO ARQUIVO LEGADO E MONOLÍTICO");
  console.log("==============================================================");

  const app = new SistemaCompletoPage();

  // Teste 1: Cadastro de usuário com sucesso (Massa de dados chumbada)
  console.log("\n🧪 Executando Teste: Cadastro com sucesso");

  const resCadastro = app.cadastrar(
    "João da Silva",
    "joao@email.com",
    "Senha@123"
  );

  if (resCadastro.status === 210 || resCadastro.status === 201) {
    console.log("   ✅ Cadastro passou!");
  } else {
    throw new Error("Falha no teste de cadastro!");
  }

  // Teste 2: Cadastro inválido
  console.log("\n🧪 Executando Teste: Cadastro Inválido");

  const resCadastroInvalido = app.cadastrar(
    "Usuário Sem Email",
    "",
    "Senha123"
  );

  if (
    resCadastroInvalido.status === 400 &&
    resCadastroInvalido.mensagem ===
      "Todos os campos de cadastro são obrigatórios"
  ) {
    console.log("   ✅ Teste de cadastro inválido passou!");
  } else {
    throw new Error("Falha ao validar campos obrigatórios!");
  }

  // Teste 3: Login com sucesso usando o usuário padrão (Massa hardcoded duplicada)
  console.log("\n🧪 Executando Teste: Login com sucesso (Usuário Padrão)");

  const resLoginPadrao = app.logar(
    "usuario.padrao@sistema.com",
    "SenhaSegura123!"
  );

  if (resLoginPadrao.status === 200 && resLoginPadrao.token) {
    console.log("   ✅ Teste de login padrão passou!");
  } else {
    throw new Error("Falha no login com usuário padrão!");
  }

  // Teste 4: Login com dados inválidos
  console.log("\n🧪 Executando Teste: Login com falha");

  const resLoginFalha = app.logar(
    "errado@email.com",
    "senha_incorreta"
  );

  if (
    resLoginFalha.status === 401 &&
    resLoginFalha.erro === "Credenciais inválidas"
  ) {
    console.log("   ✅ Teste de falha de login passou!");
  } else {
    throw new Error(
      "Falha ao validar erro de credenciais inválidas!"
    );
  }

  console.log("\n==============================================================");
  console.log(
    "🎉 Todos os testes legados passaram (Apesar do código ser péssimo)!"
  );
  console.log("==============================================================");
}

executarTestesLegados();
```

## Estrutura final proposta

```text
pgats-refatoracao-modular/
├── .env
├── .env.example
├── package.json
├── src/
│   ├── config/
│   │   └── environments.js
│   ├── data/
│   │   └── usuarios.js
│   ├── elements/
│   │   ├── cadastro.elements.js
│   │   └── login.elements.js
│   ├── pages/
│   │   ├── cadastro.page.js
│   │   └── login.page.js
│   ├── repositories/
│   │   └── usuario.repositorio.js
│   └── services/
│       └── usuario.servico.js
└── tests/
    ├── cadastro.test.js
    └── login.test.js
```


## Exemplo de variáveis de ambiente

O arquivo `.env.example` deve conter somente os nomes das variáveis utilizadas pelo projeto, sem credenciais reais:

```env
BASE_URL=url
USUARIO_PADRAO_EMAIL=exemplo@exeplo.com
USUARIO_PADRAO_SENHA=SenhaSegura
```

Ao utilizar o projeto, copie o conteúdo para um arquivo `.env` e ajuste os valores conforme o ambiente.
