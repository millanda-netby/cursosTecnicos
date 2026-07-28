// Funciones sin parametros

// Declaracion de la funcion
function saludar() {
    alert("Hola, soy Isaac Llanda");
}

// Ejecutar la funcion
//saludar(); 

// Funciones con parametros

function saludarConParametros(nombre, edad) {
    console.log("Hola, soy " + nombre + " y tengo " + edad + " años");
}

//saludarConParametros("Isaac Llanda", 24);
//saludarConParametros("Juan Perez", 30);
//saludarConParametros("Maria Gonzalez", 28);

// Funciones con retorno de valor

function sumar(a, b) {
    var resultado = a + b;
    return resultado;
}

