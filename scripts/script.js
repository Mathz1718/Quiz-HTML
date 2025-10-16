document.getElementById("btnComecar").addEventListener("click", function() {
  const nome = document.getElementById("nome").value.trim();
  
  if (nome === "") {
    alert("Por favor, insira seu nome antes de começar!");
  } else {
    localStorage.setItem("nomeJogador", nome);
    window.location.href = "quiz.html";
  }
});


