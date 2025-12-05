let n = Number(prompt("Digite um número:"));
let i = 1;
let divisores = 0;

while (i <= n) {
    if (n % i === 0) {
        divisores++;
    }
    i++;
}

if (divisores === 2) {
    console.log("É primo");
} else {
    console.log("Não é primo");
}
