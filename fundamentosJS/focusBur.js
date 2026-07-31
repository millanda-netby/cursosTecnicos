var campoNombre = document.getElementById("nombre");

// Evento focus
campoNombre.addEventListener("focus", function() {
    console.log("El campo de nombre ha recibido el foco.");

    campoNombre.setAttribute("value", "Tengo el foco");
});

// Evento blur
campoNombre.addEventListener("blur", function() {
    console.log("El campo de nombre ha perdido el foco.");

    campoNombre.setAttribute("value", "He perdido el foco");
});