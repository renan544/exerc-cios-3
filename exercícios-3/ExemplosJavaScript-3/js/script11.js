let n = Number(prompt("Digite um número:"));
let i = 1;
let soma = 0;

while (i <= n) {
    if (i % 2 === 0) {
        soma += i;
    }
    i++;
}

console.log("Soma dos pares = " + soma);
