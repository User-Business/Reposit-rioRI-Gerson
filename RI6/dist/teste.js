"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Testes automáticos das classes de operação (rodar com: npm test)
const bhaskara_1 = __importDefault(require("./bhaskara"));
const divisao_1 = __importDefault(require("./divisao"));
const multiplicacao_1 = __importDefault(require("./multiplicacao"));
const potenciacao_1 = __importDefault(require("./potenciacao"));
const radiciacao_1 = __importDefault(require("./radiciacao"));
const soma_1 = __importDefault(require("./soma"));
const subtracao_1 = __importDefault(require("./subtracao"));
let aprovados = 0;
let reprovados = 0;
let verificar = (descricao, obtido, esperado) => {
    if (JSON.stringify(obtido) === JSON.stringify(esperado)) {
        aprovados++;
        console.log(`  OK    ${descricao}`);
    }
    else {
        reprovados++;
        console.log(`  FALHA ${descricao} -> esperado ${JSON.stringify(esperado)}, obtido ${JSON.stringify(obtido)}`);
    }
};
let verificarErro = (descricao, funcao) => {
    try {
        funcao();
        reprovados++;
        console.log(`  FALHA ${descricao} -> deveria gerar erro`);
    }
    catch (e) {
        aprovados++;
        console.log(`  OK    ${descricao} -> "${e.message}"`);
    }
};
console.log("Polimorfismo: todas as operações tratadas como Calculo");
let operacoes = [
    ["Soma 8 e 2", new soma_1.default(), 10],
    ["Subtracao 8 e 2", new subtracao_1.default(), 6],
    ["Multiplicacao 8 e 2", new multiplicacao_1.default(), 16],
    ["Divisao 8 e 2", new divisao_1.default(), 4],
    ["Potenciacao 8 e 2", new potenciacao_1.default(), 64],
    ["Radiciacao 8 e 2", new radiciacao_1.default(), Math.sqrt(8)],
];
for (let [descricao, calculo, esperado] of operacoes) {
    verificar(descricao, calculo.calcular(8, 2), esperado);
}
console.log("\nCasos especiais");
verificar("Radiciacao 27 e 3 (raiz cúbica)", new radiciacao_1.default().calcular(27, 3), 3);
verificar("Radiciacao -8 e 3 (raiz cúbica de negativo)", new radiciacao_1.default().calcular(-8, 3), -2);
verificar("Potenciacao 2 e -1", new potenciacao_1.default().calcular(2, -1), 0.5);
verificarErro("Divisao por zero", () => new divisao_1.default().calcular(5, 0));
verificarErro("Radiciacao com índice zero", () => new radiciacao_1.default().calcular(9, 0));
verificarErro("Raiz quadrada de negativo", () => new radiciacao_1.default().calcular(-9, 2));
verificarErro("Zero elevado a expoente negativo", () => new potenciacao_1.default().calcular(0, -2));
console.log("\nBhaskara");
let bhaskara = new bhaskara_1.default();
verificar("x² - 3x + 2 = 0 -> raízes 2 e 1", bhaskara.calcular(1, -3, 2), [2, 1]);
verificar("  delta = 1", bhaskara.delta, 1);
verificar("x² - 4x + 4 = 0 -> raiz única 2", bhaskara.calcular(1, -4, 4), [2]);
verificar("  delta = 0", bhaskara.delta, 0);
verificar("x² + x + 1 = 0 -> sem raízes reais", bhaskara.calcular(1, 1, 1), []);
verificar("  delta = -3", bhaskara.delta, -3);
verificar("2x² - 8 = 0 -> raízes 2 e -2", bhaskara.calcular(2, 0, -8), [2, -2]);
verificarErro("a = 0 (não é segundo grau)", () => bhaskara.calcular(0, 2, 1));
console.log(`\nResultado: ${aprovados} aprovados, ${reprovados} reprovados`);
if (reprovados > 0) {
    process.exit(1);
}
