// Testes automáticos das classes de operação (rodar com: npm test)
import Bhaskara from './bhaskara';
import Calculo from './calculo';
import Divisao from './divisao';
import Multiplicacao from './multiplicacao';
import Potenciacao from './potenciacao';
import Radiciacao from './radiciacao';
import Soma from './soma';
import Subtracao from './subtracao';

let aprovados = 0
let reprovados = 0

let verificar = (descricao: string, obtido: unknown, esperado: unknown) => {
    if (JSON.stringify(obtido) === JSON.stringify(esperado)) {
        aprovados++
        console.log(`  OK    ${descricao}`)
    } else {
        reprovados++
        console.log(`  FALHA ${descricao} -> esperado ${JSON.stringify(esperado)}, obtido ${JSON.stringify(obtido)}`)
    }
}

let verificarErro = (descricao: string, funcao: () => unknown) => {
    try {
        funcao()
        reprovados++
        console.log(`  FALHA ${descricao} -> deveria gerar erro`)
    } catch (e) {
        aprovados++
        console.log(`  OK    ${descricao} -> "${(e as Error).message}"`)
    }
}

console.log("Polimorfismo: todas as operações tratadas como Calculo")
let operacoes: [string, Calculo, number][] = [
    ["Soma 8 e 2", new Soma(), 10],
    ["Subtracao 8 e 2", new Subtracao(), 6],
    ["Multiplicacao 8 e 2", new Multiplicacao(), 16],
    ["Divisao 8 e 2", new Divisao(), 4],
    ["Potenciacao 8 e 2", new Potenciacao(), 64],
    ["Radiciacao 8 e 2", new Radiciacao(), Math.sqrt(8)],
]
for (let [descricao, calculo, esperado] of operacoes) {
    verificar(descricao, calculo.calcular(8, 2), esperado)
}

console.log("\nCasos especiais")
verificar("Radiciacao 27 e 3 (raiz cúbica)", new Radiciacao().calcular(27, 3), 3)
verificar("Radiciacao -8 e 3 (raiz cúbica de negativo)", new Radiciacao().calcular(-8, 3), -2)
verificar("Potenciacao 2 e -1", new Potenciacao().calcular(2, -1), 0.5)
verificarErro("Divisao por zero", () => new Divisao().calcular(5, 0))
verificarErro("Radiciacao com índice zero", () => new Radiciacao().calcular(9, 0))
verificarErro("Raiz quadrada de negativo", () => new Radiciacao().calcular(-9, 2))
verificarErro("Zero elevado a expoente negativo", () => new Potenciacao().calcular(0, -2))

console.log("\nBhaskara")
let bhaskara = new Bhaskara()
verificar("x² - 3x + 2 = 0 -> raízes 2 e 1", bhaskara.calcular(1, -3, 2), [2, 1])
verificar("  delta = 1", bhaskara.delta, 1)
verificar("x² - 4x + 4 = 0 -> raiz única 2", bhaskara.calcular(1, -4, 4), [2])
verificar("  delta = 0", bhaskara.delta, 0)
verificar("x² + x + 1 = 0 -> sem raízes reais", bhaskara.calcular(1, 1, 1), [])
verificar("  delta = -3", bhaskara.delta, -3)
verificar("2x² - 8 = 0 -> raízes 2 e -2", bhaskara.calcular(2, 0, -8), [2, -2])
verificarErro("a = 0 (não é segundo grau)", () => bhaskara.calcular(0, 2, 1))

console.log(`\nResultado: ${aprovados} aprovados, ${reprovados} reprovados`)
if (reprovados > 0) {
    process.exit(1)
}
