import Calculo from "../interfaces/calculo";
import Comando from "../interfaces/comando";
import Validavel from "../interfaces/validavel";

// numero1 = radicando, numero2 = índice da raiz
// Ex: 27 3 -> raiz cúbica de 27 = 3
export default class Radiciacao implements Calculo, Comando, Validavel {
    public readonly nome = "Radiciar"

    public validar(numeros: number[]): void {
        let [radicando, indice] = numeros
        if (indice === 0) {
            throw new Error("O índice da raiz não pode ser zero.")
        }
        if (radicando < 0 && !this.ehInteiroImpar(indice)) {
            throw new Error("Não existe raiz real de número negativo com índice par.")
        }
    }

    public calcular(numero1: number, numero2: number): number {
        if (numero1 < 0) {
            // Raiz de índice ímpar de número negativo: ex. raiz cúbica de -8 = -2
            return -Math.pow(-numero1, 1 / numero2)
        }
        return Math.pow(numero1, 1 / numero2)
    }

    public descrever(): string {
        return `${this.nome}: calcula a raiz do primeiro número com o índice do segundo (ex: 27 3 ${this.nome})`
    }

    private ehInteiroImpar(numero: number): boolean {
        return Number.isInteger(numero) && Math.abs(numero % 2) === 1
    }
}
