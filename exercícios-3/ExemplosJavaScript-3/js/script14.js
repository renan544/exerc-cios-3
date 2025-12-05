let n = Number(prompt("Digite um número:"));
let fat = 1;
let i = n;

while (i > 1) {
    fat *= i;
    i--;
}

console.log("Fatorial = " + fat);
