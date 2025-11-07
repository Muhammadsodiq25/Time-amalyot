// const red = document.getElementById("red");
// const yellow = document.getElementById("yellow");
// const green = document.getElementById("green");
// console.log(red, yellow, green);

// if (red.style.backgroundColor !== "grey") {
//   setTimeout(() => {
//     red.style.backgroundColor = "grey";
//     yellow.style.backgroundColor = "yellow";
//   }, 3000);
// }

// if (yellow.style.backgroundColor !== "grey") {
//   setTimeout(() => {
//     yellow.style.backgroundColor = "grey";
//     green.style.backgroundColor = "green";
//   }, 4000);
// }

// if (green.style.backgroundColor !== "grey") {
//   setTimeout(() => {
//     red.style.backgroundColor = "red";
//     green.style.backgroundColor = 'grey'
//   }, 5000);
// }

const num = document.getElementById("sec");
const inc = document.getElementById("inc");
const dec = document.getElementById("dec");
const date = new Date();
console.log(num, inc, dec, date);

let count = 0;
inc.addEventListener("click", () => {
  setInterval(() => {
    count++;
    num.textContent = count;
  }, 1000);

  if (count === 10) {
    num.style.color = "blue";
  }
});

dec.addEventListener("click", () => {
  setInterval(() => {
    count--;
    num.textContent = count;
  }, 1000);

  if (count === -10) {
    num.style.color = "blue";
  }
});

if (num.textContent === -10) {
  num.style.color = "blue";
}

if (num.textContent === 10) {
  num.style.color = "blue";
}
