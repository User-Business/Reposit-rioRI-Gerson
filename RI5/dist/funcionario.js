"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Classe Funcionario (conforme o diagrama UML)
// Um funcionário tem 0..1 endereço e 0..1 telefone.
class Funcionario {
    constructor(nome, matricula, cpf, endereco, telefone) {
        this.nome = nome;
        this.matricula = matricula;
        this.cpf = cpf;
        this.endereco = endereco;
        this.telefone = telefone;
    }
}
exports.default = Funcionario;
