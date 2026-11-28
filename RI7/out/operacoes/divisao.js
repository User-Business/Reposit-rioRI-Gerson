"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implementa TRÊS interfaces: além de calcular e ser um comando,
// a divisão também sabe validar os números (não pode dividir por zero).
class Divisao {
    constructor() {
        this.nome = "Dividir";
    }
    validar(numeros) {
        if (numeros[1] === 0) {
            throw new Error("Não é possível dividir por zero.");
        }
    }
    calcular(numero1, numero2) {
        return numero1 / numero2;
    }
    descrever() {
        return `${this.nome}: divide o primeiro número pelo segundo (ex: 15 3 ${this.nome})`;
    }
}
exports.default = Divisao;
