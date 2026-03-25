const { captureOwnerStack } = require("react");

let user = [
  { id: 1, nome: "Maria", idade: 47 },
  { id: 2, nome: "João", idade: 65 },
  { id: 3, nome: "Vanessa", idade: 89 },
  { id: 4, nome: "Jorge", idade: 27 },
  { id: 5, nome: "Claudio", idade: 77 },
  { id: 6, nome: "Jeam", idade: 91 },
  { id: 7, nome: "Taís", idade: 23 },
  { id: 8, nome: "Heitor", idade: 17 },
];

function buscarUser() {
  let idDigitado = document.querySelector("#idUserr").value;
  /* let idDigitado = document.getElementById("idUser").value;*/
  let userEncontrado = user.find((u) => u.id == idDigitado);

  if (userEncontrado) {
    document.getElementById("nome").innerText = userEncontrado.nome;
    document.getElementById("idade").innerText = userEncontrado.idade;
  } else {
    document.getElementById("nome").innerText = "User not found";
    document.getElementById("idade").innerText = "";
  }
}

CURSO;
DURACAO;
MODULOS;
VALOR;
