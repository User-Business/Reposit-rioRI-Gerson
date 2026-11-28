"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Centraliza os textos exibidos pela calculadora
class Mensagens {
    constructor() {
        this.separador = "================================================";
    }
    boasVindas() {
        console.log(this.separador);
        console.log("        CALCULADORA ESPECIAL (CLI)");
        console.log(this.separador);
        this.ajuda();
    }
    ajuda() {
        console.log("Digite os números e a operação desejada, separados por espaço.\n");
        console.log("Operações com dois números:");
        console.log("  <numero1> <numero2> Somar        -> ex: 2 3 Somar");
        console.log("  <numero1> <numero2> Subtrair     -> ex: 10 4 Subtrair");
        console.log("  <numero1> <numero2> Multiplicar  -> ex: 6 7 Multiplicar");
        console.log("  <numero1> <numero2> Dividir      -> ex: 15 3 Dividir");
        console.log("  <base> <expoente> Potenciar      -> ex: 2 10 Potenciar");
        console.log("  <radicando> <indice> Radiciar    -> ex: 27 3 Radiciar");
        console.log("");
        console.log("Raízes de uma função do segundo grau (ax² + bx + c):");
        console.log("  <a> <b> <c> Bhaskara             -> ex: 1 -3 2 Bhaskara");
        console.log("");
        console.log("Outros comandos:");
        console.log("  Ajuda  -> mostra esta mensagem");
        console.log("  Sair   -> encerra a calculadora");
        console.log(this.separador + "\n");
    }
    resultado(valor) {
        console.log(`O resultado da operação é: ${this.formatar(valor)}\n`);
    }
    resultadoBhaskara(delta, raizes) {
        console.log(`Delta: ${this.formatar(delta)}`);
        if (raizes.length === 0) {
            console.log("Delta negativo: a função não possui raízes reais.\n");
        }
        else if (raizes.length === 1) {
            console.log(`Delta igual a zero: a função possui uma raiz real -> x = ${this.formatar(raizes[0])}\n`);
        }
        else {
            console.log(`A função possui duas raízes reais -> x1 = ${this.formatar(raizes[0])} e x2 = ${this.formatar(raizes[1])}\n`);
        }
    }
    erro(mensagem) {
        console.log(`Erro: ${mensagem}\n`);
    }
    despedida() {
        console.log("Calculadora encerrada. Até logo!");
    }
    // Evita resultados como 0.30000000000000004
    formatar(valor) {
        return String(Number(valor.toFixed(10)));
    }
}
exports.default = Mensagens;
