// Testes automáticos (rodar com: npm test)
import Calculo from './interfaces/calculo';
import Comando from './interfaces/comando';
import { ehCalculo, ehEquacao, ehValidavel } from './interfaces/verificadores';
import Bhaskara from './operacoes/bhaskara';
import Divisao from './operacoes/divisao';
import Multiplicacao from './operacoes/multiplicacao';
import Potenciacao from './operacoes/potenciacao';
import Radiciacao from './operacoes/radiciacao';
import Soma from './operacoes/soma';
import Subtracao from './operacoes/subtracao';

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

console.log("Polimorfismo: objetos diferentes tratados pela interface Calculo")
let calculos: [Calculo, number][] = [
    [new Soma(), 10],
    [new Subtracao(), 6],
    [new Multiplicacao(), 16],
    [new Divisao(), 4],
    [new Potenciacao(), 64],
    [new Radiciacao(), Math.sqrt(8)],
]
for (let [calculo, esperado] of calculos) {
    verificar(`${calculo.constructor.name}.calcular(8, 2)`, calculo.calcular(8, 2), esperado)
}

console.log("\nQuais interfaces cada classe implementa")
let comandos: Comando[] = [new Soma(), new Subtracao(), new Multiplicacao(), new Divisao(), new Potenciacao(), new Radiciacao(), new Bhaskara()]
let esperadoInterfaces: { [nome: string]: string } = {
    Somar: "Calculo",
    Subtrair: "Calculo",
    Multiplicar: "Calculo",
    Dividir: "Calculo, Validavel",
    Potenciar: "Calculo, Validavel",
    Radiciar: "Calculo, Validavel",
    Bhaskara: "Equacao, Validavel",
}
for (let comando of comandos) {
    let interfaces = []
    if (ehCalculo(comando)) interfaces.push("Calculo")
    if (ehEquacao(comando)) interfaces.push("Equacao")
    if (ehValidavel(comando)) interfaces.push("Validavel")
    verificar(`${comando.nome} -> Comando + ${interfaces.join(", ")}`, interfaces.join(", "), esperadoInterfaces[comando.nome])
}

console.log("\nValidações (interface Validavel)")
verificarErro("Divisao: dividir por zero", () => new Divisao().validar([5, 0]))
verificarErro("Potenciacao: zero com expoente negativo", () => new Potenciacao().validar([0, -2]))
verificarErro("Radiciacao: índice zero", () => new Radiciacao().validar([9, 0]))
verificarErro("Radiciacao: raiz quadrada de negativo", () => new Radiciacao().validar([-9, 2]))
verificarErro("Bhaskara: só dois números", () => new Bhaskara().validar([1, 2]))
verificarErro("Bhaskara: a = 0", () => new Bhaskara().validar([0, 2, 1]))
verificar("Radiciacao: raiz cúbica de -8 é válida e dá -2", (new Radiciacao().validar([-8, 3]), new Radiciacao().calcular(-8, 3)), -2)

console.log("\nBhaskara (interface Equacao)")
let bhaskara = new Bhaskara()
verificar("x² - 3x + 2 = 0 -> raízes 2 e 1", bhaskara.resolver([1, -3, 2]), [2, 1])
verificar("  detalhes", bhaskara.detalhes, "Delta: 1")
verificar("x² - 4x + 4 = 0 -> raiz única 2", bhaskara.resolver([1, -4, 4]), [2])
verificar("x² + x + 1 = 0 -> sem raízes reais", bhaskara.resolver([1, 1, 1]), [])
verificar("  delta", bhaskara.delta, -3)

console.log(`\nResultado: ${aprovados} aprovados, ${reprovados} reprovados`)
if (reprovados > 0) {
    process.exit(1)
}
