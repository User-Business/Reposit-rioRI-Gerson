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

// Converte o texto digitado em número (aceita "1.5" e também "1,5")
let converterNumero = (texto: string): number => {
  let numero = Number(texto.replace(',', '.'))
  if (texto.trim() === '' || Number.isNaN(numero)) {
    throw new Error(`"${texto}" não é um número válido.`)
  }
  return numero
}

// Operações básicas: sempre com dois números
let lerDoisNumeros = (numeros: string[]): [number, number] => {
  if (numeros.length !== 2) {
    throw new Error(`Esta operação precisa de exatamente dois números.`)
  }
  return [converterNumero(numeros[0]), converterNumero(numeros[1])]
}

let iniciar = () => {
  let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
    let instrucoes = valor.trim().split(/\s+/)
    // A operação é sempre a última palavra; o que vem antes são os números.
    // Assim funciona tanto para "1 2 Somar" quanto para "1 -3 2 Bhaskara" e "Sair".
    let operacao = instrucoes[instrucoes.length - 1]
    let numeros = instrucoes.slice(0, -1)
    console.log(`Estas foram suas instruções: ${instrucoes.join(' ')}\n`)

    // POLIMORFISMO: "calculo" é do tipo Calculo, mas recebe objetos de
    // classes diferentes. Cada uma executa o seu próprio calcular().
    let calculo: Calculo | undefined

    try {
      switch (operacao) {
        case 'Somar':
          calculo = new Soma()
          break;
        case 'Subtrair':
          calculo = new Subtracao()
          break;
        case 'Multiplicar':
          calculo = new Multiplicacao()
          break;
        case 'Dividir':
          calculo = new Divisao()
          break;
        case 'Potenciar':
          calculo = new Potenciacao()
          break;
        case 'Radiciar':
          calculo = new Radiciacao()
          break;
        case 'Bhaskara':
          // Parte 2: neste caso o usuário informa três números (a, b e c)
          if (numeros.length !== 3) {
            throw new Error(`Bhaskara precisa de três números: a, b e c.`)
          }
          let bhaskara = new Bhaskara()
          let raizes = bhaskara.calcular(converterNumero(numeros[0]), converterNumero(numeros[1]), converterNumero(numeros[2]))
          mensagens.resultadoBhaskara(bhaskara.delta, raizes)
          break;
        case 'Sair':
          mensagens.despedida()
          break;
        default:
          console.log(`Operação não entendida :(\n`)
      }

      if (calculo) {
        let [numero1, numero2] = lerDoisNumeros(numeros)
        mensagens.resultado(calculo.calcular(numero1, numero2))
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
