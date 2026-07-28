/* 

if (condition) {
  // code to be executed if condition is true
} else if (anotherCondition) {
    // code to be executed if anotherCondition is true
} else {
    // code to be executed if both conditions are false
}

*/

/* var edad = -45;

if (edad >= 18) {
    console.log("Eres mayor de edad");
} else if (edad < 18 && edad >= 0) {
    console.log("No eres mayor de edad");
}  else {
    console.log("No se puede determinar tu edad");
} */

/* var numero = 10;

if (numero > 2 || numero < 20 ) {
    console.log("El numero es mayor a 2 o menor a 20");
} else {
    console.log("El numero no es mayor a 2 ni menor a 20");
} */

var edad = 25;

if (!(edad >= 18 && edad <= 30)) {
    console.log("Eres un joven adulto");
} else {
    console.log("No eres un joven adulto");
}