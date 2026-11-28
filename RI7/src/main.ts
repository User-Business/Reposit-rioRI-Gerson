import * as readline from 'readline';
import Comando from './interfaces/comando';
import { ehCalculo, ehEquacao, ehValidavel } from './interfaces/verificadores';
import Mensagens from './mensagens';
import Bhaskara from './operacoes/bhaskara';
import Divisao from './operacoes/divisao';
import Multiplicacao from './operacoes/multiplicacao';
import Potenciacao from './operacoes/potenciacao';
import Radiciacao from './operacoes/radiciacao';
import Soma from './operacoes/soma';
import Subtracao from './operacoes/subtracao';

// Todas as operações ficam em uma única lista do tipo Comando.
// Para adicionar uma operação nova basta criar a classe e colocá-la aqui:
// o switch do RI6 não é mais necessário.
let comandos: Comando[] = [
  new Soma(),
  new Subtracao(),
  new Multiplicacao(),
  new Divisao(),
  new Potenciacao(),
  new Radiciacao(),
  new Bhaskara()
]

let mensagens = new Mensagens(comandos)

// Converte o texto digitado em número (aceita "1.5" e também "1,5")
let converterNumeros = (textos: string[]): number[] => {
  return textos.map((texto) => {
    let numero = Number(texto.replace(',', '.'))
    if (Number.isNaN(numero)) {
      throw new Error(`"${texto}" não é um número válido.`)
    }
    return numero
  })
}

// Executa qualquer comando usando apenas as interfaces.
// O código não sabe qual classe está por trás: ele só pergunta
// "este objeto sabe validar? sabe calcular? sabe resolver?".
let executar = (comando: Comando, numeros: number[]) => {
  if (ehCalculo(comando) && numeros.length !== 2) {
    throw new Error(`Esta operação precisa de exatamente dois números.`)
  }

  if (ehValidavel(comando)) {
    comando.validar(numeros)
  }

  if (ehCalculo(comando)) {
    mensagens.resultado(comando.calcular(numeros[0], numeros[1]))
  } else if (ehEquacao(comando)) {
    let raizes = comando.resolver(numeros)
    mensagens.raizes(raizes, comando.detalhes)
  }
}

let iniciar = () => {
  let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
    let instrucoes = valor.trim().split(/\s+/)
    // A operação é sempre a última palavra; o que vem antes são os números
    let operacao = instrucoes[instrucoes.length - 1]
    let textosNumeros = instrucoes.slice(0, -1)
    console.log(`Estas foram suas instruções: ${instrucoes.join(' ')}\n`)

    let comando = comandos.find((c) => c.nome === operacao)

    try {
      if (comando) {
        executar(comando, converterNumeros(textosNumeros))
      } else if (operacao === 'Ajuda') {
        mensagens.listarOpcoes()
      } else if (operacao === 'Sair') {
        mensagens.despedida()
      } else {
        mensagens.naoEntendida()
      }
    } catch (e) {
      mensagens.erro((e as Error).message)
    }

    leitor.close()
    if (operacao != 'Sair') {
      mensagens.comoUsar()
      iniciar()
    }
  });
}
mensagens.boasVindas()
mensagens.listarOpcoes()
mensagens.comoUsar()
iniciar()
