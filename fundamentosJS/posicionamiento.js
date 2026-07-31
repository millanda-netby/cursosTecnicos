var contenedorParrafos = document.getElementsByClassName("flexbox")[0];
    izquierda = document.getElementById("izquierda");
    derecha = document.getElementById("derecha");
    centro = document.getElementById("centro");

izquierda.addEventListener("click", function() {
    contenedorParrafos.style.justifyContent = "flex-start";
});

centro.addEventListener("click", function() {
    contenedorParrafos.style.justifyContent = "center";
}); 

derecha.addEventListener("click", function() {
    contenedorParrafos.style.justifyContent = "flex-end";
});
