// let btn1 = document.querySelector('.btn1')
// let btn2 = document.querySelector('.btn2')

// let box1 = document.getElementsByClassName('box1')[0]
// let box2 = document.getElementsByClassName('box2')[0]
// let box3 = document.getElementsByClassName('box3')[0]
// let box4 = document.getElementsByClassName('box4')[0]

// btn1.addEventListener('mouseenter', () => {
//     box1.classList.add('box')
//     box2.classList.add('box')
//     box3.classList.add('box')
//     box4.classList.add('box')
// })

// btn2.addEventListener('mouseleave', () => {
//     box1.classList.remove('box')
//     box2.classList.remove('box')
//     box3.classList.remove('box')
//     box4.classList.remove('box')
// })

// let input = document.querySelector('.text')
// let inpBox = document.querySelector('.inputBox')

// input.addEventListener('input', () => {
//     inpBox.style.border = '4px solid green'
//     inpBox.textContent = `Salom ` + input.value
//     inpBox.style.backgroundColor = 'black'
//     inpBox.style.color = 'white'
// })


//Tasks
let body = document.querySelector('body')
let ol = document.createElement('ol')
body.append(ol)

let li1 = document.createElement('li')
li1.textContent = 'Minecraft'

let li2 = document.createElement('li')
li2.textContent = 'Roblox'

let li3 = document.createElement('li')
li3.textContent = 'Gta V'

let li4 = document.createElement('li')
li4.textContent = 'Fortnite'

let li5 = document.createElement('li')
li5.textContent = 'Valorant'

ol.append(li1,li2,li3,li4,li5)
li1.style.cursor = 'pointer'
li2.style.cursor = 'pointer'
li3.style.cursor = 'pointer'
li4.style.cursor = 'pointer'
li5.style.cursor = 'pointer'
li1.style.fontSize = '45px'
li2.style.fontSize = '45px'
li3.style.fontSize = '45px'
li4.style.fontSize = '45px'
li5.style.fontSize = '45px'


li1.addEventListener('click', () => {
    li1.classList.add('liked')
})
li1.addEventListener('dblclick', () => {
    li1.classList.add('disliked')
    li1.classList.remove('liked')
})

li2.addEventListener('click', () => {
    li2.classList.add('liked')
})
li2.addEventListener('dblclick', () => {
    li2.classList.add('disliked')
    li2.classList.remove('liked')
})

li3.addEventListener('click', () => {
    li3.classList.add('liked')
})

li3.addEventListener('dblclick', () => {
    li3.classList.add('disliked')
    li3.classList.remove('liked')
})

li4.addEventListener('click', () => {
    li4.classList.add('liked')
})

li4.addEventListener('dblclick', () => {
    li4.classList.add('disliked')
    li4.classList.remove('liked')
})

li5.addEventListener('click', () => {
    li5.classList.add('liked')
})

li5.addEventListener('dblclick', () => {
    li5.classList.add('disliked')
    li5.classList.remove('liked')
})