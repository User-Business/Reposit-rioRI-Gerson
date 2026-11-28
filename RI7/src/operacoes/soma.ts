import Calculo from "../interfaces/calculo";
import Comando from "../interfaces/comando";

export default class Soma implements Calculo, Comando {
    public readonly nome = "Somar"

    public calcular(numero1: number, numero2: number): number {
        return numero1 + numero2
    }

    public descrever(): string {
        return `${this.nome}: soma dois números (ex: 2 3 ${this.nome})`
    }
}
