const perguntas = [
  { pergunta: "Qual tag é usada para criar um link em HTML?", opcoes: ["<link>", "<a>", "<href>", "<url>"], correta: 1 },
  { pergunta: "Qual propriedade do CSS altera a cor do texto?", opcoes: ["background-color", "font-color", "text-style", "color"], correta: 3 },
  { pergunta: "Em JavaScript, qual comando exibe algo no console?", opcoes: ["log.console()", "console.log()", "print()", "echo()"], correta: 1 },
  { pergunta: "Qual tag HTML é usada para inserir uma imagem?", opcoes: ["<img>", "<src>", "<picture>", "<image>"], correta: 0 },
  { pergunta: "Qual unidade de medida é relativa ao tamanho da fonte base?", opcoes: ["px", "em", "cm", "%"], correta: 1 },
  { pergunta: "Em JavaScript, qual desses é um tipo de dado primitivo?", opcoes: ["Array", "Object", "String", "Function"], correta: 2 },
  { pergunta: "O que significa CSS?", opcoes: ["Cascading Style Sheets", "Creative Style Syntax", "Central System Style", "Computer Styled Syntax"], correta: 0 },
  { pergunta: "Em HTML, qual tag é usada para criar uma lista ordenada?", opcoes: ["<ul>", "<li>", "<ol>", "<list>"], correta: 2 },
  { pergunta: "Qual propriedade do CSS define o tamanho da fonte?", opcoes: ["font-size", "text-size", "size", "font-style"], correta: 0 },
  { pergunta: "Qual comando JavaScript é usado para declarar uma variável?", opcoes: ["let", "define", "variable", "vvar"], correta: 0 },
  { pergunta: "Qual atributo HTML é usado para definir um link de imagem?", opcoes: ["src", "href", "alt", "link"], correta: 0 },
  { pergunta: "Qual seletor CSS é usado para selecionar um id?", opcoes: [".id", "#", "*", "&"], correta: 1 },
  { pergunta: "O que o método 'addEventListener' faz em JavaScript?", opcoes: ["Adiciona um evento a um elemento", "Cria uma variável", "Muda o CSS", "Remove um elemento"], correta: 0 },
  { pergunta: "Qual tag HTML representa o conteúdo principal da página?", opcoes: ["<main>", "<section>", "<div>", "<body>"], correta: 0 },
  { pergunta: "Em CSS, qual comando centraliza um texto?", opcoes: ["text-align: center;", "align: middle;", "center-text: true;", "text-position: center;"], correta: 0 }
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
  if (respostaSelecionada === atual.correta) acertos++;
  indiceAtual++;
  if (indiceAtual < perguntas.length) carregarPergunta();
  else mostrarResultado();
});


function mostrarResultado() {
  document.getElementById("pergunta").style.display = "none";
  document.getElementById("opcoes").style.display = "none";
  proximaEl.style.display = "none";
  resultadoEl.classList.remove("hidden");

  const nome = localStorage.getItem("nomeJogador") || "Jogador";
  tituloResultadoEl.textContent = `Resultado Final, ${nome}!`;

  const total = perguntas.length;
  const erros = total - acertos;
  const porcentagem = Math.round((acertos / total) * 100);


  barraEl.style.width = `${porcentagem}%`;
  porcentagemEl.textContent = `${porcentagem}% de acerto (${acertos} acertos e ${erros} erros de ${total})`;


  let mensagem = "";
  if (porcentagem >= 80) mensagem = "Excelente!";
  else if (porcentagem >= 50) mensagem = "Bom desempenho!";
  else mensagem = "Precisa melhorar!";
  mensagemEl.textContent = mensagem;


  const ctx = document.createElement("canvas");
  ctx.id = "grafico";
  resultadoEl.appendChild(ctx);

  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [{
        data: [acertos, erros],
        backgroundColor: ["#4caf50", "#f44336"]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
}


carregarPergunta();

