window.addEventListener("load", function() {
    function elegirColorFavorito() {
    
        var estadoActivador = document.getElementById("colorFavorito").checked;

        if (estadoActivador == true) {
            document.getElementById("rojo").disabled = false;
            document.getElementById("verde").disabled = false;
            document.getElementById("azul").disabled = false;
        } else {
            document.getElementById("rojo").disabled = true;
            document.getElementById("verde").disabled = true;
            document.getElementById("azul").disabled = true;
        }
    }

    // Evento Change

    var inputColorFavorito = document.getElementById("colorFavorito");

    inputColorFavorito.addEventListener("change", elegirColorFavorito);
});