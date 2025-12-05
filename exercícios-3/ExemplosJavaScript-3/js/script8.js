let limite = Number(prompt("Digite um número:"));
let a = 0, b = 1;

while (a <= limite) {
    console.log(a);
    let temp = a + b;
    a = b;
    b = temp;
}
