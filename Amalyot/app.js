const sidebar = document.getElementById('sidebar')
const menu = document.getElementById('menu')

menu.addEventListener('click', function () {
    if (sidebar.style.right === '0%') {
        sidebar.style.right = '-20%'
    } else{
        sidebar.style.right = '0%'
    }
})



const cart = document.getElementById("cart");


cart.addEventListener("click", function () {
    if (cart.style.background === "blue") {
        cart.style.borderRadius = "0%";
        cart.style.background = "red";
        cart.style.borderRadius = "0%";
    } else {
        cart.style.background = "blue";
        cart.style.borderRadius = "50%";
    }
});