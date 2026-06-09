let nomes = [];
let alturas = [];

let i = 0;
let continuar = "S";

while(continuar == "S") {

    nomes[i] = prompt("Digite o nome:");

    alturas[i] = Number(prompt("Digite a altura:"));

    continuar = prompt("Deseja continuar? (S/N)");

    i++;

}
let maiorAltura = alturas[0];
let menorAltura = alturas[0];

let nomeMaior = nomes[0];
let nomeMenor = nomes[0];

for(let i = 0; i < alturas.length; i++) {
    if(alturas[i] > maiorAltura) {
        maiorAltura = alturas[i];
nomeMaior = nomes[i];
    }
    if(alturas[i] < menorAltura) {
        menorAltura = alturas[i];
nomeMenor = nomes[i];
    }
}

alert(
    "Maior altura: " + maiorAltura +
    "\nnome: " + nomeMaior +
    "\n\nMenor altura: " + menorAltura +
    "\nnome: " + nomeMenor
);