//setTimeout - ma'lumot bir belgilangan vaqtdan keyin funkksiyani 1 marta ishga tushirib beradi..

const messageInp = document.querySelector('#messageInp')
const sendBtn = document.querySelector('#sendBtn')
const cancelBtn = document.querySelector('#cancelBtn')
const messageInfo = document.querySelector('.messageInfo span')
const statusInfo = document.querySelector('.status span')

let timeId;
let isSend = false;

function sayHello() {
    isSend = true
    statusInfo.textContent = 'Yuborildi'
    const message = messageInp.value;
    messageInfo.textContent = message
    messageInp.value = ""
}

sendBtn.addEventListener('click', () => {
    timeId = setTimeout(sayHello, 3000)
    statusInfo.textContent = 'Yuborilmoqda...'
    isSend = false
    messageInfo.textContent = ""
})


cancelBtn.addEventListener('click', () => {
    if (!isSend) {
        clearTimeout(timeId)
        statusInfo.textContent = 'Bekor qilindi'
        messageInp.value = ""
    } else {
        alert('Bekor qilib bo\'lmaydi')
    }
})

//setInterval - ma'lum bir belgilangan vaqt intervalida, funksiyani qayta qayta ishga tushirib beradi.

let count = 0
function setInterval1() {
    count++
    console.log(`Hello ${count}`);
    if (count === 5) {
        clearInterval(countId)
    }
}

const countId = setInterval(setInterval1, 1000)

//date
const dateInfo = document.querySelector('.date')
const hourInfo = document.querySelector('.hour')
const monthsdata = ['Jan', 'Feb', 'March', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']



function showDate() {
    const date = new Date()
    const day = date.getDate()
    const year = date.getFullYear()
    const month = monthsdata[date.getMonth()]
    // const month = date.getMonth()
    const hour = date.getHours()
    const min = date.getMinutes()
    const sec = date.getSeconds()

    if (hour < 10) {
        hour = `0${hour}`
    }
    if (min < 10) {
        min = `0${min}`
    }

    if (sec < 10) {
        sec = `0${sec}`
    }


    dateInfo.textContent = `${day} ${month} ${year}`
    hourInfo.textContent = `${hour}:${min}:${sec}`

}

setInterval(showDate, 1000)