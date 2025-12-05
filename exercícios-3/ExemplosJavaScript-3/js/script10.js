let i = 1;
let a = 0, b = 1;

while (i <= 20) {
    console.log(a);
    let temp = a + b;
    a = b;
    b = temp;
    i++;
}
