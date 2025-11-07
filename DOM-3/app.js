// function changeColor() {
//   let text = document.getElementById("colorText");
//   let randomColor = `rgb(${Math.random() * 255},${Math.random() * 255},${
//     Math.random() * 255
//   })`;

//   text.style.color = randomColor;
// }

function change() {
  let box = document.getElementById("box");
  let randomColor = `rgb(${Math.random() * 255},${Math.random() * 255},${
    Math.random() * 255
  })`;
  let randomSize = Math.random() * 255;

  box.style.backgroundColor = randomColor;
  box.style.width = `${randomSize}px`;
  box.style.height = `${randomSize}px`;
  box.style.border = 'none'
}
