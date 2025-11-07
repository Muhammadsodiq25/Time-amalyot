function div1Function() {
  const div1 = document.getElementById("div1");
  const rectangle = document.getElementById("rectangle");
  const add = document.createElement("div");
  let randomColor = `rgb(${Math.random() * 255},${Math.random() * 255},${
    Math.random() * 255
  })`;
  div1.style.background = randomColor;
  add.style.background = randomColor;
  add.classList = "div1";
  rectangle.appendChild(add);
}

function div2Function() {
  const div2 = document.getElementById("div2");
  const collect = document.getElementById("circle");
  const add = document.createElement("div");
  let randomColor = `rgb(${Math.random() * 255},${Math.random() * 255},${
    Math.random() * 255
  })`;
  div2.style.background = randomColor;
  add.style.background = randomColor;
  add.classList = "div2";
  collect.appendChild(add);
}

function div3Function() {
  const div3 = document.getElementById("div3");
  const collect = document.getElementById("triangle");
  const add = document.createElement("div");
  let randomColor = `rgb(${Math.random() * 255},${Math.random() * 255},${
    Math.random() * 255
  })`;
  div3.style.background = randomColor;
  add.style.background = randomColor;
  add.classList = "div3";
  collect.appendChild(add);
}
