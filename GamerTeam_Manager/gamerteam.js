const entrada = require("prompt-sync")();
let jogadores = [];
let sistemaLigado = true;

function mostrarMenu() {
  console.log("\n===== GAMERTEAM MANAGER =====");
  console.log("1 - Cadastrar jogador");
  console.log("2 - Listar jogadores");
  console.log("3 - Buscar jogador");
  console.log("4 - Atualizar pontuação");
  console.log("5 - Sair");
}

function cadastrarJogador() {
  let nome = entrada("Digite o nome do jogador: ").trim();
  let equipe = entrada("Digite a equipe do jogador: ").trim();
  let pontuacao = Number(entrada("Digite a pontuação inicial: "));

  if (nome === "" || isNaN(pontuacao)) {
    console.log("Dados inválidos. Cadastro cancelado.");
    return;
  }

  let jogador = {
    nome: nome,
    equipe: equipe,
    pontuacao: pontuacao
  };

  jogadores.push(jogador);
  console.log("Jogador cadastrado com sucesso!");
}

function listarJogadores() {
  if (jogadores.length === 0) {
    console.log("Nenhum jogador cadastrado.");
    return;
  }

  console.log("\n===== JOGADORES CADASTRADOS =====");
  for (let i = 0; i < jogadores.length; i++) {
    console.log(
      (i + 1) + ". " +
      jogadores[i].nome +
      " | Equipe: " +
      jogadores[i].equipe +
      " | Pontos: " +
      jogadores[i].pontuacao
    );
  }
}

function buscarJogador() {
  let nomePesquisa = entrada("Qual jogador deseja procurar? ").trim();
  let encontrado = false;

  for (let i = 0; i < jogadores.length; i++) {
    if (jogadores[i].nome.toLowerCase() === nomePesquisa.toLowerCase()) {
      console.log("\nJOGADOR ENCONTRADO!");
      console.log("Nome: " + jogadores[i].nome);
      console.log("Equipe: " + jogadores[i].equipe);
      console.log("Pontuação: " + jogadores[i].pontuacao);
      encontrado = true;
      break;
    }
  }

  if (!encontrado) {
    console.log("Jogador não encontrado.");
  }
}

function atualizarPontuacao() {
  console.log("\n--- ATUALIZAÇÃO DE RANKING ---");
  let nomePesquisa = entrada("Qual jogador deseja atualizar? ").trim();
  let jogadorEncontrado = false;

  for (let i = 0; i < jogadores.length; i++) {
    if (jogadores[i].nome.toLowerCase() === nomePesquisa.toLowerCase()) {
      let pontosGanhos = Number(
        entrada("Quantos pontos ele ganhou hoje? ")
      );

      if (isNaN(pontosGanhos) || pontosGanhos < 0) {
        console.log("Quantidade de pontos inválida. Digite um valor igual ou maior que zero.");
        return;
      }

      jogadores[i].pontuacao = jogadores[i].pontuacao + pontosGanhos;
      console.log(
        "SUCESSO! A pontuação de " +
        jogadores[i].nome +
        " agora é " +
        jogadores[i].pontuacao +
        " pontos!"
      );
      jogadorEncontrado = true;
      break;
    }
  }

  if (!jogadorEncontrado) {
    console.log("ERRO! Jogador não encontrado.");
  }
}

while (sistemaLigado) {
  mostrarMenu();
  let opcao = entrada("Escolha uma opção: ").trim();

  switch (opcao) {
    case "1":
      cadastrarJogador();
      break;
    case "2":
      listarJogadores();
      break;
    case "3":
      buscarJogador();
      break;
    case "4":
      atualizarPontuacao();
      break;
    case "5":
      sistemaLigado = false;
      console.log("Sistema encerrado. Até mais!");
      break;
    default:
      console.log("Opção inválida. Escolha uma opção do menu.");
      break;
  }
}
