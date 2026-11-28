# RI5 – Classes a partir do diagrama UML

Código fonte das classes **Empresa**, **Funcionario**, **Endereco** e **Telefone**, desenvolvido em **TypeScript** a partir do diagrama UML da atividade, respeitando os atributos e os **tipos** de cada classe.

## Classes (conforme o UML)

| Classe | Atributos | Construtor |
|---|---|---|
| `Telefone` | `ddd: string`, `numero: string` | `(ddd, numero)` |
| `Endereco` | `numero: number`, `rua: string`, `bairro: string`, `cidade: string` | `(numero, rua, bairro, cidade)` |
| `Funcionario` | `nome: string`, `matricula: string`, `cpf: string`, `endereco: Endereco`, `telefone: Telefone` | `(nome, matricula, cpf, endereco, telefone)` |
| `Empresa` | `razaoSocial: string`, `nomeFantasia: string`, `cnpj: string`, `endereco: Endereco`, `funcionarios: Funcionario[]`, `telefones: Telefone[]` | `(funcionarios, endereco, razaoSocial, nomeFantasia, cnpj, telefones)` |

Relacionamentos do diagrama:

- Empresa → Funcionario (0..*)
- Empresa → Telefone (0..*)
- Empresa → Endereco (0..1)
- Funcionario → Telefone (0..1)
- Funcionario → Endereco (0..1)

> O atributo `telefones` da Empresa aparece no diagrama como associação (0..*) e no código de exemplo como último argumento do construtor. Por isso ele foi incluído como último parâmetro, com valor padrão `[]`.

## Descritor

A classe `Descritor` (arquivo `descritorEmpresa.ts`) tem o método `descrever(empresa)`, que imprime no terminal os atributos da empresa e de seus funcionários.

## Estrutura

```
RI5/
├── src/
│   ├── telefone.ts
│   ├── endereco.ts
│   ├── funcionario.ts
│   ├── empresa.ts
│   ├── descritorEmpresa.ts
│   └── index.ts          # código de teste (igual ao exemplo da atividade)
├── dist/                 # JavaScript gerado pelo compilador (tsc)
├── package.json
├── tsconfig.json
└── README.md
```

## Como executar

É preciso ter o [Node.js](https://nodejs.org) instalado.

```bash
cd RI5
npm install      # instala o TypeScript
npm run build    # compila src/*.ts para dist/*.js
npm start        # executa dist/index.js
```

Como a pasta `dist/` já está no repositório, também é possível rodar direto, sem compilar:

```bash
node dist/index.js
```

## Saída

```
Razão social: ABC LTDA
Nome fantasia:Mercado online
cnpj: 999-999-999-999-99
Endereco
Rua: Av. Paulista Bairro: Jardim Paulista Cidade: São Paulo numero: 123

funcionários:
Nome: Tony Stark
matricula: 123456789
cpf: 999.999.999-99
Rua: Av. Paulista Bairro: Jardim Paulista Cidade: São Paulo numero: 123
```
