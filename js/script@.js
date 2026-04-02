let opcao = prompt("Escolha o exercício (1 a 6):");

switch (opcao) {
  case "1":
    // EXERCÍCIO 1 - EL CAJERO HAMBRIENTO
    let total = 0;

    while (total < 50) {
      let moeda = Number(prompt("Insira uma moeda:"));
      total += moeda;
      alert("Total atual: " + total);
    }

    alert("Total final: " + total);
    break;

  case "2":
    // EXERCÍCIO 2 - LA PUERTA DE SEGURIDAD
    let senha;

    do {
      senha = prompt("Insira a senha:");

      if (senha !== "1234") {
        alert("Senha incorreta");
      }
    } while (senha !== "1234");

    alert("Acesso permitido");
    break;

  case "3":
    // EXERCÍCIO 3 - EL CONTADOR DE DESPEGUE
    for (let i = 10; i >= 0; i -= 2) {
      console.log(i);
    }

    alert("Ver resultado no console");
    break;

  case "4":
    // EXERCÍCIO 4 - LA LISTA DE COMPRAS
    
    let produtos = ["batatas", "massa", "ovos", "leite", "arroz"];

    produtos.forEach((item, index) => {
      console.log("Producto " + (index + 1) + ": " + item);
    });

    alert("Ver resultado no console");
    break;

  case "5":
    // EXERCÍCIO 5 - MAP

    let precos = [20, 45, 100, 15];

    let novosPrecos = precos.map((preco) => {
      return (preco * 1.15).toFixed(2);
    });

    console.log("Preços originais:", precos);
    console.log("Preços com aumento:", novosPrecos);

    alert("Ver resultado no console");
    break;
}

     //EXERCICIO 6-TRINANGULO/QUADRADO

     function desenharFigura() {
  let tamanho = parseInt(prompt("Tamanho do lado:"));
  let tipo = prompt("Escreve: quadrado ou triangulo");

  if (tipo === "quadrado") {

    for (let i = 0; i < tamanho; i++) {
      let linha = "";

      for (let j = 0; j < tamanho; j++) {
        linha += "* ";
      }

      console.log(linha);
    }

  } else if (tipo === "triangulo") {

    for (let i = 1; i <= tamanho; i++) {
      let linha = "";

      for (let j = 0; j < i; j++) {
        linha += "* ";
      }

      console.log(linha);
    }

  } else {
    console.log("Tipo inválido");
  }
  }

