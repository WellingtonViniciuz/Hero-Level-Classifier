const nivelDoJogador = require("./nivelDoJogador.js.js");

let listaDeHerois = [
    { nome: "Goku", xp: 8000 },
    { nome: "Mulher Maravilha", xp: 10500 },
    { nome: "Batman", xp: 500 },
    { nome: "Naruto", xp: 2500 }
];

for (let i = 0; i < listaDeHerois.length; i++) {

    let heroi = listaDeHerois[i];

    nivelDoJogador(heroi.nome, heroi.xp);
}