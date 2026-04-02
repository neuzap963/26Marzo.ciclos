let numeros = [3, 6, 9, 12, 15, 18, 21, 24, 27];

function ordenarArray(lista, ordem) {
    let resultado = [...lista];

    console.log("Array original:", resultado);
    console.log("Ordem escolhida:", ordem);

    for (let eu = 0; eu < resultado.length; eu++) {
        for (let tu = 0; tu < resultado.length - 1; tu++) {

            if (ordem === "Asc") {
                if (resultado[tu] > resultado[tu + 1]) {
                    console.log(`Troca: ${resultado[tu]} > ${resultado[tu + 1]}`);

                    let temp = resultado[tu];
                    resultado[tu] = resultado[tu + 1];
                    resultado[tu + 1] = temp;

                    console.log("Estado atual:", resultado);
                }
            } else if (ordem === "Desc") {
                if (resultado[tu] < resultado[tu + 1]) {
                    console.log(`Troca: ${resultado[tu]} < ${resultado[tu + 1]}`);

                    let temp = resultado[tu];
                    resultado[tu] = resultado[tu + 1];
                    resultado[tu + 1] = temp;

                    console.log("Estado atual:", resultado);
                }
            }

        }
    }

    console.log("Array final ordenado:", resultado);
    return resultado;
}

function mostrarNumerosUnoAUno(lista) {
    let contenedor = document.getElementById("resultado");
    contenedor.innerHTML = "";

    console.log("A mostrar números no ecrã...");

    for (let eu = 0; eu < lista.length; eu++) {
        setTimeout(() => {
            console.log(`Mostrar número: ${lista[eu]}`);

            let span = document.createElement("span");
            span.textContent = lista[eu];
            span.classList.add("numero");
            contenedor.appendChild(span);
        }, eu * 500);
    }
}

function ordenarAsc() {
    console.log("=== ORDEM ASCENDENTE ===");

    let ordenado = ordenarArray(numeros, "Asc");
    mostrarNumerosUnoAUno(ordenado);
}

function ordenarDesc() {
    console.log("=== ORDEM DESCENDENTE ===");

    let ordenado = ordenarArray(numeros, "Desc");
    mostrarNumerosUnoAUno(ordenado);
}