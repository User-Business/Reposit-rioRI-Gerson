"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const calculo_1 = __importDefault(require("./calculo"));
// numero1 = base, numero2 = expoente
class Potenciacao extends calculo_1.default {
    calcular(numero1, numero2) {
        if (numero1 === 0 && numero2 < 0) {
            throw new Error("Zero não pode ser elevado a um expoente negativo.");
        }
        return Math.pow(numero1, numero2);
    }
}
exports.default = Potenciacao;
