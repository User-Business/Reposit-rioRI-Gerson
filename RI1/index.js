const personagens = require("./personagens");

// Atributos numéricos que serão comparados
const atributos = ["forca", "velocidade", "resistencia"];
const nomesAtributos = {
    forca: "Força",
    velocidade: "Velocidade",
    resistencia: "Resistência"
};

// Placar geral: quantos atributos cada personagem venceu no total
const placar = {};
for (let i = 0; i < personagens.length; i++) {
    placar[personagens[i].codinome] = 0;
}

let numeroComparacao = 1;

// Percorre o Array comparando cada personagem com todos os outros
// (j começa em i + 1 para não comparar um personagem com ele mesmo
// nem repetir a mesma dupla)
for (let i = 0; i < personagens.length; i++) {
    for (let j = i + 1; j < personagens.length; j++) {
        const p1 = personagens[i];
        const p2 = personagens[j];

        console.log("==================================================");
        console.log("COMPARAÇÃO " + numeroComparacao + ": " + p1.codinome + " x " + p2.codinome);
        console.log("==================================================");

        // Imprime a descrição de cada personagem comparado
        console.log(p1.descricao());
        console.log("--------------------------------------------------");
        console.log(p2.descricao());
        console.log("--------------------------------------------------");

        let vitoriasP1 = 0;
        let vitoriasP2 = 0;

        // Compara atributo por atributo
        for (let k = 0; k < atributos.length; k++) {
            const atributo = atributos[k];
            const nomeAtributo = nomesAtributos[atributo];

            if (p1[atributo] > p2[atributo]) {
                console.log(nomeAtributo + ": " + p1.codinome + " VENCE ("
                    + p1[atributo] + " x " + p2[atributo] + ")");
                vitoriasP1++;
                placar[p1.codinome]++;
            } else if (p2[atributo] > p1[atributo]) {
                console.log(nomeAtributo + ": " + p2.codinome + " VENCE ("
                    + p2[atributo] + " x " + p1[atributo] + ")");
                vitoriasP2++;
                placar[p2.codinome]++;
            } else {
                console.log(nomeAtributo + ": EMPATE ("
                    + p1[atributo] + " x " + p2[atributo] + ")");
            }
        }

        // Resultado do confronto
        if (vitoriasP1 > vitoriasP2) {
            console.log(">> Vencedor do confronto: " + p1.codinome
                + " (" + vitoriasP1 + " x " + vitoriasP2 + ")");
        } else if (vitoriasP2 > vitoriasP1) {
            console.log(">> Vencedor do confronto: " + p2.codinome
                + " (" + vitoriasP2 + " x " + vitoriasP1 + ")");
        } else {
            console.log(">> Confronto EMPATADO (" + vitoriasP1 + " x " + vitoriasP2 + ")");
        }

        console.log("");
        numeroComparacao++;
    }
}

// Ranking final: ordena os personagens pelo número de atributos vencidos
const ranking = [];
for (let i = 0; i < personagens.length; i++) {
    ranking.push({
        codinome: personagens[i].codinome,
        vitorias: placar[personagens[i].codinome]
    });
}

// Ordenação simples (bubble sort) usando estruturas de repetição
for (let i = 0; i < ranking.length - 1; i++) {
    for (let j = 0; j < ranking.length - 1 - i; j++) {
        if (ranking[j].vitorias < ranking[j + 1].vitorias) {
            const temp = ranking[j];
            ranking[j] = ranking[j + 1];
            ranking[j + 1] = temp;
        }
    }
}

console.log("==================================================");
console.log("RANKING FINAL (atributos vencidos em todos os confrontos)");
console.log("==================================================");
for (let i = 0; i < ranking.length; i++) {
    console.log((i + 1) + "º - " + ranking[i].codinome + ": " + ranking[i].vitorias + " vitórias");
}
