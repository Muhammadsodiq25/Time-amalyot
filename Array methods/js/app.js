//Array methods
let arr = [{}, null, undefined, "salom", 23];
console.log(arr[2]);
console.log(arr.length);

//push() => Arrayni ohiriga ma'lumot qo'shadi
let ismlar = ["Akbrshox", "Abdulbosit", "RAhmatullo", "Muhammadsodiq"];
console.log(ismlar.push("Ayubxon"));
console.log(ismlar);

//pop() => arrayni ohiridan o'chiradi
console.log(ismlar.pop());
console.log(ismlar);

//shift() => arrayni boshidan olib tashlash
console.log(ismlar.shift());
console.log(ismlar);

//unshift() => arrayni boshiga qo'shadi
console.log(ismlar.unshift("Abdulaziz"));
console.log(ismlar);

//splice() => hohlagan indexni o'chiradi yoki yangi joylaydi
console.log(ismlar.splice(1, 2, "Azizbek"));
console.log(ismlar);

//indexOf() => qaysi indexda turganini aniqlaydi
console.log(ismlar.indexOf("Abdulaziz"));

//reverse() => arrayni teskari holatga o'tkazadi
let laptop = ["Mackbook", "Asus", "HP", "Acer"];
console.log(laptop.reverse());

//stringni ham reverse qila olamiz
let text = "Hello";
console.log(text.split("").reverse().join("")); //olleH

//fill() => arrayni berilgan qiymatga to'ldirish
console.log(laptop.fill("M4"));

//join() => arrayni stringga o'tkazadi
let a = ["a", "b", "c", "d"];
console.log(a.join("-"));

