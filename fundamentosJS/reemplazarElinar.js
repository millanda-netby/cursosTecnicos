var nuevoParrafo = document.createElement("p");

var nuevoTexto = document.createTextNode("Este es un nuevo párrafo creado con JavaScript.");

nuevoParrafo.appendChild(nuevoTexto);

nuevoParrafo.setAttribute("class", "texto");

// ------------------------------------------------------------------------------------------

var parrafos = document.getElementsByClassName("texto");

var padreParrafos = parrafos[0].parentNode;

// Reemplazar el primer párrafo con el nuevo párrafo

padreParrafos.replaceChild(nuevoParrafo, parrafos[0]);

// Eliminar el segundo párrafo

padreParrafos.removeChild(parrafos[1]);