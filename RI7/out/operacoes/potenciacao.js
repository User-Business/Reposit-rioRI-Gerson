"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// numero1 = base, numero2 = expoente
class Potenciacao {
    constructor() {
        this.nome = "Potenciar";
    }
    validar(numeros) {
        if (numeros[0] === 0 && numeros[1] < 0) {
            throw new Error("Zero não pode ser elevado a um expoente negativo.");
        }
    }
    calcular(numero1, numero2) {
        return Math.pow(numero1, numero2);
    }
    descrever() {
        return `${this.nome}: eleva a base ao expoente (ex: 2 10 ${this.nome})`;
    }
}
exports.default = Potenciacao;
