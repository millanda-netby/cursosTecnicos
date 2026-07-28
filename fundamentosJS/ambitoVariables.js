// SCOPE
// El scope es el alcance o visibilidad de las variables y funciones en diferentes partes del código. En JavaScript, existen dos tipos principales de scope: global y local.

// Scope global: Las variables y funciones declaradas en el scope global son accesibles desde cualquier parte del código, incluso dentro de funciones y bloques de código. Sin embargo, es importante tener cuidado al declarar variables en el scope global, ya que pueden ser sobrescritas accidentalmente por otras partes del código.

// Scope local: Las variables y funciones declaradas dentro de una función o bloque de código tienen un scope local, lo que significa que solo son accesibles dentro de esa función o bloque. Esto ayuda a evitar conflictos de nombres y a mantener el código más organizado.

var nombreGlobal = "Isaac Llanda"; // Variable global

function variableGlobal() {
    console.log("Nombre global: " + nombreGlobal);
}

variableGlobal();

function variableLocal() {
    var nombreLocal = "Maria Gonzalez";
    console.log("Nombre local: " + nombreLocal);
}   

variableLocal();

(function() {
    var nombreLocal = "Juan Perez"; // Variable local dentro de la función autoejecutable
    console.log("Nombre local dentro de la función autoejecutable: " + nombreLocal);
}()); // Función autoejecutable

