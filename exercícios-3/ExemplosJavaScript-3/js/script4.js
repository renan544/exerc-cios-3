let i = 1;
let soma = 0;

while (i <= 5) {
    let num = Number(prompt("Digite um número:"));
    soma += num;
    i++;
}

console.log("Média = " + soma / 5);
