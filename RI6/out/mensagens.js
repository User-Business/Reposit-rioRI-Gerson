"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Mensagens {
    constructor() {
        this.listarOpcoes = () => {
            console.log(`Aqui você pode:`);
            console.log(`Somar, Subtrair, Multiplicar, Dividir, Potenciar ou Radiciar dois números`);
            console.log(`ou calcular as raízes de uma função do segundo grau com Bhaskara\n`);
        };
        this.comoUsar = () => {
            console.log(`Para usar digite os números e a opção de cálculo separados por espaço como: "1.5 2.5 Somar"`);
            console.log(`O resultado será a soma dos números: 4`);
            console.log(`Potenciar: "2 10 Potenciar" (base e expoente) | Radiciar: "27 3 Radiciar" (radicando e índice)`);
            console.log(`Bhaskara: informe a, b e c de ax² + bx + c, como: "1 -3 2 Bhaskara"`);
            console.log(`Para encerrar digite "Sair"\n`);
        };
        this.boasVindas = () => {
            console.log('\nBem-vindo a calculadora polimórfica\n');
        };
        this.resultado = (valor) => {
            console.log(`O resultado da operação é: ${this.formatar(valor)}\n`);
        };
        this.resultadoBhaskara = (delta, raizes) => {
            console.log(`Delta: ${this.formatar(delta)}`);
            if (raizes.length === 0) {
                console.log(`Delta negativo: a função não possui raízes reais.\n`);
            }
            else if (raizes.length === 1) {
                console.log(`Delta igual a zero: a função possui uma raiz real -> x = ${this.formatar(raizes[0])}\n`);
            }
            else {
                console.log(`A função possui duas raízes reais -> x1 = ${this.formatar(raizes[0])} e x2 = ${this.formatar(raizes[1])}\n`);
            }
        };
        this.erro = (mensagem) => {
            console.log(`Erro: ${mensagem}\n`);
        };
        this.despedida = () => {
            console.log(`Até uma próxima, falou...`);
        };
    }
    // Encapsulamento: método usado só dentro da classe.
    // Evita resultados como 0.30000000000000004
    formatar(valor) {
        return String(Number(valor.toFixed(10)));
    }
}
exports.default = Mensagens;
