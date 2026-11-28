# RI6 – Calculadora especial (CLI) em TypeScript

Calculadora de linha de comando (CLI) feita em **TypeScript** para praticar os conceitos principais da Programação Orientada a Objetos: **criação de objetos**, **herança**, **encapsulamento** e **polimorfismo**. A entrada do usuário é lida com o módulo `readline` do Node.js.

## Parte 1 – Operações básicas (sempre com dois números)

Cada operação é feita por uma classe que **herda** da classe abstrata `Calculo`:

```ts
export default abstract class Calculo {
    public abstract calcular(numero1: number, numero2: number): number;
}
```

| Classe | Comando | Exemplo | Resultado |
|---|---|---|---|
| `Soma` | `Somar` | `2 3 Somar` | 5 |
| `Subtracao` | `Subtrair` | `10 4 Subtrair` | 6 |
| `Multiplicacao` | `Multiplicar` | `6 7 Multiplicar` | 42 |
| `Divisao` | `Dividir` | `15 3 Dividir` | 5 |
| `Potenciacao` | `Potenciar` | `2 10 Potenciar` (base, expoente) | 1024 |
| `Radiciacao` | `Radiciar` | `27 3 Radiciar` (radicando, índice) | 3 |

## Parte 2 – Fórmula de Bhaskara (mais de dois números)

A classe `Bhaskara` calcula as raízes de `ax² + bx + c = 0` a partir de três números:

```
1 -3 2 Bhaskara
Delta: 1
A função possui duas raízes reais -> x1 = 2 e x2 = 1
```

Ela trata os três casos: delta positivo (duas raízes), delta zero (uma raiz) e delta negativo (sem raízes reais).

## Conceitos de POO aplicados

- **Herança:** `Soma`, `Subtracao`, `Multiplicacao`, `Divisao`, `Potenciacao` e `Radiciacao` estendem (`extends`) a classe abstrata `Calculo`.
- **Polimorfismo:** no `index.ts`, a variável `calculo` é do tipo `Calculo`. Ela recebe objetos de classes diferentes, e a chamada `calculo.calcular(numero1, numero2)` executa a versão de cada classe.
- **Encapsulamento:**
  - `Bhaskara` guarda o delta em um atributo `private` e o expõe só para leitura com um `get`.
  - Métodos auxiliares como `calcularDelta()` e `ehInteiroImpar()` são `private`.
  - `Mensagens` concentra todos os textos da aplicação.
- **Abstração:** `Calculo` é `abstract` e não pode ser instanciada.

## Tratamento de erros

A calculadora não fecha quando algo dá errado. Ela mostra uma mensagem e pede uma nova operação nestes casos:

- divisão por zero;
- raiz de número negativo com índice par;
- índice zero;
- `a = 0` no Bhaskara;
- texto que não é número;
- quantidade errada de números;
- operação desconhecida.

Também aceita vírgula como separador decimal (`0,1 0,2 Somar`).

## Estrutura

```
RI6/
├── src/
│   ├── calculo.ts        # classe abstrata
│   ├── soma.ts
│   ├── subtracao.ts
│   ├── multiplicacao.ts
│   ├── divisao.ts
│   ├── potenciacao.ts
│   ├── radiciacao.ts
│   ├── bhaskara.ts
│   ├── mensagens.ts
│   ├── index.ts          # a calculadora (CLI com readline)
│   └── teste.ts          # testes automáticos das classes
├── dist/                 # JavaScript gerado pelo compilador (tsc)
├── package.json
├── tsconfig.json
└── README.md
```

## Como executar

É preciso ter o [Node.js](https://nodejs.org) instalado.

```bash
cd RI6
npm install      # instala o TypeScript
npm run build    # compila src/*.ts para dist/*.js
npm start        # abre a calculadora
```

Como a pasta `dist/` já está no repositório, também dá para abrir direto com `node dist/index.js`.

Para rodar os testes automáticos:

```bash
npm test
```

## Exemplo de uso

```
Quais são seus números e a operação desejada?
2 3 Somar
Estas foram suas instruções: 2 3 Somar

O resultado da operação é: 5

Quais são seus números e a operação desejada?
15 0 Dividir
Estas foram suas instruções: 15 0 Dividir

Erro: Não é possível dividir por zero.

Quais são seus números e a operação desejada?
Sair
Estas foram suas instruções: Sair

Calculadora encerrada. Até logo!
```
