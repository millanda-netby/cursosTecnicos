/* // POO - Programación Orientada a Objetos
// La programación orientada a objetos (POO) es un paradigma de programación que se basa en el concepto de "objetos". Un objeto es una entidad que combina datos y comportamientos relacionados. En JavaScript, los objetos se pueden crear utilizando funciones constructoras o la sintaxis de clases.

// Es una serie de normas de realizar las cosas de una manera más organizada y estructurada, permitiendo crear programas más complejos y mantenibles.

// Clases: Las clases son plantillas para crear objetos. Definen las propiedades y métodos que los objetos creados a partir de la clase tendrán. En JavaScript, se pueden definir clases utilizando la palabra clave "class".
// Son funciones especiales que permiten crear objetos con propiedades y métodos predefinidos. Las clases pueden tener un constructor, que es un método especial que se ejecuta al crear una instancia de la clase, y otros métodos que definen el comportamiento de los objetos.

// Ejemplo de una clase en JavaScript
var texto = new String("Hola, soy Isaac Llanda");
console.log(texto); // Salida: Hola, soy Isaac Llanda

var numero = new Number(100);
console.log(numero); // Salida: 100

var booleano = new Boolean(true);
console.log(booleano); // Salida: true

var arreglo = new Array(1, 2, 3, 4, 5);
console.log(arreglo); // Salida: [1, 2, 3, 4, 5]

var objeto = new Object({altura: 1.75, peso: 70});
objeto.nombre = "Isaac Llanda";
objeto.edad = 24;
console.log(objeto); // Salida: { nombre: 'Isaac Llanda', edad: 24 }

// Clases personalizadas: En JavaScript, también se pueden crear clases personalizadas utilizando la sintaxis de clases. Esto permite definir nuestras propias propiedades y métodos para los objetos que creemos a partir de la clase.

// Ejemplo de una clase personalizada en JavaScript
function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
}

var persona1 = new Persona("Isaac Llanda", 24);
console.log(persona1);
var persona2 = new Persona("Maria Gonzalez");
persona2.edad = 28;
console.log(persona2);
var persona3 = new Persona();
persona3.nombre = "Juan Perez";
persona3.edad = 30;
console.log(persona3); */

function Planta(nombre, color, tipo, altura, peso) {
    this.nombre = nombre;
    this.color = color;
    this.tipo = tipo;
    this.altura = altura;
    this.peso = peso;
}

// Objetos

var planta = {
    nombre: "Cactus",
    color: "Verde",
    tipo: "Planta de interior",
    altura: 1.75,
    peso: 70,

    escribeInformacion: function(estado) {
        console.log("Nombre: " + this.nombre);
        console.log("Color: " + this.color);
        console.log("Tipo: " + this.tipo);
        console.log("Altura: " + this.altura);
        console.log("Peso: " + this.peso);
        console.log("Estado: " + estado);
    }
};

console.log(planta);
console.log(planta.nombre);
planta.escribeInformacion("Regada");