# RI3 – Construindo objetos: Cadastro de clientes

Script em JavaScript que usa **classes** para criar objetos dos tipos **Empresa**, **Cliente**, **Telefone** e **Endereco**, com atributos privados, métodos get e métodos de caixa alta/baixa.

## Classes

| Classe | Construtor | Atributo privado |
|---|---|---|
| `Telefone` | `(ddd, numero)` | nenhum |
| `Endereco` | `(estado, cidade, rua, numero)` | nenhum |
| `Cliente` | `(nome, cpf, endereco)` | `#cpf` |
| `Empresa` | `(razaoSocial, nomeFantasia, cnpj, endereco)` | `#cnpj` |

- O **cpf** do cliente e o **cnpj** da empresa são privados (`#`) e têm apenas o método **get** (`cliente.cpf`, `empresa.cnpj`). Como não existe set, eles não mudam depois que o objeto é criado.
- `Cliente.telefones`, `Empresa.telefones` e `Empresa.clientes` são do tipo `Set`. Eles podem crescer ou diminuir com `adicionarTelefone()`, `removerTelefone()`, `adicionarCliente()` e `removerCliente()`.

## Parte 1

- Cada classe tem seu **constructor**.
- Os atributos privados têm **get**.
- **Todos os atributos** têm métodos de caixa alta e caixa baixa: `<atributo>CaixaAlta()` e `<atributo>CaixaBaixa()`, por exemplo `nomeCaixaAlta()`, `cpfCaixaBaixa()` e `razaoSocialCaixaAlta()`. Para atributos que são objetos ou conjuntos (endereço, telefones, clientes), o método devolve o texto deles em caixa alta/baixa.

## Parte 2 – Testes

- Uma empresa (ABC LTDA / Mercado Online), com endereço e dois telefones.
- Cinco clientes (João, Gabriel, Barbara, Márcia e Rafael), cada um com seu endereço e dois telefones, colocados no conjunto `clientes` da empresa.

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

Depois disso, o script também testa os gets dos atributos privados (e mostra que eles não podem ser alterados), os métodos de caixa alta/baixa e a inclusão e remoção de telefones.

## Como executar

É preciso ter o [Node.js](https://nodejs.org) instalado (versão 14.6 ou superior, por causa dos atributos e métodos privados `#`).

```bash
cd RI3
node index.js
```
