"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const calculo_1 = __importDefault(require("./calculo"));
// numero1 = radicando, numero2 = índice da raiz
// Ex: calcular(27, 3) = raiz cúbica de 27 = 3
class Radiciacao extends calculo_1.default {
    calcular(numero1, numero2) {
        if (numero2 === 0) {
            throw new Error("O índice da raiz não pode ser zero.");
        }
        if (numero1 < 0) {
            // Raiz de número negativo só existe (nos reais) com índice ímpar
            if (!this.ehInteiroImpar(numero2)) {
                throw new Error("Não existe raiz real de número negativo com índice par.");
            }
            return -Math.pow(-numero1, 1 / numero2);
        }
        return Math.pow(numero1, 1 / numero2);
    }
    // Encapsulamento: método auxiliar usado só dentro desta classe
    ehInteiroImpar(numero) {
        return Number.isInteger(numero) && Math.abs(numero % 2) === 1;
    }
}
exports.default = Radiciacao;
