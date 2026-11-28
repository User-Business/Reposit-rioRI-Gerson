import Calculo from "./calculo";

// numero1 = base, numero2 = expoente
export default class Potenciacao extends Calculo {
    public calcular(numero1: number, numero2: number): number {
        if (numero1 === 0 && numero2 < 0) {
            throw new Error("Zero não pode ser elevado a um expoente negativo.")
        }
        return Math.pow(numero1, numero2)
    }
}
