var parrafos = document.getElementsByClassName("texto");

for (var i = 0; i < parrafos.length; i++) {
    parrafos[i].addEventListener("click", function() {
        this.className = "texto fondo-rojo";
    });
}

var planta = {

    color: "verde",
    tamaño: "grande",
    informacion: function() {
        console.log("La planta es de color " + this.color + " y de tamaño " + this.tamaño);
    }
}