// //Elementlarni html ichidan chaqirish yo'lllari
// //1-Id orqali
// let textById = document.getElementById('text')
// console.log(textById.textContent);

// //2-Class orqali
// let textByClassName = document.getElementsByClassName('text')[0]
// console.log(textByClassName.textContent);

// //3-Universal selector QuerySelector
// let text = document.querySelector('.text')
// console.log(text.textContent);

// //4-Universal selector barchasi uchun QuerySelectorAll
// let allText = document.querySelectorAll('.text')
// console.log(allText.textContent);

// //Homework
// //h1 - class, Google
// //p - id, ma'lumot
// //button - , saytga o'tadigan

//h1
let h1 = document.getElementsByClassName('h1')[0]
console.log(h1.textContent);

//p
let p = document.getElementById('p')
console.log(p.textContent);

//button
let button = document.querySelector('a')
console.log(button.textContent);