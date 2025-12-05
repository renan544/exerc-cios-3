let n = Number(prompt("Digite um número:"));
let i = 1;

while (i <= n) {
    if (n % i === 0) {
        console.log(i);
    }
    i++;
}
