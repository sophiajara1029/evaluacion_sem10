// Ejercicio 1
// let num01 = parseInt(prompt("Ingrese el primer número (entre 1 y 50): "));
// let num02 = parseInt(prompt("Ingrese el segundo número (entre 1 y 50): "));

// if ((num01 < 1 || num01 > 50) || (num02 < 1 || num02 > 50)){
//   console.log("Número inválido. Ambos números deben estar entre 1 y 50.");
// } 
// else{
//   for (let i = 1; i <= 50; i++){
//     if (i === num01 || i === num02){
//       console.log("¡Lotería!");
//     } else{
//       console.log(i);
//     }
//   }
// }

// //Ejercicio 2
// for (let i = 1; i <= 100; i++){
//   if (i % 3 === 0 && i % 5 === 0){
//     console.log("FizzBuzz");
//   } 
//   else if (i % 3 === 0){
//     console.log("Fizz");
//   } 
//   else if (i % 5 === 0){
//     console.log("Buzz");
//   } 
//   else {
//     console.log(i);
//   }
// }

// // Ejercicio 3
// let arreglo = [5, 1, 8, 6, 3];
// let arregloNuevo = [];
// for (let i = arreglo.length - 1; i >= 0; i--){
//   arregloNuevo.push(arreglo[i]);
// }
// console.log("Arreglo original:", arreglo);
// console.log("Arreglo invertido:", arregloNuevo);

// // Ejercicio 4
// let arreglo = [4, 5, 1, 8, 3];
// let mayor = arreglo[0];
// for (let i = 1; i < arreglo.length; i++) {
//   if (arreglo[i] > mayor) {
//     mayor = arreglo[i];
//   }
// }
// console.log("El número mayor es:", mayor);

// // Ejercicio 5
// let arreglo = [3, 4, 5, 12, 6, 1, 13];
// let arregloPar = [];
// for (let i = 0; i < arreglo.length; i++) {
//   if (arreglo[i] % 2 === 0) {
//     arregloPar.push(arreglo[i]);
//   }
// }
// console.log("Arreglo original:", arreglo);
// console.log("Arreglo de números pares:", arregloPar);

// // Ejercicio 6
// const library = [
//   {
//     author: 'Bill Gates',
//     title: 'The Road Ahead',
//     readingStatus: true,
//   },
//   {
//     author: 'Steve Jobs',
//     title: 'Walter Isaacson',
//     readingStatus: true,
//   },
//   {
//     author: 'Suzanne Collins',
//     title: 'Mockingjay: The Final Book of The Hunger Games',
//     readingStatus: false,
//   }
// ];

// for (let i = 0; i < library.length; i++){
//   if (library[i].readingStatus === true){
//     console.log("Título:", library[i].title);
//     console.log("Autor:", library[i].author);
//   }
// }

// // Ejercicio 7
// let diametro = parseFloat(prompt("Ingrese el diámetro de la rueda (en metros): "));
// let grosor = parseFloat(prompt("Ingrese el grosor de la rueda (en metros): "));
// if (diametro > 1.4) {
//   console.log("La rueda es para un vehículo grande.");
// } else if (diametro > 0.8){
//   console.log("La rueda es para un vehículo mediano.");
// } else{
//   console.log("La rueda es para un vehículo pequeño.");
// }
// if ((diametro > 1.4 && grosor < 0.4) || (diametro <= 1.4 && diametro > 0.8 && grosor < 0.25)){
//   console.log("El grosor para esta rueda es inferior al recomendado.");
// }

// // Ejercicio 8
// const precioBase = 50;
// let topping = prompt("Elija un topping (oreo, kitkat, brownie o ninguno): ").toLowerCase();
// let precioFinal = precioBase;
// if (topping === "oreo") {
//   precioFinal += 10;
//   console.log("Ha elegido topping de Oreo.");
// } else if (topping === "kitkat") {
//   precioFinal += 15;
//   console.log("Ha elegido topping de KitKat.");
// } else if (topping === "brownie") {
//   precioFinal += 20;
//   console.log("Ha elegido topping de Brownie.");
// } else if (topping === "ninguno") {
//   console.log("Ha elegido un helado sin topping.");
// } else {
//   console.log("No tenemos este topping, lo sentimos.");
//   console.log("Le costará el helado sin topping.");
// }
// console.log("El precio total es:", precioFinal, "MXN.");

// //Ejercicio 9
// let programa = prompt("Elija un programa educativo (course, carrera o master): ").toLowerCase();
// let beca = prompt("¿Cuenta con alguna beca? (facebook, google, jesua o ninguna): ").toLowerCase();
// let precioMensual;
// let duracion;

// if (programa === "course"){
//   precioMensual = 4999;
//   duracion = 2;
// } else if (programa === "carrera"){
//   precioMensual = 3999;
//   duracion = 6;
// } else if (programa === "master"){
//   precioMensual = 2999;
//   duracion = 12;
// } else {
//   console.log("Programa no válido. Debe elegir entre: course, carrera o master.");
//   process.exit();
// }
// let descuento = 0;
// if (beca === "facebook"){
//   descuento = 0.20;
// } else if (beca === "google"){
//   descuento = 0.15;
// } else if (beca === "jesua"){
//   descuento = 0.50;
// } else if (beca !== "ninguna"){
//   console.log("Beca no reconocida. No se aplicará descuento.");
// }
// let precioConDescuento = precioMensual - (precioMensual * descuento);
// let totalPagar = precioConDescuento * duracion;
// console.log("Programa elegido:", programa);
// console.log("Duración:", duracion, "meses");
// console.log("Precio mensual con descuento:", precioConDescuento.toFixed(2), "MXN");
// console.log("Total a pagar por todo el curso:", totalPagar.toFixed(2), "MXN");

//Ejercicio 10
let tipoVehiculo = prompt("Ingrese el tipo de vehículo (coche, moto o autobús): ").toLowerCase();
let kms = parseFloat(prompt("Ingrese la distancia recorrida en kilómetros: "));
let litros = parseFloat(prompt("Ingrese los litros consumidos: "));
let precioKm;
if (tipoVehiculo === "coche"){
  precioKm = 0.20;
} else if (tipoVehiculo === "moto"){
  precioKm = 0.10;
} else if (tipoVehiculo === "autobús" || tipoVehiculo === "autobus"){
  precioKm = 0.50;
} else {
  console.log("Tipo de vehículo no válido. Debe ser coche, moto o autobús.");
  process.exit();
}
let extra;
if (litros > 0 && litros <= 100){
  extra = 5;
} else if (litros > 100){
  extra = 10;
} else {
  console.log("Cantidad de litros no válida.");
  process.exit();
}
let totalPagar = (precioKm * kms) + extra;
console.log("Tipo de vehículo:", tipoVehiculo);
console.log("Distancia recorrida:", kms, "km");
console.log("Litros consumidos:", litros);
console.log("Precio por kilómetro:", precioKm, "MXN");
console.log("Cargo extra:", extra, "MXN");
console.log("TOTAL A PAGAR:", totalPagar.toFixed(2), "MXN");