var parrafo = document.getElementsByClassName("texto")[0];

// Evento mouseover
parrafo.addEventListener("mouseover", function() {

    console.log("¡Hola! Has pasado el mouse sobre el párrafo.");
    
    var nuevoParrafo = document.createElement("p");

    var nuevoTexto = document.createTextNode("¡Hola! Has pasado el mouse sobre el párrafo.");

    nuevoParrafo.appendChild(nuevoTexto);

    nuevoParrafo.setAttribute("class", "texto");

    nuevoParrafo.id = "nuevoParrafo";
    
    var contenedor = document.getElementsByClassName("contenedor")[0];

    contenedor.appendChild(nuevoParrafo);
});

// Evento mouseout

parrafo.addEventListener("mouseout", function() {

    console.log("¡Adiós! Has salido del párrafo.");

    var parrafoExistente = document.getElementById("nuevoParrafo");

    var contenedor = document.getElementsByClassName("contenedor")[0];

    contenedor.removeChild(parrafoExistente);
});