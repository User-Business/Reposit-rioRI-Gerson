import Calculo from "../interfaces/calculo";
import Comando from "../interfaces/comando";

export default class Multiplicacao implements Calculo, Comando {
    public readonly nome = "Multiplicar"

    public calcular(numero1: number, numero2: number): number {
        return numero1 * numero2
    }

    public descrever(): string {
        return `${this.nome}: multiplica dois números (ex: 6 7 ${this.nome})`
    }
}
