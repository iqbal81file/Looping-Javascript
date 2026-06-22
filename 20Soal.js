const prompt = require('prompt-sync')({sigint : true});
// // Nomor 1
// let teks=''
// for(let i = 0; i<5; i++){
//   teks += "cerdas "
// }
// console.log(teks)

//Nomor 2
// for (let i = 0; i < 5; i++) {
//   console.log( `cerdas`)
// }

// //Nomor 3
// let huruf = ["A", "B", "C", "D"];
// for (let i = 0; i < huruf.length; i++) {
//   console.log((huruf[i]) + ". Cerdas");
// }

// //Nomor 4
// let Huruf= 0;
// let angka = ""
// for (let i = 1; i <= 5; i++) {
//   Huruf += i;
//   angka += i + (i < 5 ? " " : "");
// }
// console.log(angka + "=" + Huruf);


// // Nomor 5
// let total=0
// let angka = ""
// for (let i = 1; i <= 5; i++) {
//   total += i;
//   angka += i + (i < 5 ? " + " : "");
// }
// console.log(angka + "=" + total);

// // Nomor 6
// let Angka= 0
// for (let i = 1; i <= 5; i++){
//   console.log(i);
//   Angka += i;
// }
// console.log("__ +")
// console.log(Angka)

// // Nomor 7
// let total = 0;
// let angka = ""
// for(let i = 1; i <= 5; i += 2) {
//   total += i;
//   angka += i + (i < 5 ? "+" : "")
// }
// console.log(angka + "=" + total)

// //Nomor 8
// let total = 0;
// let angka = ""
// for(let i = 2; i <= 10; i += 2) {
//   total += i;
//   angka += i + (i < 10 ? "+" : "")
// }
// console.log(angka + "=" + total)

// // Nomor 9
// let teks=''
// for(let i = 1; i<=5; i++){
//   for(let j = 1; j<=5; j++)
//   teks += j + " "
//   teks += '\n'
// }
// console.log(teks)

// console.log(teks)

// // Nomor 10
// let teks=''
// for(let i = 1; i<=5; i++){
//   for(let j = 1; j<=5; j++)
//   teks += 'a '
//   teks += '\n'
// }

// console.log(teks)

// // Nomor 11
// let teks=''
// for(let i = 1; i<=5; i++){
//   for(let j = 1; j<=i; j++)
//   teks +=  '* '
//   teks += '\n'
// }
// console.log(teks)

// // Nomor 12
// let teks=''
// for(let i = 5; i>=1; i--){
//   for(let j = 1; j<=i; j++)
//   teks +=  '* '
//   teks += '\n'
// }
// console.log(teks)

// // Nomor 13
// let teks=''
// for(let i = 1; i<=5; i++){
//   for(let j = 1; j<=i; j++)
//   teks +=  '* '
//   teks += '\n'
// }
// console.log(teks)

// let teks2=''
// for(let i = 4; i>=1; i--){
//   for(let j = 1; j<=i; j++)
//   teks2 +=  '* '
//   teks2 += '\n'
// }
// console.log(teks + teks2)

// // Nomor 14
// let teks1=''
// for(let i = 0; i<=4; i++){
//   for(let j = 1; j<=i; j++)
//   teks1 +=  '* '
//   teks1 += '\n'
// }

// let teks2=''
// for(let i = 0; i<=1; i++){
//   teks2 +=  '* '
// }

// let teks3=''
// for(let i = 5; i>=1; i--){
//   for(let j = 1; j<=i; j++)
//   teks3 +=  '* '
//   teks3 += '\n'
// }
// console.log( teks1 + teks2 + teks3)

// // Nomor 15
// let n = 5;

// for (let i = 1; i <= n; i++) {
//   let baris = "";

//   for (let j = 1; j <= n - i; j++) {
//     baris += " ";
//   }

//   for (let k = 1; k <= i; k++) {
//     baris += "* ";
//   }

//   console.log(baris);
// }

// // Nomor 16
// let bintang = '';
// for (let i = 1; i <= 5; i++) {
//   let baris = "";

//   for (let j = 1; j <= 5 - i; j++) {
//     baris += " ";
//   }

//   for (let k = 1; k <= i; k++) {
//     baris += "* ";
//   }

//   console.log(baris);
// }
// for (let i = 4; i >= 1; i--) {
//   let bintang = " ";

//   for (let j = 1; j <= 4 - i; j++) {
//      bintang += " ";
//   }

//   for (let k = 1; k <= i; k++) {
//     bintang += "* ";
//   }

//   console.log(bintang);
// }

// // Nomor 17
// let teks= ['a','b','c','d']
// for(let i = 0; i< teks.length; i++){
//   console.log(teks[i].repeat(5));
// }

// // Nomor 18
// let n = 5;
// for (let i = 1; i <= n; i++) {
//   console.log("1 x " + i + " = " + (1 * i) + 
//               "   2 x " + i + " = " + (2 * i));
// }

// // Nomor 19
// let data = [10,20,30];
// let total = 0;
// for(let i = 0; i < data.length; i ++) {
//   total += data[i];
// }
// let rata = total / data.length;
// console.log("Jumlah : ", total);
// console.log("Rata-rata : ", rata)

// // // Nomor 20
// let n = 8;
// for (let i = 1; i<= n; i++) {
//   let baris="";
//   for (let j = 1; j<= n; j++) {
//     baris += (i * j) + "\t"
//   }
//   console.log(baris)
// }

