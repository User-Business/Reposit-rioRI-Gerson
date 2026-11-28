"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Multiplicacao {
    constructor() {
        this.nome = "Multiplicar";
    }
    calcular(numero1, numero2) {
        return numero1 * numero2;
    }
    descrever() {
        return `${this.nome}: multiplica dois números (ex: 6 7 ${this.nome})`;
    }
}
exports.default = Multiplicacao;
