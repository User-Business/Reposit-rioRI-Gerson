"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Mensagens {
    constructor(comandos) {
        // POLIMORFISMO: o menu não conhece as classes Soma, Divisao, Bhaskara...
        // Ele só sabe que cada item é um Comando e chama descrever() de cada um.
        this.listarOpcoes = () => {
            console.log(`Aqui você pode:`);
            for (let comando of this.comandos) {
                console.log(`  - ${comando.descrever()}`);
            }
            console.log(``);
        };
        this.comoUsar = () => {
            console.log(`Para usar digite os números e a opção de cálculo separados por espaço como: "1.5 2.5 Somar"`);
            console.log(`O resultado será a soma dos números: 4`);
            console.log(`Para ver as opções digite "Ajuda" e para encerrar digite "Sair"\n`);
        };
        this.boasVindas = () => {
            console.log('\nBem-vindo a calculadora polimórfica (versão com interfaces)\n');
        };
        this.resultado = (valor) => {
            console.log(`O resultado da operação é: ${this.formatar(valor)}\n`);
        };
        this.raizes = (raizes, detalhes) => {
            console.log(detalhes);
            if (raizes.length === 0) {
                console.log(`A equação não possui raízes reais.\n`);
            }
            else if (raizes.length === 1) {
                console.log(`A equação possui uma raiz real -> x = ${this.formatar(raizes[0])}\n`);
            }
            else {
                let texto = raizes.map((raiz, i) => `x${i + 1} = ${this.formatar(raiz)}`).join(' e ');
                console.log(`A equação possui ${raizes.length} raízes reais -> ${texto}\n`);
            }
        };
        this.erro = (mensagem) => {
            console.log(`Erro: ${mensagem}\n`);
        };
        this.naoEntendida = () => {
            console.log(`Operação não entendida :(\n`);
        };
        this.despedida = () => {
            console.log(`Até uma próxima, falou...`);
        };
        this.comandos = comandos;
    }
    // Evita resultados como 0.30000000000000004
    formatar(valor) {
        return String(Number(valor.toFixed(10)));
    }
}
exports.default = Mensagens;
