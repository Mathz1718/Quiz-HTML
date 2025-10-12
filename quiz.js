const perguntas = [
  {
    pergunta: "Qual tag é usada para criar um link em HTML?",
    opcoes: ["<link>", "<a>", "<href>", "<url>"],
    correta: 1
  },
  {
    pergunta: "Qual propriedade do CSS altera a cor do texto?",
    opcoes: ["background-color", "font-color", "text-style", "color"],
    correta: 3
  },
  {
    pergunta: "Em JavaScript, qual comando exibe algo no console?",
    opcoes: ["log.console()", "console.log()", "print()", "echo()"],
    correta: 1
  },
  {
    pergunta: "Qual tag HTML é usada para inserir uma imagem?",
    opcoes: ["<img>", "<src>", "<picture>", "<image>"],
    correta: 0
  },
  {
    pergunta: "Qual unidade de medida é relativa ao tamanho da fonte base?",
    opcoes: ["px", "em", "cm", "%"],
    correta: 1
  },
  {
    pergunta: "Em JavaScript, qual desses é um tipo de dado primitivo?",
    opcoes: ["Array", "Object", "String", "Function"],
    correta: 2
  },
  {
    pergunta: "O que significa CSS?",
    opcoes: ["Cascading Style Sheets", "Creative Style Syntax", "Central System Style", "Computer Styled Syntax"],
    correta: 0
  }
];

let indiceAtual = 0;
let acertos = 0;
let respostaSelecionada = null;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.querySelectorAll(".opcao");
const proximaEl = document.getElementById("proxima");
const resultadoEl = document.getElementById("resultado");
const barraEl = document.getElementById("barra");
const porcentagemEl = document.getElementById("porcentagem");
const mensagemEl = document.getElementById("mensagem");
const tituloResultadoEl = document.getElementById("tituloResultado");

function carregarPergunta() {
  const atual = perguntas[indiceAtual];
  perguntaEl.textContent = atual.pergunta;
  respostaSelecionada = null;
  proximaEl.disabled = true;

  opcoesEl.forEach((btn, i) => {
    btn.textContent = atual.opcoes[i];
    btn.disabled = false;
    btn.style.background = "#f9f9f9";
    btn.style.color = "#000";
    btn.onclick = () => selecionarResposta(i);
  });
}

function selecionarResposta(indice) {
  respostaSelecionada = indice;
  opcoesEl.forEach(btn => {
    btn.style.background = "#f9f9f9";
    btn.style.color = "#000";
  });
  opcoesEl[indice].style.background = "#000";
  opcoesEl[indice].style.color = "#fff";
  proximaEl.disabled = false;
}

proximaEl.addEventListener("click", () => {
  const atual = perguntas[indiceAtual];
  if (respostaSelecionada === atual.correta) {
    acertos++;
  }

  indiceAtual++;
  if (indiceAtual < perguntas.length) {
    carregarPergunta();
  } else {
    mostrarResultado();
  }
});

function mostrarResultado() {
  document.getElementById("pergunta").style.display = "none";
  document.getElementById("opcoes").style.display = "none";
  proximaEl.style.display = "none";
  resultadoEl.classList.remove("hidden");

  const nome = localStorage.getItem("nomeJogador") || "Jogador";
  tituloResultadoEl.textContent = `Resultado Final, ${nome}!`;

  const total = perguntas.length;
  const porcentagem = Math.round((acertos / total) * 100);
  barraEl.style.width = `${porcentagem}%`;
  porcentagemEl.textContent = `${porcentagem}% de acerto (${acertos}/${total})`;

  let mensagem = "";
  if (porcentagem === 100) mensagem = "Perfeito! Você mandou muito bem!";
  else if (porcentagem >= 75) mensagem = "Excelente! Você foi muito bem!";
  else if (porcentagem >= 50) mensagem = "Bom trabalho, mas dá pra melhorar!";
  else mensagem = "Não desanime! Tente novamente!";

  mensagemEl.textContent = mensagem;
}

// inicia o quiz
carregarPergunta();
