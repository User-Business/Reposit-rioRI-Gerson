# RI1 – Vingadores x Thanos

Projeto em JavaScript que cria objetos representando os personagens do universo Marvel (os Vingadores e o seu principal rival, Thanos) e compara os atributos de cada um.

## O que o projeto faz

- Cria um objeto para cada personagem, seguindo o modelo pedido na atividade (`nome`, `codinome`, `armaPrincipal`, `armaSecundaria`, `velocidade`, `forca`, `resistencia` e o método `descricao()`).
- Coloca todos os personagens em um **Array**.
- Usa estruturas de repetição (`for`) para percorrer o Array e comparar cada personagem com todos os outros.
- Em cada comparação:
  - imprime a descrição dos dois personagens;
  - mostra quem **vence** em cada atributo numérico (força, velocidade e resistência), ou se houve empate;
  - mostra o vencedor do confronto.
- Ao final, imprime um ranking com o total de atributos vencidos por cada personagem.

## Personagens

| Personagem | Nome | Força | Velocidade | Resistência |
|---|---|---|---|---|
| Capitão América | Steve Rogers | 75 | 85 | 80 |
| Homem de Ferro | Tony Stark | 85 | 90 | 85 |
| Thor | Thor Odinson | 95 | 92 | 95 |
| Hulk | Bruce Banner | 99 | 70 | 98 |
| Viúva Negra | Natasha Romanoff | 45 | 80 | 60 |
| Gavião Arqueiro | Clint Barton | 45 | 75 | 55 |
| Homem-Aranha | Peter Parker | 70 | 88 | 70 |
| Pantera Negra | T'Challa | 70 | 85 | 85 |
| Doutor Estranho | Stephen Strange | 50 | 70 | 65 |
| Capitã Marvel | Carol Danvers | 92 | 97 | 94 |
| Feiticeira Escarlate | Wanda Maximoff | 60 | 70 | 65 |
| Visão | Visão | 85 | 85 | 88 |
| Falcão | Sam Wilson | 50 | 85 | 60 |
| Homem-Formiga | Scott Lang | 65 | 72 | 68 |
| **Thanos** (vilão) | Thanos, o Titã Louco | 100 | 80 | 100 |

## Estrutura

```
RI1/
├── personagens.js   # objetos dos personagens e o Array
├── index.js         # comparações e ranking
└── README.md
```

## Como executar

É preciso ter o [Node.js](https://nodejs.org) instalado.

```bash
cd RI1
node index.js
```
