// Ciclo For - Un ciclo for es una estructura de control que permite repetir un bloque de código un número determinado de veces. La sintaxis básica de un ciclo for en JavaScript es la siguiente:
// for (inicialización; condición; incremento) {
//     // Bloque de código a ejecutar en cada iteración
// }

// Ejemplo de un ciclo for que imprime los números del 1 al 10 en la consola
for (var i = 1; i <= 10; i++) {
    console.log(i);
}

// Ejemplo de un ciclo for que recorre un arreglo y muestra sus elementos en la consola
var frutas = ["Manzana", "Banana", "Cereza", "Durazno", "Uva"];
for (var j = 0; j < frutas.length; j++) {
    console.log(frutas[j]);
}

// For in - Un ciclo for in es una estructura de control que permite recorrer las propiedades enumerables de un objeto. La sintaxis básica de un ciclo for in en JavaScript es la siguiente:
// for (variable in objeto) {
//     // Bloque de código a ejecutar en cada iteración
// }
var semana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
for (dia in semana) {
    console.log(semana[dia]);
}

// Ejemplo de un ciclo for que calcula la suma de los números del 1 al 100
var suma = 0;
for (var k = 1; k <= 100; k++) { // Inicializamos la variable suma en 0 y la incrementamos en cada iteración del ciclo donde k representa el número actual en la iteración, el cual va desde 1 hasta 100. En cada iteración, se suma el valor de k a la variable suma, acumulando así la suma total de los números del 1 al 100.
    suma += k; // suma = suma + k
    console.log("Iteración " + k + ": suma = " + suma); // Imprimimos en la consola el valor de la suma en cada iteración para ver cómo va cambiando.
}
console.log(suma);

// Ejemplo de un ciclo for decremento que imprime los números pares del 2 al 20 en la consola
for (var m = 20; m >= 0; m--) { // Inicializamos la variable m en 20 y la decrementamos en cada iteración del ciclo. La condición del ciclo es que m sea mayor o igual a 0, lo que significa que el ciclo continuará ejecutándose mientras m sea mayor o igual a 0. En cada iteración, se imprime el valor de m en la consola.
    console.log(m); // Imprimimos en la consola el valor de m en cada iteración.
}

