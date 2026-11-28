import Calculo from "../interfaces/calculo";
import Comando from "../interfaces/comando";
import Validavel from "../interfaces/validavel";

// Implementa TRÊS interfaces: além de calcular e ser um comando,
// a divisão também sabe validar os números (não pode dividir por zero).
export default class Divisao implements Calculo, Comando, Validavel {
    public readonly nome = "Dividir"

    public validar(numeros: number[]): void {
        if (numeros[1] === 0) {
            throw new Error("Não é possível dividir por zero.")
        }
    }

    public calcular(numero1: number, numero2: number): number {
        return numero1 / numero2
    }

    public descrever(): string {
        return `${this.nome}: divide o primeiro número pelo segundo (ex: 15 3 ${this.nome})`
    }
}
