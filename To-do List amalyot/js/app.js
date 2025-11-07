let title = document.querySelector(".title");
console.log(title);
let input = document.getElementById("input");
console.log(input);
let btn = document.getElementById("btn");
console.log(btn);
let list = document.getElementById("list");

title.style.color = "crimson";
title.style.fonrFamily = "cursive";

btn.addEventListener("click", () => {
  let text = input.value.trim();
  if (text == "") {
    alert("Avval listga ma'lumot yozing!");
    list.remove();
  }
  let li = document.createElement("li");
  li.textContent = text;
  li.style.display = "flex";
  li.style.padding = "5px 20px";
  li.style.border = "2px solid black";
  let del = document.createElement("button");
  del.textContent = "❌";
  del.addEventListener("click", () => {
    li.remove();
  });

  let edit = document.createElement("button");
  edit.textContent = "Edit";
  edit.classList = "edit";
  let red = document.createElement("button");
  red.classList = "red";
  let green = document.createElement("button");
  green.classList = "green";
  let blue = document.createElement("button");
  blue.classList = "blue";
  let purple = document.createElement("button");
  purple.classList = "purple";
  let yellow = document.createElement("button");
  yellow.classList = "yellow";
  let pink = document.createElement("button");
  pink.classList = "pink";
  let removeColor = document.createElement("button");
  removeColor.classList = "remove-color";
  removeColor.textContent = "remove color";

  removeColor.addEventListener("click", () => {
    li.style.color = "black";
    removeColor.remove();
  });
  edit.addEventListener("click", () => {
    li.appendChild(red);
    li.appendChild(green);
    li.appendChild(blue);
    li.appendChild(yellow);
    li.appendChild(purple);
    li.appendChild(pink);
  });

  red.textContent = "Red";
  red.style.color = "red";
  red.addEventListener("click", () => {
    li.style.color = "red";
    red.remove();
    green.remove();
    blue.remove();
    purple.remove();
    yellow.remove();
    pink.remove();
    li.appendChild(removeColor);
  });

  green.textContent = "Green";
  green.style.color = "green";
  green.addEventListener("click", () => {
    li.style.color = "green";
    red.remove();
    green.remove();
    blue.remove();
    purple.remove();
    yellow.remove();
    pink.remove();
    li.appendChild(removeColor);
  });

  blue.textContent = "Blue";
  blue.style.color = "blue";
  blue.addEventListener("click", () => {
    li.style.color = "blue";
    red.remove();
    green.remove();
    blue.remove();
    purple.remove();
    yellow.remove();
    pink.remove();
    li.appendChild(removeColor);
  });

  yellow.textContent = "Yellow";
  yellow.style.color = "yellow";
  yellow.addEventListener("click", () => {
    li.style.color = "yellow";
    red.remove();
    green.remove();
    blue.remove();
    purple.remove();
    yellow.remove();
    pink.remove();
    li.appendChild(removeColor);
  });

  purple.textContent = "Purple";
  purple.style.color = "purple";
  purple.addEventListener("click", () => {
    li.style.color = "purple";
    red.remove();
    green.remove();
    blue.remove();
    purple.remove();
    yellow.remove();
    pink.remove();
    li.appendChild(removeColor);
  });

  pink.textContent = "Pink";
  pink.style.color = "pink";
  pink.addEventListener("click", () => {
    li.style.color = "pink";
    red.remove();
    green.remove();
    blue.remove();
    purple.remove();
    yellow.remove();
    pink.remove();
    li.appendChild(removeColor);
  });
  li.appendChild(edit);
  li.appendChild(del);
  list.appendChild(li);
  input.value = "";
});
