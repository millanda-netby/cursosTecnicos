// Continue - Permitir que un bucle continúe con la siguiente iteración, omitiendo el resto del código en la iteración actual.

var semana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

for (var i = 0; i < semana.length; i++) {
    if (semana[i] === "Miércoles") {
        continue; // Saltar la iteración actual y continuar con la siguiente
    }
    console.log(semana[i]);
    document.write(semana[i] + "<br>");
}