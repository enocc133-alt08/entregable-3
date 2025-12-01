function calcularOperacion(valorA, valorB, tipoOperacion) {
    if (tipoOperacion === "sumar") {
        return valorA + valorB;

    } else if (tipoOperacion === "restar") {
        return valorA - valorB;

    } else if (tipoOperacion === "multiplicar") {
        return valorA * valorB;

    } else if (tipoOperacion === "dividir") {
        if (valorB === 0) {
            return "Error: División entre cero no permitida";
        }
        return valorA / valorB;

    } else {
        return "Operación ingresada no es válida";
    }
}

let seguir = true;

while (seguir) {

    let valorA = Number(prompt("Escriba el primer valor:"));
    let valorB = Number(prompt("Escriba el segundo valor:"));
    let tipoOperacion = prompt("Indique la operación (sumar, restar, multiplicar, dividir) o escriba 'salir' para salir:");

    if (tipoOperacion === "salir") {
        alert("fin del proceso");
        break;
    }

    let respuesta = calcularOperacion(valorA, valorB, tipoOperacion);

    alert("El resultado es: " + respuesta);
}



