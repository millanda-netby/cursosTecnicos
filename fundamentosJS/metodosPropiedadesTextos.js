// Metodos y propiedades de los textos
var texto = "Hola, soy Isaac Llanda";

// length , El numero de caracteres que tiene un texto
var cantidadCaracteres = texto.length;
console.log("Cantidad de caracteres: " + cantidadCaracteres);

// toUpperCase() , Convierte el texto a mayusculas
var textoMayusculas = texto.toUpperCase();
console.log("Texto en mayusculas: " + textoMayusculas);

// toLowerCase() , Convierte el texto a minusculas
var textoMinusculas = texto.toLowerCase();
console.log("Texto en minusculas: " + textoMinusculas);

// substring() , Extrae una parte del texto
var parteTexto = texto.substring(0, 5);
console.log("Parte del texto: " + parteTexto);

// replace() , Reemplaza un texto por otro
var textoReemplazado = texto.replace("Isaac", "Juan");
console.log("Texto reemplazado: " + textoReemplazado);

// indexOf() , Busca la posicion de un caracter o una cadena de caracteres
var posicion = texto.indexOf("Isaac");
console.log("Posicion de 'Isaac': " + posicion);

// lastIndexOf() , Busca la ultima posicion de un caracter o una cadena de caracteres
var ultimaPosicion = texto.lastIndexOf("a");
console.log("Ultima posicion de 'a': " + ultimaPosicion);

// split() , Separa un texto en un arreglo de subcadenas
var arregloTexto = texto.split(" ");
console.log("Arreglo de subcadenas: " + arregloTexto);