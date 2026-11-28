"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const verificadores_1 = require("./interfaces/verificadores");
const bhaskara_1 = __importDefault(require("./operacoes/bhaskara"));
const divisao_1 = __importDefault(require("./operacoes/divisao"));
const multiplicacao_1 = __importDefault(require("./operacoes/multiplicacao"));
const potenciacao_1 = __importDefault(require("./operacoes/potenciacao"));
const radiciacao_1 = __importDefault(require("./operacoes/radiciacao"));
const soma_1 = __importDefault(require("./operacoes/soma"));
const subtracao_1 = __importDefault(require("./operacoes/subtracao"));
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
console.log("Polimorfismo: objetos diferentes tratados pela interface Calculo");
let calculos = [
    [new soma_1.default(), 10],
    [new subtracao_1.default(), 6],
    [new multiplicacao_1.default(), 16],
    [new divisao_1.default(), 4],
    [new potenciacao_1.default(), 64],
    [new radiciacao_1.default(), Math.sqrt(8)],
];
for (let [calculo, esperado] of calculos) {
    verificar(`${calculo.constructor.name}.calcular(8, 2)`, calculo.calcular(8, 2), esperado);
}
console.log("\nQuais interfaces cada classe implementa");
let comandos = [new soma_1.default(), new subtracao_1.default(), new multiplicacao_1.default(), new divisao_1.default(), new potenciacao_1.default(), new radiciacao_1.default(), new bhaskara_1.default()];
let esperadoInterfaces = {
    Somar: "Calculo",
    Subtrair: "Calculo",
    Multiplicar: "Calculo",
    Dividir: "Calculo, Validavel",
    Potenciar: "Calculo, Validavel",
    Radiciar: "Calculo, Validavel",
    Bhaskara: "Equacao, Validavel",
};
for (let comando of comandos) {
    let interfaces = [];
    if ((0, verificadores_1.ehCalculo)(comando))
        interfaces.push("Calculo");
    if ((0, verificadores_1.ehEquacao)(comando))
        interfaces.push("Equacao");
    if ((0, verificadores_1.ehValidavel)(comando))
        interfaces.push("Validavel");
    verificar(`${comando.nome} -> Comando + ${interfaces.join(", ")}`, interfaces.join(", "), esperadoInterfaces[comando.nome]);
}
console.log("\nValidações (interface Validavel)");
verificarErro("Divisao: dividir por zero", () => new divisao_1.default().validar([5, 0]));
verificarErro("Potenciacao: zero com expoente negativo", () => new potenciacao_1.default().validar([0, -2]));
verificarErro("Radiciacao: índice zero", () => new radiciacao_1.default().validar([9, 0]));
verificarErro("Radiciacao: raiz quadrada de negativo", () => new radiciacao_1.default().validar([-9, 2]));
verificarErro("Bhaskara: só dois números", () => new bhaskara_1.default().validar([1, 2]));
verificarErro("Bhaskara: a = 0", () => new bhaskara_1.default().validar([0, 2, 1]));
verificar("Radiciacao: raiz cúbica de -8 é válida e dá -2", (new radiciacao_1.default().validar([-8, 3]), new radiciacao_1.default().calcular(-8, 3)), -2);
console.log("\nBhaskara (interface Equacao)");
let bhaskara = new bhaskara_1.default();
verificar("x² - 3x + 2 = 0 -> raízes 2 e 1", bhaskara.resolver([1, -3, 2]), [2, 1]);
verificar("  detalhes", bhaskara.detalhes, "Delta: 1");
verificar("x² - 4x + 4 = 0 -> raiz única 2", bhaskara.resolver([1, -4, 4]), [2]);
verificar("x² + x + 1 = 0 -> sem raízes reais", bhaskara.resolver([1, 1, 1]), []);
verificar("  delta", bhaskara.delta, -3);
console.log(`\nResultado: ${aprovados} aprovados, ${reprovados} reprovados`);
if (reprovados > 0) {
    process.exit(1);
}
