import Calculo from "./calculo";

// numero1 = radicando, numero2 = índice da raiz
// Ex: calcular(27, 3) = raiz cúbica de 27 = 3
export default class Radiciacao extends Calculo {
    public calcular(numero1: number, numero2: number): number {
        if (numero2 === 0) {
            throw new Error("O índice da raiz não pode ser zero.")
        }

        if (numero1 < 0) {
            // Raiz de número negativo só existe (nos reais) com índice ímpar
            if (!this.ehInteiroImpar(numero2)) {
                throw new Error("Não existe raiz real de número negativo com índice par.")
            }
            return -Math.pow(-numero1, 1 / numero2)
        }

        return Math.pow(numero1, 1 / numero2)
    }

    // Encapsulamento: método auxiliar usado só dentro desta classe
    private ehInteiroImpar(numero: number): boolean {
        return Number.isInteger(numero) && Math.abs(numero % 2) === 1
    }
}
