# RI2 – Construindo objetos: Listagem de clientes

Script em JavaScript que cria objetos dos tipos **Cliente**, **TelefoneCelular** e **Endereco** usando funções construtoras, com métodos de acesso (get/set), métodos de caixa alta/baixa e uma função para ordenar clientes por nome.

## Parte 1

- **Funções construtoras** para cada tipo de objeto:
  - `TelefoneCelular(ddd, numero)`
  - `Endereco(estado, cidade, rua, numero)`
  - `Cliente(nome, telefoneCelular, email, endereco)`
- **Get e set para cada atributo**, criados dentro da própria função construtora com `Object.defineProperty`. Os valores ficam guardados em variáveis internas (ex: `_nome`) e só são acessados pelos métodos get/set. Os setters validam o valor recebido (DDD com 2 dígitos, e-mail válido, telefone e endereço sendo objetos do tipo correto etc.).
- **Caixa alta e caixa baixa para cada atributo**: métodos `<atributo>CaixaAlta()` e `<atributo>CaixaBaixa()`, por exemplo `nomeCaixaAlta()`, `cidadeCaixaBaixa()`, `dddCaixaAlta()`.
- **Get `descricao`**, que devolve a saída formatada:

```
---------------
Informações do Cliente:
Carlos Conrado Heinz
---------------
---------------
Telefone:
DDD: 11
Número: 999999999
---------------
Endereço:
Rua: Av. Paulista
Número: 987
Cidade: São Paulo
Estado: SP
---------------
```

Teste usado (igual ao da atividade):

```js
let telefone = new TelefoneCelular('11', '999999999')
let endereco = new Endereco('SP', 'São Paulo', 'Av. Paulista', '987')
let cliente = new Cliente('Carlos Conrado Heinz', telefone, 'carlos.conrado@app.com', endereco)

console.log(cliente.descricao)
```

## Parte 2

- `ordenarClientesPorNome(clientes)`: recebe um Array de clientes e devolve **outro Array** com os mesmos clientes em ordem alfabética pelo nome. O Array original não é alterado. A comparação usa `localeCompare` em pt-BR, então acentos e maiúsculas/minúsculas não atrapalham a ordem (ex: "ana", "Bruno", "Élcio").
- `ordenarClientesPorNomeDecrescente(clientes)`: a mesma coisa, de Z para A.
- As duas funções verificam se receberam um Array e se todos os itens são do tipo `Cliente`.

## Testes do script

Ao executar, o script mostra:

1. a saída formatada do cliente do exemplo;
2. o uso dos métodos get e set;
3. os métodos de caixa alta e caixa baixa;
4. o tratamento de valores inválidos (robustez);
5. a ordenação de um Array de clientes por nome.

## Como executar

É preciso ter o [Node.js](https://nodejs.org) instalado.

```bash
cd RI2
node index.js
```
