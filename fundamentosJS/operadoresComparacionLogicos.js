// Operadores de Comparación

var numero1 = 10;
var numero2 = 20;
var numero3 = 10;
var texto1 = "Hola";
var texto2 = "Hola";

// == Igual a

var resultado = numero1 == numero2;
console.log("El resultado de la comparación es: " + resultado);

var resultado2 = numero1 == numero3;
console.log("El resultado de la comparación es: " + resultado2);

// === Estrictamente igual a

var resultado3 = numero1 === numero2;
console.log("El resultado de la comparación es: " + resultado3);

var resultado4 = numero1 === texto1;
console.log("El resultado de la comparación es: " + resultado4);

// != Diferente a

var resultado5 = numero1 != numero2;
console.log("El resultado de la comparación es: " + resultado5);

var resultado6 = numero1 != numero3;
console.log("El resultado de la comparación es: " + resultado6);

// !== Estrictamente diferente a

var resultado7 = numero1 !== numero3;
console.log("El resultado de la comparación es: " + resultado7);

var resultado8 = numero1 !== texto1;
console.log("El resultado de la comparación es: " + resultado8);

// > Mayor que

var resultado9 = numero1 > numero2;
console.log("El resultado de la comparación es: " + resultado9);

// < Menor que

var resultado10 = numero1 < numero2;
console.log("El resultado de la comparación es: " + resultado10);

// >= Mayor o igual que

var resultado11 = numero1 >= numero3;
console.log("El resultado de la comparación es: " + resultado11);

// <= Menor o igual que

var resultado12 = numero1 <= numero3;
console.log("El resultado de la comparación es: " + resultado12);

// Operadores Lógicos

var edad = 18;
var tieneLicencia = true;

// && AND
var resultado13 = edad >= 18 && tieneLicencia === true;
console.log("El resultado de la comparación es: " + resultado13);

// || OR
var resultado14 = edad >= 18 || tieneLicencia === true;
console.log("El resultado de la comparación es: " + resultado14);

// ! NOT
var resultado15 = !tieneLicencia;
console.log("El resultado de la comparación es: " + resultado15);
