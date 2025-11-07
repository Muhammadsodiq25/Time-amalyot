//11-includes - string matnidan berilgan qiymatni qidiradi bo'lsa true yo'q bo'lsa false
let text7 = 'yomg\'ir'
console.log(text7.includes('m'));

//12-indexOf() - string ichida berilgan qiymatga mos indexini qaytaradi 
let text8 = 'Namangan'
console.log(text8.indexOf('g'));

//13-lastIndexOf() - string ichida eng oxirgi indexini qaytaradi, berilgan qiymatga mos bo'lgan
let text9 = 'namangan'
console.log(text9.lastIndexOf('n'));

//14-Slice(start, end) - string orasidan qiymatni kesib olish
let text10 = 'apple'
console.log(text10.slice(1, 3));
console.log(text10.slice(-2));

//15-Substring(start, end) - slice bilan bir hil lekin manfiy index qabul qilmaydi
let text11 = 'apple'
console.log(text11.substring(1, 3));
console.log(text11.substring(-2)); //ishlamaydi

// 16-split() - string orasidagi belgini oladi va o'sha yerdan ularni bo'lib array hosil qilib beradi
 let fruits = "apple,banna,grape"
 console.log(fruits.split(',')); 



/*
//Tasks
//1
let ism = prompt("Ismingizni kiriting:")
let trim = ism.trim()
let amallar = trim.charAt(0).toLocaleUpperCase()
let amallar2 = trim.slice(1).toLocaleLowerCase()
let natija = amallar + amallar2
console.log(natija);


//2
let gmail = prompt("Emailingizni kiriting:")
gmailinc = gmail.includes('@gmail.com')
if (gmailinc !== false ) {
    console.log("Emailingiz to'g'ri");
}else {
    console.log('Emailingiz noto\'g\'ri');
}
*/

/*
//4
let fruits = "apple,banna,grape"
console.log(fruits.split(',')); 

//5
let jpg = prompt("Faylni formati bilan kiriting:")
jpg_tek = jpg.includes('jpg')
if(jpg_tek === true) {
    console.log("Fayl to'g'ri keladi");
}else {
    console.log("Fayl to'g'ri kelmaydi");
}

console.log(" ");

//6
let text = "JavaScript"
console.log(text.slice(4));

console.log(" ");

//7
let text2 = 'ha '
console.log(text2.repeat(4));

console.log(" ");

//8
let text3 = 'Hello'
let text4 = text3.charAt(0)
console.log(text4);

console.log("");

//9
let text5 = 'banana'
console.log(text5.replaceAll('a', 'o'));

console.log(" ");

//10
let text6 = 'developer'
length = text6.length
if(length % 2 === 0) {
    console.log(("Juft"));
}else {
    console.log("Toq");
}
*/