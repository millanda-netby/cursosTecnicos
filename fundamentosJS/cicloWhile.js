// Ciclo While - Un ciclo while es una estructura de control que permite repetir un bloque de código mientras se cumpla una condición determinada. La sintaxis básica de un ciclo while en JavaScript es la siguiente:
// while (condición) {
//     // Bloque de código a ejecutar mientras la condición sea verdadera
// }

// Ejemplo de un ciclo while que imprime los números del 1 al 10 en la consola
var i = 1;
while (i <= 10) {
    console.log(i);
    document.write(i + "<br>");
    i++;
}

var frutas = ["Manzana", "Banana", "Cereza", "Durazno", "Uva"];
var j = 0;
while (j < frutas.length) {
    console.log(frutas[j]);
    document.write(frutas[j] + "<br>");
    j++;
}

// Ciclo do while - Un ciclo do while es similar al ciclo while, pero la diferencia principal es que el bloque de código se ejecuta al menos una vez, incluso si la condición es falsa. La sintaxis básica de un ciclo do while en JavaScript es la siguiente:
// do {
//     // Bloque de código a ejecutar al menos una vez
// } while (condición);

// Ejemplo de un ciclo do while que imprime los números del 1 al 10 en la consola
var k = 1;
do {
    console.log(k);
    document.write(k + "<br>");
    k++;
} while (k <= 10);
