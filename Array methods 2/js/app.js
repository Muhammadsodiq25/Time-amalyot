// 1.forEach() - array bo'ylab yurib chiqib beradi va for loop kabi va forEAch methodi return qilmaydi
// Arraydagi har bir elementni 2 ga ko'paytirib ekranga chiqar forEach da
let arr8 = [10, 90, 70];
let newArr8 = arr8.forEach((name) => {
  return "forEach", name * 2; // return ishlamaydi
});

// 2.map() - forEach kabi ishlaydi lekin return ishlaydi yani map qilingan ma'lumotlarni bitta o'rgaruvchiga tenglab tashqarida ishlatishimiz mumkin
// Arraydagi har bir elementni 2 ga ko'paytirib ekranga chiqar forEach da

let arr9 = [5, 20, 67];
let newArr9 = arr9.map((num) => {
  return "Map", num * 2;
});
console.log(newArr8);
console.log(newArr9);

// 3.filter() - array qiymatlarini filterlab return orqali qaytarib beradi
// Arraydan faqat 10 dan katta sonlarni ajratib ol
let arr10 = [1, 23, 4, 6, 7, 88, 8, 3, 34, 345, 56, 4, 67, 5, 8, 79, 8];
let filteredArr10 = arr10.filter((number) => {
  return number > 10;
});

console.log("array", arr10);
console.log("filderedArray10", filteredArr10);

// 4.reduce() - array ichidagi qiymatlarni barchasini qo'shib beradi
// Array elementlari yig'indisini hisoblab bitta qiymat qaytar
let arr11 = [12, 12, 10];
let totalNum = arr11.reduce((acumlator, fuu) => {
  return acumlator + fuu;
}, 0);

console.log(totalNum);

