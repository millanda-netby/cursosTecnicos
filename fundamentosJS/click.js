var boton = document.getElementById("boton");

boton.addEventListener("click", function() {

    var nuevoParrafo = document.createElement("p");

    var nuevoTexto = document.createTextNode("¡Hola! Has hecho clic en el botón.");

    nuevoParrafo.appendChild(nuevoTexto);

    nuevoParrafo.className = "texto";

    var contenedor = document.getElementsByClassName("contenedor")[0];
    
    contenedor.appendChild(nuevoParrafo);
});