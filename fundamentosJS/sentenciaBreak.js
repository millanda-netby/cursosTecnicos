// BREAK - Permite salir de un bucle o switch antes de que termine su ejecución.

var semana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

for (var i = 0; i < semana.length; i++) {
    if (semana[i] === "Viernes") {
        break;
    }
    console.log(semana[i]);
    document.write(semana[i] + "<br>");
}

