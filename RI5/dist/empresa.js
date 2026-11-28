"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Classe Empresa (conforme o diagrama UML)
// Uma empresa tem 0..* funcionários, 0..* telefones e 0..1 endereço.
class Empresa {
    // A ordem dos parâmetros segue o diagrama UML. O parâmetro "telefones"
    // aparece no diagrama como associação (0..*) e no código de exemplo como
    // último argumento; por isso ele é o último e tem valor padrão [].
    constructor(funcionarios, endereco, razaoSocial, nomeFantasia, cnpj, telefones = []) {
        this.funcionarios = funcionarios;
        this.endereco = endereco;
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.cnpj = cnpj;
        this.telefones = telefones;
    }
}
exports.default = Empresa;
