let mainEmoji = document.getElementById("main-emoji");
let question = document.getElementById("question");
let sad = document.getElementById("sad");
let angry = document.getElementById("angry");
let happy = document.getElementById("happy");
console.log(mainEmoji, question, sad, angry, happy);

sad.addEventListener("click", () => {
  mainEmoji.textContent = sad.textContent;
  question.textContent = "Hafaman";
});

angry.addEventListener("click", () => {
  mainEmoji.textContent = angry.textContent;
  question.textContent = "Jaxldorman";
});

happy.addEventListener("click", () => {
  mainEmoji.textContent = happy.textContent;
  question.textContent = "Hursandman";
});
