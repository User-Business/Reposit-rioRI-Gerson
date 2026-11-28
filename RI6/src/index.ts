import * as readline from 'readline';
import Bhaskara from './bhaskara';
import Calculo from './calculo';
import Divisao from './divisao';
import Mensagens from './mensagens';
import Multiplicacao from './multiplicacao';
import Potenciacao from './potenciacao';
import Radiciacao from './radiciacao';
import Soma from './soma';
import Subtracao from './subtracao';

let mensagens = new Mensagens()

let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let encerrado = false

// Converte o texto digitado em número (aceita vírgula como separador decimal)
let converterNumero = (texto: string): number => {
    let numero = Number(texto.replace(',', '.'))
    if (texto.trim() === '' || Number.isNaN(numero)) {
        throw new Error(`"${texto}" não é um número válido.`)
    }
    return numero
}

// Executa uma operação de dois números.
// POLIMORFISMO: "calculo" é do tipo Calculo, mas pode ser uma Soma, Subtracao,
// Multiplicacao, Divisao, Potenciacao ou Radiciacao. O método calcular()
// chamado é o da classe específica do objeto.
let executarCalculo = (calculo: Calculo, numeros: string[]) => {
    if (numeros.length !== 2) {
        throw new Error("Esta operação precisa de exatamente dois números.")
    }
    let numero1 = converterNumero(numeros[0])
    let numero2 = converterNumero(numeros[1])
    mensagens.resultado(calculo.calcular(numero1, numero2))
}

let executarBhaskara = (numeros: string[]) => {
    if (numeros.length !== 3) {
        throw new Error("Bhaskara precisa de três números: a, b e c.")
    }
    let a = converterNumero(numeros[0])
    let b = converterNumero(numeros[1])
    let c = converterNumero(numeros[2])
    let bhaskara = new Bhaskara()
    let raizes = bhaskara.calcular(a, b, c)
    mensagens.resultadoBhaskara(bhaskara.delta, raizes)
}

let iniciar = () => {
    leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
        let instrucoes = valor.trim().split(/\s+/)
        // A operação é sempre a última palavra; o que vem antes são os números
        let operacao = instrucoes[instrucoes.length - 1]
        let numeros = instrucoes.slice(0, -1)
        console.log(`Estas foram suas instruções: ${instrucoes.join(' ')}\n`)

        let calculo: Calculo

        try {
            switch (operacao.toLowerCase()) {
                case 'somar':
                    calculo = new Soma()
                    executarCalculo(calculo, numeros)
                    break;
                case 'subtrair':
                    calculo = new Subtracao()
                    executarCalculo(calculo, numeros)
                    break;
                case 'multiplicar':
                    calculo = new Multiplicacao()
                    executarCalculo(calculo, numeros)
                    break;
                case 'dividir':
                    calculo = new Divisao()
                    executarCalculo(calculo, numeros)
                    break;
                case 'potenciar':
                    calculo = new Potenciacao()
                    executarCalculo(calculo, numeros)
                    break;
                case 'radiciar':
                    calculo = new Radiciacao()
                    executarCalculo(calculo, numeros)
                    break;
                case 'bhaskara':
                    executarBhaskara(numeros)
                    break;
                case 'ajuda':
                    mensagens.ajuda()
                    break;
                case 'sair':
                    encerrado = true
                    mensagens.despedida()
                    leitor.close()
                    return;
                default:
                    mensagens.erro(`Operação "${operacao}" não reconhecida. Digite Ajuda para ver as opções.`)
            }
        } catch (e) {
            mensagens.erro((e as Error).message)
        }

        iniciar()
    });
}

// Se a entrada terminar sem o comando Sair (ex: Ctrl+C / Ctrl+D), encerra com educação
leitor.on('close', () => {
    if (!encerrado) {
        console.log("")
        mensagens.despedida()
    }
})

mensagens.boasVindas()
iniciar()
