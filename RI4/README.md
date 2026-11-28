# RI4 – Construindo módulos: Cadastro de clientes

Módulo **ES6** que cria objetos dos tipos **Empresa**, **Cliente**, **Telefone** e **Endereco**, e um segundo módulo de teste que importa essas classes com `import`.

## Arquivos

```
RI4/
├── cadastro.js    # módulo ES6: exporta Telefone, Endereco, Cliente e Empresa
├── teste.js       # módulo de teste: importa as classes, cria a empresa e os clientes
├── package.json   # "type": "module" -> habilita import/export no Node.js
└── README.md
```

## Parte 1 – O módulo (`cadastro.js`)

- É um módulo **ES6**: as classes são exportadas com `export class ...`.
- Cada classe tem seu **constructor**:

| Classe | Construtor | Atributo privado |
|---|---|---|
| `Telefone` | `(ddd, numero)` | nenhum |
| `Endereco` | `(estado, cidade, rua, numero)` | nenhum |
| `Cliente` | `(nome, cpf, endereco)` | `#cpf` |
| `Empresa` | `(razaoSocial, nomeFantasia, cnpj, endereco)` | `#cnpj` |

- Os atributos privados têm **get** (`cliente.cpf`, `empresa.cnpj`). Como não existe set, eles não mudam depois que o objeto é criado.
- **Todos os atributos** têm métodos de caixa alta e caixa baixa, como `nomeCaixaAlta()`, `cpfCaixaBaixa()` e `razaoSocialCaixaAlta()`.
- `telefones` (do cliente e da empresa) e `clientes` (da empresa) são `Set`. Eles podem crescer ou diminuir com `adicionarTelefone()`, `removerTelefone()`, `adicionarCliente()` e `removerCliente()`.
- O módulo está disponível no GitHub, neste repositório.

## Parte 2 – O módulo de teste (`teste.js`)

Importa as classes com importação ES6:

```js
import { Telefone, Endereco, Cliente, Empresa } from "./cadastro.js"
```

E cria:

- uma empresa (ABC LTDA / Mercado Online) com endereço e dois telefones;
- cinco clientes (João, Gabriel, Barbara, Márcia e Rafael), cada um com seu endereço e dois telefones, colocados no conjunto `clientes` da empresa.

## Parte 3 – `empresa.detalhe()`

```js
console.log(empresa.detalhe())
```

Saída:

```
Razão Social: ABC LTDA
Nome fantasia: Mercado Online
-----------------
Nome: João
Estado: SP cidade: São José dos Campos rua: Av Andrômeda numero: 987
ddd: 12 numero: 999999999
ddd: 12 numero: 39999999

Nome: Gabriel
Estado: SP cidade: São José dos Campos rua: Av Andrômeda numero: 412
ddd: 12 numero: 988888888
ddd: 12 numero: 38888888
...
```

Depois disso, o teste também mostra:

- os gets dos atributos privados e o erro ao tentar alterá-los;
- os métodos de caixa alta e caixa baixa;
- a inclusão e a remoção de telefones.

## Como executar

É preciso ter o [Node.js](https://nodejs.org) instalado (versão 14.6 ou superior).

```bash
cd RI4
node teste.js
```

ou

```bash
cd RI4
npm start
```
