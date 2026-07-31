var parrafos = document.getElementsByClassName("texto");

parrafos[0].style.width = "80%";
parrafos[0].style.height = "300px";
parrafos[0].style.border = "1px solid black";
parrafos[0].style.padding = "10px";
parrafos[0].style.margin = "10px";

var boton = document.getElementById("boton");

boton.addEventListener("click", function() {

    parrafos[0].style.width = "100%";

});