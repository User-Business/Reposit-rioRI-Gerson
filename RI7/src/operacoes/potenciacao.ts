import Calculo from "../interfaces/calculo";
import Comando from "../interfaces/comando";
import Validavel from "../interfaces/validavel";

// numero1 = base, numero2 = expoente
export default class Potenciacao implements Calculo, Comando, Validavel {
    public readonly nome = "Potenciar"

    public validar(numeros: number[]): void {
        if (numeros[0] === 0 && numeros[1] < 0) {
            throw new Error("Zero não pode ser elevado a um expoente negativo.")
        }
    }

    public calcular(numero1: number, numero2: number): number {
        return Math.pow(numero1, numero2)
    }

    public descrever(): string {
        return `${this.nome}: eleva a base ao expoente (ex: 2 10 ${this.nome})`
    }
}
