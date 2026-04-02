// FIZZBUZZ (console)

function fizzBuzz() {
  for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
      console.log("fizzbuzz");
    } else if (i % 3 === 0) {
      console.log("fizz");
    } else if (i % 5 === 0) {
      console.log("buzz");
    } else {
      console.log(i);
    }

  }
}

// FIBONACCI (console)

function fibonacci() {
  let a = 0;
  let b = 1;

  for (let i = 0; i < 50; i++) {
    console.log(a);

    let temp = a + b;
    a = b;
    b = temp;
  }
}

// INVERSIÓN DE CADENAS (prompt + alert)

function inverter() {
  let frase = prompt("Escreve uma frase:");

  if (frase === null || frase === "") {
    alert("Não escreveste nada");
    return;
  }

  let invertida = "";

  for (let i = frase.length - 1; i >= 0; i--) {
    invertida += frase[i];
  }

  alert("Resultado: " + invertida);
  
}



