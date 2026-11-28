"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Raízes de ax² + bx + c = 0.
// Não implementa Calculo (que usa sempre dois números): implementa Equacao,
// que recebe vários números. Esse é o tipo de comportamento que faz sentido
// separar em uma interface diferente.
class Bhaskara {
    constructor() {
        this.nome = "Bhaskara";
        this._delta = 0;
    }
    get delta() {
        return this._delta;
    }
    get detalhes() {
        return `Delta: ${this._delta}`;
    }
    validar(numeros) {
        if (numeros.length !== 3) {
            throw new Error("Bhaskara precisa de três números: a, b e c.");
        }
        if (numeros[0] === 0) {
            throw new Error("O valor de 'a' não pode ser zero (a função não seria do segundo grau).");
        }
    }
    resolver(coeficientes) {
        let [a, b, c] = coeficientes;
        this._delta = b * b - 4 * a * c;
        if (this._delta < 0) {
            return [];
        }
        let raizDelta = Math.sqrt(this._delta);
        let x1 = (-b + raizDelta) / (2 * a);
        let x2 = (-b - raizDelta) / (2 * a);
        if (this._delta === 0) {
            return [x1];
        }
        return [x1, x2];
    }
    descrever() {
        return `${this.nome}: raízes de ax² + bx + c, informe a, b e c (ex: 1 -3 2 ${this.nome})`;
    }
}
exports.default = Bhaskara;
