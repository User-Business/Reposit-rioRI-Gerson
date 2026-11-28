"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const bhaskara_1 = __importDefault(require("./bhaskara"));
const divisao_1 = __importDefault(require("./divisao"));
const mensagens_1 = __importDefault(require("./mensagens"));
const multiplicacao_1 = __importDefault(require("./multiplicacao"));
const potenciacao_1 = __importDefault(require("./potenciacao"));
const radiciacao_1 = __importDefault(require("./radiciacao"));
const soma_1 = __importDefault(require("./soma"));
const subtracao_1 = __importDefault(require("./subtracao"));
let mensagens = new mensagens_1.default();
let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
let encerrado = false;
// Converte o texto digitado em número (aceita vírgula como separador decimal)
let converterNumero = (texto) => {
    let numero = Number(texto.replace(',', '.'));
    if (texto.trim() === '' || Number.isNaN(numero)) {
        throw new Error(`"${texto}" não é um número válido.`);
    }
    return numero;
};
// Executa uma operação de dois números.
// POLIMORFISMO: "calculo" é do tipo Calculo, mas pode ser uma Soma, Subtracao,
// Multiplicacao, Divisao, Potenciacao ou Radiciacao. O método calcular()
// chamado é o da classe específica do objeto.
let executarCalculo = (calculo, numeros) => {
    if (numeros.length !== 2) {
        throw new Error("Esta operação precisa de exatamente dois números.");
    }
    let numero1 = converterNumero(numeros[0]);
    let numero2 = converterNumero(numeros[1]);
    mensagens.resultado(calculo.calcular(numero1, numero2));
};
let executarBhaskara = (numeros) => {
    if (numeros.length !== 3) {
        throw new Error("Bhaskara precisa de três números: a, b e c.");
    }
    let a = converterNumero(numeros[0]);
    let b = converterNumero(numeros[1]);
    let c = converterNumero(numeros[2]);
    let bhaskara = new bhaskara_1.default();
    let raizes = bhaskara.calcular(a, b, c);
    mensagens.resultadoBhaskara(bhaskara.delta, raizes);
};
let iniciar = () => {
    leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
        let instrucoes = valor.trim().split(/\s+/);
        // A operação é sempre a última palavra; o que vem antes são os números
        let operacao = instrucoes[instrucoes.length - 1];
        let numeros = instrucoes.slice(0, -1);
        console.log(`Estas foram suas instruções: ${instrucoes.join(' ')}\n`);
        let calculo;
        try {
            switch (operacao.toLowerCase()) {
                case 'somar':
                    calculo = new soma_1.default();
                    executarCalculo(calculo, numeros);
                    break;
                case 'subtrair':
                    calculo = new subtracao_1.default();
                    executarCalculo(calculo, numeros);
                    break;
                case 'multiplicar':
                    calculo = new multiplicacao_1.default();
                    executarCalculo(calculo, numeros);
                    break;
                case 'dividir':
                    calculo = new divisao_1.default();
                    executarCalculo(calculo, numeros);
                    break;
                case 'potenciar':
                    calculo = new potenciacao_1.default();
                    executarCalculo(calculo, numeros);
                    break;
                case 'radiciar':
                    calculo = new radiciacao_1.default();
                    executarCalculo(calculo, numeros);
                    break;
                case 'bhaskara':
                    executarBhaskara(numeros);
                    break;
                case 'ajuda':
                    mensagens.ajuda();
                    break;
                case 'sair':
                    encerrado = true;
                    mensagens.despedida();
                    leitor.close();
                    return;
                default:
                    mensagens.erro(`Operação "${operacao}" não reconhecida. Digite Ajuda para ver as opções.`);
            }
        }
        catch (e) {
            mensagens.erro(e.message);
        }
        iniciar();
    });
};
// Se a entrada terminar sem o comando Sair (ex: Ctrl+C / Ctrl+D), encerra com educação
leitor.on('close', () => {
    if (!encerrado) {
        console.log("");
        mensagens.despedida();
    }
});
mensagens.boasVindas();
iniciar();
