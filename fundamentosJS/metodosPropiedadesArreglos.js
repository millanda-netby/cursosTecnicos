// Metodos y propiedades de los arreglos

var familia = ["Isaac", "Llanda", "Gonzalez", "Juan", "Maria"];

var familia2 = ["Pedro", "Ana", "Luis", "Sofia"];

// length , El numero de elementos que tiene un arreglo
var cantidadElementos = familia.length;
console.log("Cantidad de elementos: " + cantidadElementos);

// concat() , Combina dos o mas arreglos
var familiaCompleta = familia.concat(familia2);
console.log("Familia completa: " + familiaCompleta);

// join , Convierte un arreglo en un texto
var familiaTexto = familia.join(", ");
console.log("Familia en texto: " + familiaTexto);

// pop() , Elimina el ultimo elemento de un arreglo
var ultimoElemento = familia.pop();
console.log("Ultimo elemento eliminado: " + ultimoElemento);
console.log("Familia despues de pop: " + familia);

// push() , Agrega uno o mas elementos al final de un arreglo
familia.push("Carlos", "Luisa");
console.log("Familia despues de push: " + familia);

// shift() , Elimina el primer elemento de un arreglo
var primerElemento = familia.shift();
console.log("Primer elemento eliminado: " + primerElemento);
console.log("Familia despues de shift: " + familia);

// unshift() , Agrega uno o mas elementos al inicio de un arreglo
familia.unshift("Miguel", "Sofia");
console.log("Familia despues de unshift: " + familia);

// reverse() , Invierte el orden de los elementos de un arreglo
familia.reverse();
console.log("Familia despues de reverse: " + familia);
