//CAIXA DE TEXTO 

function MAKEITFUN(texto) {
    let palabras = texto.split(" ");
    let palabraMasLarga = 0;
    let lineaSuperior = "";

    for (let EU = 0; EU < palabras.length; EU++) {
        if (palabras[EU].length > palabraMasLarga) {
            palabraMasLarga = palabras[EU].length;
        }
    }

    for (let EU = 0; EU < palabraMasLarga + 4; EU++) {
        lineaSuperior += "*";
    }

    console.log(lineaSuperior);

    for (let EU = 0; EU < palabras.length; EU++) {
        let linea = "* " + palabras[EU];
        let espacios = palabraMasLarga - palabras[EU].length;

        for (let TU = 0; TU < espacios; TU++) {
            linea += " ";
        }

        linea += " *";
        console.log(linea);
    }

    console.log(lineaSuperior);
}

MAKEITFUN("!TU ERES UNA PERSONA PRECIOSA¡");



//POKÈMON 

// ARRAY de pokémons
let pokemons = [
    { nome: "Charmander", tipo: "Fuego", ataque: 80, defensa: 40 },
    { nome: "Squirtle", tipo: "Agua", ataque: 70, defensa: 60 },
    { nome: "Bulbasaur", tipo: "Planta", ataque: 75, defensa: 50 },
    { nome: "Pikachu", tipo: "Electrico", ataque: 90, defensa: 35 }
];


// FUNCTION para calcular a efetividade com SWITCH
function calcularEfetividade(tipoAtacante, tipoDefensor) {
    let efetividade = 1;

    switch (tipoAtacante) {
        case "Fuego":
            if (tipoDefensor === "Planta") {
                efetividade = 2;
            } else if (tipoDefensor === "Agua") {
                efetividade = 0.5;
            }
            break;

        case "Agua":
            if (tipoDefensor === "Fuego") {
                efetividade = 2;
            } else if (tipoDefensor === "Planta") {
                efetividade = 0.5;
            }
            break;

        case "Planta":
            if (tipoDefensor === "Agua") {
                efetividade = 2;
            } else if (tipoDefensor === "Fuego") {
                efetividade = 0.5;
            }
            break;

        case "Electrico":
            if (tipoDefensor === "Agua") {
                efetividade = 2;
            } else if (tipoDefensor === "Planta") {
                efetividade = 0.5;
            }
            break;

        default:
            efetividade = 1;
    }

    return efetividade;
}


function calcularDano(atacante, defensor) {
    let efetividade = calcularEfetividade(atacante.tipo, defensor.tipo);
    let dano = 50 * (atacante.ataque / defensor.defensa) * efetividade;

    console.log("=== ATAQUE ===");

    console.log(
        atacante.nome + " → " + defensor.nome
    );

    console.log(
        "Fórmula: 50 * (" +
        atacante.ataque + " / " +
        defensor.defensa + ") * " +
        efetividade
    );

    console.log(
        "Cálculo: 50 * " +
        (atacante.ataque / defensor.defensa).toFixed(2) +
        " * " + efetividade
    );

    console.log(
        "Resultado final: " + dano.toFixed(2)
    );

    console.log("-------------------------");

    return dano;
}


// FUNCTION para escolher 2 pokémons diferentes com DO...WHILE
function escolherPokemons() {
    let indice1;
    let indice2;

    do {
        indice1 = Math.floor(Math.random() * pokemons.length);
        indice2 = Math.floor(Math.random() * pokemons.length);
    } while (indice1 === indice2);

    return [pokemons[indice1], pokemons[indice2]];
}


// FUNCTION principal
function iniciarBatalha() {
    let escolhidos = escolherPokemons();

    let pokemon1 = escolhidos[0];
    let pokemon2 = escolhidos[1];

    // ataque do pokemon1 ao pokemon2
    let dano1 = calcularDano(pokemon1, pokemon2);

    // ataque do pokemon2 ao pokemon1
    let dano2 = calcularDano(pokemon2, pokemon1);

    let vencedor = "";

    // IF / ELSE para decidir o vencedor
    if (dano1 > dano2) {
        vencedor = pokemon1.nome;
    } else if (dano2 > dano1) {
        vencedor = pokemon2.nome;
    } else {
        vencedor = "Empate";
    }

    document.getElementById("resultado").innerHTML =
        "Pokémon 1: " + pokemon1.nome + " (" + pokemon1.tipo + ")" + "<br>" +
        "Pokémon 2: " + pokemon2.nome + " (" + pokemon2.tipo + ")" + "<br>" +
        "Dano de " + pokemon1.nome + ": " + dano1.toFixed(2) + "<br>" +
        "Dano de " + pokemon2.nome + ": " + dano2.toFixed(2) + "<br><br>" +
        "Vencedor: " + vencedor;
}