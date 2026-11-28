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
// Converte o texto digitado em número (aceita "1.5" e também "1,5")
let converterNumero = (texto) => {
    let numero = Number(texto.replace(',', '.'));
    if (texto.trim() === '' || Number.isNaN(numero)) {
        throw new Error(`"${texto}" não é um número válido.`);
    }
    return numero;
};
// Operações básicas: sempre com dois números
let lerDoisNumeros = (numeros) => {
    if (numeros.length !== 2) {
        throw new Error(`Esta operação precisa de exatamente dois números.`);
    }
    return [converterNumero(numeros[0]), converterNumero(numeros[1])];
};
let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
        let instrucoes = valor.trim().split(/\s+/);
        // A operação é sempre a última palavra; o que vem antes são os números.
        // Assim funciona tanto para "1 2 Somar" quanto para "1 -3 2 Bhaskara" e "Sair".
        let operacao = instrucoes[instrucoes.length - 1];
        let numeros = instrucoes.slice(0, -1);
        console.log(`Estas foram suas instruções: ${instrucoes.join(' ')}\n`);
        // POLIMORFISMO: "calculo" é do tipo Calculo, mas recebe objetos de
        // classes diferentes. Cada uma executa o seu próprio calcular().
        let calculo;
        try {
            switch (operacao) {
                case 'Somar':
                    calculo = new soma_1.default();
                    break;
                case 'Subtrair':
                    calculo = new subtracao_1.default();
                    break;
                case 'Multiplicar':
                    calculo = new multiplicacao_1.default();
                    break;
                case 'Dividir':
                    calculo = new divisao_1.default();
                    break;
                case 'Potenciar':
                    calculo = new potenciacao_1.default();
                    break;
                case 'Radiciar':
                    calculo = new radiciacao_1.default();
                    break;
                case 'Bhaskara':
                    // Parte 2: neste caso o usuário informa três números (a, b e c)
                    if (numeros.length !== 3) {
                        throw new Error(`Bhaskara precisa de três números: a, b e c.`);
                    }
                    let bhaskara = new bhaskara_1.default();
                    let raizes = bhaskara.calcular(converterNumero(numeros[0]), converterNumero(numeros[1]), converterNumero(numeros[2]));
                    mensagens.resultadoBhaskara(bhaskara.delta, raizes);
                    break;
                case 'Sair':
                    mensagens.despedida();
                    break;
                default:
                    console.log(`Operação não entendida :(\n`);
            }
            if (calculo) {
                let [numero1, numero2] = lerDoisNumeros(numeros);
                mensagens.resultado(calculo.calcular(numero1, numero2));
            }
        }
        catch (e) {
            mensagens.erro(e.message);
        }
        leitor.close();
        if (operacao != 'Sair') {
            mensagens.comoUsar();
            iniciar();
        }
    });
};
mensagens.boasVindas();
mensagens.listarOpcoes();
mensagens.comoUsar();
iniciar();
