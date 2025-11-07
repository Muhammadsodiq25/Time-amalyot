//1-length - string uzunligini aniqlash uchun
let ism = "Muhammadsodiq"
let ism2 = "Rahmatullo"

console.log(ism.length);
console.log(ism2.length);

console.log("");

//2-toUpperCase() - string harflarini katta harfga o'girish
let laptop = "acer nitro v15"
console.log(laptop.toLocaleUpperCase());

console.log("");

//3-toLowerCase() - string harflarini kichik harfga o'girish
let phone = 'GOOGLE PIXEL'
console.log(phone.toLocaleLowerCase());

console.log("");


//4-replace() - string matni o'zgartirish va bu birinchi qiymatni o'zgartiradi
let text1 = 'welcome to NewOxford'
console.log(text1.replace('o', 'a'));
console.log(text1.replace("NewOxford", "Algoritm"));

console.log("");

//5-replaceAll() - string matni o'zgartirish va bu barcha qiymatni o'zgartiradi
let text2 = 'hello world'
console.log(text2.replaceAll('o', 'O'));

console.log("");

//6-repeat() - string matni qayta-qayta takrorlab beradi
let text3 = 'salom '
console.log(text3.repeat(2));

console.log("");

//7-trim() - bo'sh joyni (space) o'chirib beradi
let text4 = '  hello                        '
console.log(text4.trim().length);

console.log("");

//8-concat() - stringlarni bir biriga qo'chib beradi
let str1 = 'Ahror'
let str2 = 'Sardor'
let str3 = str1.concat(" ", str2)
console.log(str3);

console.log("");

//9-chartAt() - berilgan index ga mos string harifini qaytaradi
let text5 = 'Malibu'
console.log(text5.charAt(1));

console.log("");

//10-at() - chartAt() o'xshaydi lekin manfiy(-) index ham qabul qiladi
let text6 = 'porche'
console.log(text6.at(-1));


/*
//Homework
//1
let text2 = 'Asus TUF'
let text1 = "Acer Nitro v15"
console.log(text1.length);
console.log(text2.length);

//2
let car = "Bugatti"
console.log(car.toLocaleUpperCase());

let laptop = 'dell'
console.log(laptop.toLocaleUpperCase());

//3
let book = "SARIQ DEVNI MINIB"
console.log(book.toLocaleLowerCase());
let book2 = "OQ KEMA"
console.log(book2.toLocaleLowerCase());

//4
let text3 = 'Hello World!'
console.log(text3.replace('!', "??"));
let rplc = 'bugatti'
console.log(rplc.replace("b", "B"));

//5
let text4 = 'hello world'
console.log(text4.replaceAll('l', 'I'));
let rplcall = 'Google'
console.log(rplcall.replaceAll('o', '♾️'));

//6
let rpt = 'gg '
console.log(rpt.repeat(20));
let rpt2 = 'hello '
console.log(rpt.repeat(30));

//7
let trm = 'hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello hello'
console.log(trm.trim().length);
let trm2 = '                                                    hello                                                       '
console.log(trm2.trim().length);

//8
let cnct1 = 'hello'
let cnct2 = 'world!'
let cnct3 = cnct1.concat(" ", cnct2)
console.log(cnct3);
let cnct4 = 'Muham'
let cnct5 = 'madsodiq'
let cnct6 = cnct4.concat(" ", cnct5)
console.log(cnct6);

///9
let chrta = "Bugatti"
console.log(chrta.charAt(2));
let chrta2 = "Lamborgini"
console.log(chrta2.charAt(4));

//10
let at = 'Bugatti'
console.log(at.at(-2));
let at2 = "Lamborgini"
console.log(at2.at(-1));
*/