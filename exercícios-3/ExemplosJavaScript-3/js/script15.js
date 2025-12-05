let nome = "";
let soma = 0;
let qtd = 0;

while (nome !== "fim") {
    nome = prompt("Nome (digite 'fim' para parar):");
    if (nome === "fim") break;

    let idade = Number(prompt("Idade:"));
    soma += idade;
    qtd++;
}

console.log("Média das idades = " + (soma / qtd));
