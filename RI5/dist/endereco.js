"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Classe Endereco (conforme o diagrama UML)
class Endereco {
    constructor(numero, rua, bairro, cidade) {
        this.numero = numero;
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
    }
}
exports.default = Endereco;
