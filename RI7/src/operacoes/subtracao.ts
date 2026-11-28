import Calculo from "../interfaces/calculo";
import Comando from "../interfaces/comando";

export default class Subtracao implements Calculo, Comando {
    public readonly nome = "Subtrair"

    public calcular(numero1: number, numero2: number): number {
        return numero1 - numero2
    }

    public descrever(): string {
        return `${this.nome}: subtrai o segundo número do primeiro (ex: 10 4 ${this.nome})`
    }
}
