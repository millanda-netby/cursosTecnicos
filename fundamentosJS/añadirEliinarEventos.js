var boton = document.getElementById("boton");
var boton2 = document.getElementById("boton2");

function alerta() {
    alert("¡Hola! Has hecho clic en el botón.");
}

boton.addEventListener("click", alerta);

function eliminarEvento() {
    boton.removeEventListener("click", alerta);
    alert("El evento de clic ha sido eliminado del botón.");
}

boton2.addEventListener("click", eliminarEvento);
