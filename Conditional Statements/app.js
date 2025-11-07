// // if-else switch, ternary operator
// let age = +prompt('Enter your age:');

// if (age >= 18) {
//     console.log('You are an adult.');

// }else {
//     console.log('You are a minor.');
// }

// let password = +prompt('Enter password:');

// if (password === 12345) {
//     console.log('Access granted.');
// }else {
//     console.log('Access denied.');
// }


// let trafficlight = prompt('Enter traffic light color (red, yellow, green):');

// if (trafficlight === 'red') {
//     console.log('Stop!');
// }else if (trafficlight === 'yellow') {
//     console.log('Get ready to stop!');
// }else if (trafficlight === 'green') {
//     console.log('Go!');
// }else {
//     console.log('Be careful');
// }



// // switch

// let age = +prompt('Yoshingizni kiriting:');
// switch (true) {
//     case age <= 18:
//         console.log('siz yoshsiz');
//         break;
//     case age >= 18 && age <= 60:
//         console.log('Siz kotta bolasiz');
//         break;
//     case age >= 60:
//         console.log('Siz keksasiz');
//         break;
//     default:
//         console.log('Noto\'g\'ri yosh kiritdingiz');
//         break;            
// }


// // Ternary operator
// let yosh = 18
// const fuu = (yosh >= 18) ? 'siz kotta bolasiz' : 'siz yoshsiz';            
// console.log(fuu);   





//Uy ishi
// if else 
let color = prompt('Enter a color (red, yellow, blue, light blue):');
if (color === 'red') {
    console.log('It is warm color.');
} else if (color === 'yellow') {
    console.log('It is warm color.');
} else if (color === 'blue') {
    console.log('It is cold color.');
} else if (color === 'light blue') {
    console.log('It is cold color.');
} else {
    console.log('Unknown color.');
}   


// switch
let rang = prompt('Rangni kiriting (qizil, sariq, ko\'k, och ko\'k):');
switch (rang) {
    case 'red':
    case 'yellow':
        console.log('Bu iliq rang.');
        break;
    case 'blue':
    case 'light blue':
        console.log('Bu sovuq rang.');
        break;
    default:
        console.log('Notanish rang.');
        break;
}






// Arifmetik operatorlar
const x = 30
const y = 10
console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);


// Belgilash operatorlari
let m = 50
m += 10
m -= 5
m *= 2
m %= 3
m /= 5
console.log(m);
// Taqqoslash operatorlari
const p = 25
const q = 30
console.log(p < q);
console.log(p > q);
console.log(p == q);
console.log(p != q);
console.log(p <= q);
console.log(p >= q);
// Mantiqiy operatorlar
let a1 = "JavaScript"
let b1 = "Programming"
console.log(a1 && b1);
console.log(a1 || b1);
console.log(!a1);
console.log(!b1);
let a2 = true
let b2 = false
console.log(a2 && b2);
console.log(a2 || b2);
console.log(!a2);
console.log(!b2);
console.log(a2 && !b2);
