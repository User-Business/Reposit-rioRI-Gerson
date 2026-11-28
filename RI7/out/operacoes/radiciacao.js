"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// numero1 = radicando, numero2 = índice da raiz
// Ex: 27 3 -> raiz cúbica de 27 = 3
class Radiciacao {
    constructor() {
        this.nome = "Radiciar";
    }
    validar(numeros) {
        let [radicando, indice] = numeros;
        if (indice === 0) {
            throw new Error("O índice da raiz não pode ser zero.");
        }
        if (radicando < 0 && !this.ehInteiroImpar(indice)) {
            throw new Error("Não existe raiz real de número negativo com índice par.");
        }
    }
    calcular(numero1, numero2) {
        if (numero1 < 0) {
            // Raiz de índice ímpar de número negativo: ex. raiz cúbica de -8 = -2
            return -Math.pow(-numero1, 1 / numero2);
        }
        return Math.pow(numero1, 1 / numero2);
    }
    descrever() {
        return `${this.nome}: calcula a raiz do primeiro número com o índice do segundo (ex: 27 3 ${this.nome})`;
    }
    ehInteiroImpar(numero) {
        return Number.isInteger(numero) && Math.abs(numero % 2) === 1;
    }
}
exports.default = Radiciacao;
