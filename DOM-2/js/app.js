// //Selectors

// //1-getElementByClassName('')[1]
// //2-getElementById('')
// //3-QuerySelector(. # tag)
// //4-QuerySelectorAll(. # tag)[1]

// //1-HTML elementlarni chaqirib olish
// let container = document.querySelector('.container')

// //2-Yangi elemtn yaratish
// let p = document.createElement('p')
// p.textContent = 'Hello world'

// ///2-Yangi elementga class qo'shish yoki o'chirish
// p.classList.add('text')
// // p.classList.remove('text') classni o'chiradi
// // p.classList.toggle('text') class bo'lsa o'chiradi yo'q bo'lsa qo'shadi

// //4-Ota elementga yaratilgan elementni qo'shish
// container.append(p)
// console.log(container);

// //5-Yangi elementga style berish
// p.style.color = 'red'
// p.style.fontSize = '300px'
// p.style.fontWeight = '700'

//Task

// let body = document.querySelector('body')
// let ul = document.createElement('ul')
// let li1 = document.createElement('li')
// let li2 = document.createElement('li')
// let li3 = document.createElement('li')
// let li4 = document.createElement('li')
// li1.textContent = 'Minecraft'
// li2.textContent = 'Roblox'
// li3.textContent = 'Pubg'
// li4.textContent = 'Fortnite'

// li1.classList.add('liked')
// li2.classList.add('liked')
// li3.classList.add('disliked')
// li4.classList.add('disliked')

// body.append(ul)
// ul.append(li1,li2,li3,li4)
// console.log(body);

// li1.style.color = 'green'
// li2.style.color = 'green'
// li3.style.color = 'red'
// li4.style.color = 'red'



//Homework
let body = document.querySelector('body')
let div1 = document.createElement('div')
let div2 = document.createElement('div')
let div3 = document.createElement('div')
let div4 = document.createElement('div')
let text1 = document.createElement('h1')
let text2 = document.createElement('h1')
let text3 = document.createElement('h1')
let text4 = document.createElement('h1')

body.append(div1,div2,div3,div4)
div1.append(text1)
div2.append(text2)
div3.append(text3)
div4.append(text4)

text1.textContent = '1'
text2.textContent = '2'
text3.textContent = '3'
text4.textContent = '4'

div1.classList.add('box')
div2.classList.add('box')
div3.classList.add('box')
div4.classList.add('box')

div1.style.height = '100px'
div1.style.width = '100px'
div1.style.backgroundColor = 'green'
div1.style.color = 'white'
div1.style.marginTop = '50px'
div1.style.marginBottom = '20px'

div2.style.height = '100px'
div2.style.width = '100px'
div2.style.backgroundColor = 'green'
div2.style.color = 'white'
div2.style.marginTop = '50px'
div2.style.marginBottom = '20px'

div3.style.height = '100px'
div3.style.width = '100px'
div3.style.backgroundColor = 'red'
div3.style.color = 'white'
div3.style.marginTop = '50px'
div3.style.marginBottom = '20px'

div4.style.height = '100px'
div4.style.width = '100px'
div4.style.backgroundColor = 'red'
div4.style.color = 'white'
div4.style.marginTop = '50px'
div4.style.marginBottom = '20px'

console.log(body);
