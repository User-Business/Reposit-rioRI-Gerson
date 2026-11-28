"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Subtracao {
    constructor() {
        this.nome = "Subtrair";
    }
    calcular(numero1, numero2) {
        return numero1 - numero2;
    }
    descrever() {
        return `${this.nome}: subtrai o segundo número do primeiro (ex: 10 4 ${this.nome})`;
    }
}
exports.default = Subtracao;
