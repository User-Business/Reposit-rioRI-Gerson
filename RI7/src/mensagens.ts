import Comando from "./interfaces/comando";

export default class Mensagens {
    private comandos: Comando[]

    constructor(comandos: Comando[]) {
        this.comandos = comandos
    }

    // POLIMORFISMO: o menu não conhece as classes Soma, Divisao, Bhaskara...
    // Ele só sabe que cada item é um Comando e chama descrever() de cada um.
    public listarOpcoes = () => {
        console.log(`Aqui você pode:`)
        for (let comando of this.comandos) {
            console.log(`  - ${comando.descrever()}`)
        }
        console.log(``)
    }

    public comoUsar = () => {
        console.log(`Para usar digite os números e a opção de cálculo separados por espaço como: "1.5 2.5 Somar"`)
        console.log(`O resultado será a soma dos números: 4`)
        console.log(`Para ver as opções digite "Ajuda" e para encerrar digite "Sair"\n`)
    }

    public boasVindas = () => {
        console.log('\nBem-vindo a calculadora polimórfica (versão com interfaces)\n')
    }

    public resultado = (valor: number) => {
        console.log(`O resultado da operação é: ${this.formatar(valor)}\n`)
    }

    public raizes = (raizes: number[], detalhes: string) => {
        console.log(detalhes)
        if (raizes.length === 0) {
            console.log(`A equação não possui raízes reais.\n`)
        } else if (raizes.length === 1) {
            console.log(`A equação possui uma raiz real -> x = ${this.formatar(raizes[0])}\n`)
        } else {
            let texto = raizes.map((raiz, i) => `x${i + 1} = ${this.formatar(raiz)}`).join(' e ')
            console.log(`A equação possui ${raizes.length} raízes reais -> ${texto}\n`)
        }
    }

    public erro = (mensagem: string) => {
        console.log(`Erro: ${mensagem}\n`)
    }

    public naoEntendida = () => {
        console.log(`Operação não entendida :(\n`)
    }

    public despedida = () => {
        console.log(`Até uma próxima, falou...`)
    }

    // Evita resultados como 0.30000000000000004
    private formatar(valor: number): string {
        return String(Number(valor.toFixed(10)))
    }
}
