"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ehCalculo = ehCalculo;
exports.ehEquacao = ehEquacao;
exports.ehValidavel = ehValidavel;
// Interfaces só existem no TypeScript; depois de compilado elas somem.
// Por isso, para saber em tempo de execução se um objeto "tem" um
// comportamento, verificamos se ele possui o método da interface.
// Estas funções são "type guards": depois do if, o TypeScript passa a
// tratar o objeto como sendo daquela interface.
function ehCalculo(objeto) {
    return typeof objeto.calcular === 'function';
}
function ehEquacao(objeto) {
    return typeof objeto.resolver === 'function';
}
function ehValidavel(objeto) {
    return typeof objeto.validar === 'function';
}
