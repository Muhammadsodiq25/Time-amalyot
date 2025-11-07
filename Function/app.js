// Function declaration bu function tepada va pasda ishlatamiz ham ishlayveradi

console.log(greet());

function greet() {
    return 'assalomu aleykum'
}

function fuu() {
    let x = 'salom'
    console.log(x);
    let s = 'hello'
    console.log(s);
    let u = 'salom'
    console.log(u);
    let ff = 'hello'
    console.log(ff);
}

fuu()


console.log();


function hero(name) {
    return `Salom mening ismim ${name} !`
}

console.log(hero(prompt("Ismingizni kiriting:")));



function calculator(x, y) {
    return `Buning Xisobi ${x + y}`
}

console.log(calculator(10, 50));
