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
const verificadores_1 = require("./interfaces/verificadores");
const mensagens_1 = __importDefault(require("./mensagens"));
const bhaskara_1 = __importDefault(require("./operacoes/bhaskara"));
const divisao_1 = __importDefault(require("./operacoes/divisao"));
const multiplicacao_1 = __importDefault(require("./operacoes/multiplicacao"));
const potenciacao_1 = __importDefault(require("./operacoes/potenciacao"));
const radiciacao_1 = __importDefault(require("./operacoes/radiciacao"));
const soma_1 = __importDefault(require("./operacoes/soma"));
const subtracao_1 = __importDefault(require("./operacoes/subtracao"));
// Todas as operações ficam em uma única lista do tipo Comando.
// Para adicionar uma operação nova basta criar a classe e colocá-la aqui:
// o switch do RI6 não é mais necessário.
let comandos = [
    new soma_1.default(),
    new subtracao_1.default(),
    new multiplicacao_1.default(),
    new divisao_1.default(),
    new potenciacao_1.default(),
    new radiciacao_1.default(),
    new bhaskara_1.default()
];
let mensagens = new mensagens_1.default(comandos);
// Converte o texto digitado em número (aceita "1.5" e também "1,5")
let converterNumeros = (textos) => {
    return textos.map((texto) => {
        let numero = Number(texto.replace(',', '.'));
        if (Number.isNaN(numero)) {
            throw new Error(`"${texto}" não é um número válido.`);
        }
        return numero;
    });
};
// Executa qualquer comando usando apenas as interfaces.
// O código não sabe qual classe está por trás: ele só pergunta
// "este objeto sabe validar? sabe calcular? sabe resolver?".
let executar = (comando, numeros) => {
    if ((0, verificadores_1.ehCalculo)(comando) && numeros.length !== 2) {
        throw new Error(`Esta operação precisa de exatamente dois números.`);
    }
    if ((0, verificadores_1.ehValidavel)(comando)) {
        comando.validar(numeros);
    }
    if ((0, verificadores_1.ehCalculo)(comando)) {
        mensagens.resultado(comando.calcular(numeros[0], numeros[1]));
    }
    else if ((0, verificadores_1.ehEquacao)(comando)) {
        let raizes = comando.resolver(numeros);
        mensagens.raizes(raizes, comando.detalhes);
    }
};
let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
        let instrucoes = valor.trim().split(/\s+/);
        // A operação é sempre a última palavra; o que vem antes são os números
        let operacao = instrucoes[instrucoes.length - 1];
        let textosNumeros = instrucoes.slice(0, -1);
        console.log(`Estas foram suas instruções: ${instrucoes.join(' ')}\n`);
        let comando = comandos.find((c) => c.nome === operacao);
        try {
            if (comando) {
                executar(comando, converterNumeros(textosNumeros));
            }
            else if (operacao === 'Ajuda') {
                mensagens.listarOpcoes();
            }
            else if (operacao === 'Sair') {
                mensagens.despedida();
            }
            else {
                mensagens.naoEntendida();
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
