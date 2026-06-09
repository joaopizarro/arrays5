let nomes = [];
let sexos = [];
let salarios = [];

let resultado = "";

for(let i = 0; i < 5; i++) {

    nomes[i] = prompt("Digite o nome:");

    sexos[i] = prompt("Digite o sexo (F ou M):");

    salarios[i] = Number(prompt("Digite o salário:"));

}

for(let i = 0; i < 5; i++) {

    if(sexos[i] == "F" && salarios[i] > 5000) {

        resultado = resultado +
        "Nome: " + nomes[i] +
        "\nSexo: " + sexos[i] +
        "\nSalário: R$ " + salarios[i] +
        "\n\n";

    }

}

alert("Funcionárias que ganham mais de R$ 5.000:\n\n" + resultado);