var numero = 1000;

// Math.random() genera un número aleatorio entre 0 (inclusive) y 1 (exclusivo)
var numeroAleatorio = Math.random() * numero; // Genera un número aleatorio entre 0 (inclusive) y n (exclusivo)
console.log(numeroAleatorio); // Muestra el número aleatorio generado en la consola


// Math.floor() redondea un número hacia abajo al entero más cercano
var numeroAleatorioEntre0y10 = Math.floor(Math.random() * numero); // Genera un número aleatorio entre 0 y n (inclusive) usando Math.floor para redondear hacia abajo
console.log(numeroAleatorioEntre0y10); // Muestra el número aleatorio generado en la consola

// Math.ceil() redondea un número hacia arriba al entero más cercano
var numeroAleatorioEntre0y10RedondeadoHaciaArriba = Math.ceil(Math.random() * numero); // Genera un número aleatorio entre 0 y n (inclusive) usando Math.ceil para redondear hacia arriba
console.log(numeroAleatorioEntre0y10RedondeadoHaciaArriba); // Muestra el número aleatorio generado en la consola

// Math.round() redondea un número al entero más cercano
var numeroAleatorioEntre0y10Redondeado = Math.round(Math.random() * numero); // Genera un número aleatorio entre 0 y n (inclusive) usando Math.round para redondear al entero más cercano
console.log(numeroAleatorioEntre0y10Redondeado); // Muestra el número aleatorio generado en la consola