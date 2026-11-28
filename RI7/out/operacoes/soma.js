"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Soma {
    constructor() {
        this.nome = "Somar";
    }
    calcular(numero1, numero2) {
        return numero1 + numero2;
    }
    descrever() {
        return `${this.nome}: soma dois números (ex: 2 3 ${this.nome})`;
    }
}
exports.default = Soma;
