# RI7 – Treinando a aplicação de interfaces

Evolução da calculadora polimórfica do RI6 (feita a partir do [projeto de auxílio](https://github.com/gerson-pn/calculadora-polimorfica-typescript)). O objetivo do RI7 é treinar **onde e como separar comportamentos com interfaces**, usando polimorfismo.

## O que mudou em relação ao RI6

No RI6, todas as operações herdavam de uma **classe abstrata** `Calculo`, e o `main.ts` usava um `switch` com um `case` para cada operação.

No RI7 os comportamentos foram separados em **interfaces**. Cada classe implementa só as interfaces dos comportamentos que realmente tem:

| Interface | Comportamento | Quem implementa |
|---|---|---|
| `Calculo` | calcular com **dois** números → um resultado | Soma, Subtracao, Multiplicacao, Divisao, Potenciacao, Radiciacao |
| `Equacao` | resolver com **vários** números → lista de raízes | Bhaskara |
| `Comando` | ter um nome (o que o usuário digita) e se descrever no menu | todas |
| `Validavel` | validar os números antes do cálculo | Divisao, Potenciacao, Radiciacao, Bhaskara |

Exemplo de uma classe que implementa **três** interfaces:

```ts
export default class Divisao implements Calculo, Comando, Validavel {
    public readonly nome = "Dividir"

    public validar(numeros: number[]): void {
        if (numeros[1] === 0) {
            throw new Error("Não é possível dividir por zero.")
        }
    }

    public calcular(numero1: number, numero2: number): number {
        return numero1 / numero2
    }

    public descrever(): string { ... }
}
```

### Por que separar assim?

- **Soma não precisa validar nada**, então não implementa `Validavel`. Com uma classe abstrata única, todas as operações carregariam esse comportamento.
- **Bhaskara usa três números e devolve várias raízes**, então não cabe no contrato de `Calculo` (dois números, um resultado). Ele implementa outra interface, `Equacao`.
- Uma classe só pode herdar de **uma** classe, mas pode implementar **várias** interfaces.

## Polimorfismo no `main.ts`

Todas as operações ficam em uma única lista do tipo `Comando`:

```ts
let comandos: Comando[] = [
  new Soma(), new Subtracao(), new Multiplicacao(), new Divisao(),
  new Potenciacao(), new Radiciacao(), new Bhaskara()
]
```

- O `switch` do RI6 deixou de ser necessário: a operação é encontrada pelo nome (`comandos.find(...)`).
- O menu de opções é montado chamando `descrever()` de cada comando.
- A execução não conhece as classes concretas. Ela só verifica quais interfaces o objeto implementa:

```ts
if (ehValidavel(comando)) comando.validar(numeros)

if (ehCalculo(comando)) {
  mensagens.resultado(comando.calcular(numeros[0], numeros[1]))
} else if (ehEquacao(comando)) {
  mensagens.raizes(comando.resolver(numeros), comando.detalhes)
}
```

Para adicionar uma operação nova, basta criar a classe implementando as interfaces certas e colocá-la na lista. Não é preciso mexer no resto do código.

> Interfaces só existem no TypeScript e somem depois da compilação. Por isso o arquivo `interfaces/verificadores.ts` tem funções (*type guards*) que checam se o objeto possui o método da interface.

## Estrutura

```
RI7/
├── src/
│   ├── interfaces/
│   │   ├── calculo.ts
│   │   ├── equacao.ts
│   │   ├── comando.ts
│   │   ├── validavel.ts
│   │   └── verificadores.ts   # type guards: ehCalculo, ehEquacao, ehValidavel
│   ├── operacoes/
│   │   ├── soma.ts
│   │   ├── subtracao.ts
│   │   ├── multiplicacao.ts
│   │   ├── divisao.ts
│   │   ├── potenciacao.ts
│   │   ├── radiciacao.ts
│   │   └── bhaskara.ts
│   ├── mensagens.ts
│   ├── main.ts                # a calculadora (CLI com readline)
│   └── teste.ts               # testes automáticos
├── out/                       # JavaScript gerado pelo compilador (tsc)
├── package.json
├── tsconfig.json
└── README.md
```

## Como executar

```bash
cd RI7
npm install
npm start        # compila e abre a calculadora
npm test         # roda os testes automáticos
```

Também dá para abrir direto com `node out/main.js`.

## Exemplo de uso

```
Quais são seus números e a operação desejada?
15 0 Dividir
Estas foram suas instruções: 15 0 Dividir

Erro: Não é possível dividir por zero.

Quais são seus números e a operação desejada?
1 -3 2 Bhaskara
Estas foram suas instruções: 1 -3 2 Bhaskara

Delta: 1
A equação possui 2 raízes reais -> x1 = 2 e x2 = 1
```

Comandos disponíveis: `Somar`, `Subtrair`, `Multiplicar`, `Dividir`, `Potenciar`, `Radiciar`, `Bhaskara`, `Ajuda` e `Sair`.
