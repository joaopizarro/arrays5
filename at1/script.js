let idades = [];

let maiorIdade;

let posicaoMaior;

for(let i = 0; i < 4; i++) {

    idades[i] = Number(prompt("Digite a idade:"));

}

maiorIdade = idades[0];
posicaoMaior = 0;

for(let i = 0; i < 4; i++) {
    if(idades[i] > maiorIdade) {
        maiorIdade = idades[i];
        posicaoMaior = i;
}
}

alert("Maior idade: " + maiorIdade +
      "\nPosição da maior idade: " + posicaoMaior);