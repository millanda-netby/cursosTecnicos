var colorFavorito = prompt("¿Cuál es tu color favorito?");

switch (colorFavorito.toLowerCase()) {
    case "rojo":
        console.log("Tu color favorito es el rojo");
        break;
    case "azul":
        console.log("Tu color favorito es el azul");
        break;
    case "verde":
        console.log("Tu color favorito es el verde");
        break;
    case "amarillo":
        console.log("Tu color favorito es el amarillo");
        break;
    default:
        console.log("No se reconoce tu color favorito");
        break;
}