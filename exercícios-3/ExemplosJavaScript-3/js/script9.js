let i = 1;
let soma = 0;

while (i <= 5) {
    let nome = prompt("Nome:");
    let idade = Number(prompt("Idade:"));
    soma += idade;
    i++;
}

console.log("Média das idades = " + soma / 5);
