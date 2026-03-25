let user = [
  {
    id: 1,
    curso: "Técnicas Gráficas",
    duracao: 470,
    modulos: "I e II",
    valor: "R$ 300,00",
  },
  {
    id: 2,
    curso: "Desenvolvimento Web",
    duracao: 65,
    modulos: "II",
    valor: "R$ 180,00",
  },
  {
    id: 3,
    curso: "Desenvolvimento Mobile",
    duracao: 89,
    modulos: "Expert",
    valor: "R$ 150,00",
  },
  {
    id: 4,
    curso: "Javascript",
    duracao: 270,
    modulos: "FullStack",
    valor: "R$ 250,00",
  },
  { id: 5, curso: "Java", duracao: 77, modulos: "Basic", valor: "R$ 320,00" },
  {
    id: 6,
    curso: "C",
    duracao: 91,
    modulos: "Intermediary",
    valor: "R$ 220,00",
  },
  {
    id: 7,
    curso: "Cobol",
    duracao: 230,
    modulos: "Intermediary",
    valor: "R$ 190,00",
  },
  {
    id: 8,
    curso: "Julia",
    duracao: 170,
    modulos: "Advanced",
    valor: "R$ 420,00",
  },
];

// function buscarUser() {
//   /* let idDigitado = document.querySelector("#idUserr").value; */
//   let idDigitado = document.getElementById("xUser").value;
//   let userEncontrado = user.find((y) => y.id == idDigitado);

//   if (userEncontrado) {
//     document.getElementById("nome_curso").innerText = userEncontrado.curso;
//     document.getElementById("duracao").innerText = userEncontrado.duracao;
//     document.getElementById("modulos").innerText = userEncontrado.modulos;
//     document.getElementById("valor").innerText = userEncontrado.valor;
//   } else {
//     document.getElementById("nome_curso").innerText = "User not found";
//     document.getElementById("duracao").innerText = "";
//     document.getElementById("modulos").innerText = "";
//     document.getElementById("valor").innerText = "";
//   }
// }

function buscarUser() {
  let idDigitado = document.getElementById("xUser").value;

  // Debug amigável: veja no console se o ID está sendo capturado
  console.log("Buscando o ID:", idDigitado);

  let userEncontrado = user.find((y) => y.id == idDigitado);

  if (userEncontrado) {
    document.getElementById("nome_curso").innerText = userEncontrado.curso;
    document.getElementById("duracao").innerText = userEncontrado.duracao;
    document.getElementById("modulos").innerText = userEncontrado.modulos;
    document.getElementById("valor").innerText = userEncontrado.valor;
  } else {
    document.getElementById("nome_curso").innerText = "Curso não encontrado";
    document.getElementById("duracao").innerText = "-";
    document.getElementById("modulos").innerText = "-";
    document.getElementById("valor").innerText = "-";
  }
}
