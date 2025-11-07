//65
let js = "JavaScript String Metodlari";
let res = "";
for (let i = 0; i < js.length; i++) {
  const b = js[i];
  if (b.toUpperCase() == b && b.toLowerCase !== b) {
    res += b;
  }
}
console.log(res);

//66
function search(matn) {
  return matn.indexOf("s");
}

console.log(search("javascript string metodlari"));

//67
function have(text, letter) {
  return text.includes(letter);
}
console.log(have("javascript string metodlari", "string"));

//68
let sbstring = "java script metodlari";

let result = sbstring.substring(12);
console.log(result);

//69
let again = "javascript";
let agr = "";
for (let i = 0; i < again.length; i++) {
  const b = again[i];
  agr += b.repeat(2);
}

console.log(agr);

//70
let rplc = "javascript string metodlari";
function replace(text, i, i2) {
  return text.replaceAll(i, i2);
}

console.log(replace(rplc, "i", "1"));

//71
let index = "";
for (let i = 0; i < js; i++) {
  a = js[i] + js.indexOf(js[i]);
  index += a;
}
console.log(index);

//73
let fti = js.slice(0, 15) + "...";
console.log(fti);

//74
let findstr = js.search("Java");
console.log(findstr);

//75
let trm = " javascript string metodlari ";
console.log(trm.trim());

//78
rplc = "Hello world";
console.log(rplc.replace(" ", "_"));

//79
let teskari = "JavaScript";
let tesresult = "";
for (let i = teskari.length; i < 0; i--) {
  a = teskari[i];
  tesresult += a;
}

console.log(tesresult);
