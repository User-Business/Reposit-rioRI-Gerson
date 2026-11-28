// =====================================================================
// RI4 - Módulo de teste
// Importa (ES6) as classes criadas no módulo cadastro.js
// =====================================================================

import { Telefone, Endereco, Cliente, Empresa } from "./cadastro.js"

// =====================================================================
// TESTES (Parte 2)
// =====================================================================

// ---- Empresa com endereço e dois telefones ----
const enderecoEmpresa = new Endereco("SP", "São José dos Campos", "Av Cassiano Ricardo", "1000")
const empresa = new Empresa("ABC LTDA", "Mercado Online", "12.345.678/0001-90", enderecoEmpresa)
empresa.adicionarTelefone(new Telefone("12", "39001000"))
empresa.adicionarTelefone(new Telefone("12", "39002000"))

// ---- Cinco clientes, cada um com endereço e dois telefones ----
const joao = new Cliente("João", "111.111.111-11",
    new Endereco("SP", "São José dos Campos", "Av Andrômeda", "987"))
joao.adicionarTelefone(new Telefone("12", "999999999"))
joao.adicionarTelefone(new Telefone("12", "39999999"))

const gabriel = new Cliente("Gabriel", "222.222.222-22",
    new Endereco("SP", "São José dos Campos", "Av Andrômeda", "412"))
gabriel.adicionarTelefone(new Telefone("12", "988888888"))
gabriel.adicionarTelefone(new Telefone("12", "38888888"))

const barbara = new Cliente("Barbara", "333.333.333-33",
    new Endereco("SP", "São José dos Campos", "Av São João", "789"))
barbara.adicionarTelefone(new Telefone("12", "977777777"))
barbara.adicionarTelefone(new Telefone("12", "37777777"))

const marcia = new Cliente("Márcia", "444.444.444-44",
    new Endereco("SP", "São José dos Campos", "Av Andrômeda", "452"))
marcia.adicionarTelefone(new Telefone("12", "966666666"))
marcia.adicionarTelefone(new Telefone("12", "36666666"))

const rafael = new Cliente("Rafael", "555.555.555-55",
    new Endereco("SP", "Jacareí", "Rua XV de Novembro", "150"))
rafael.adicionarTelefone(new Telefone("12", "955555555"))
rafael.adicionarTelefone(new Telefone("12", "35555555"))

// ---- Clientes colocados no conjunto de clientes da empresa ----
empresa.adicionarCliente(joao)
empresa.adicionarCliente(gabriel)
empresa.adicionarCliente(barbara)
empresa.adicionarCliente(marcia)
empresa.adicionarCliente(rafael)

// =====================================================================
// Parte 3: descrição da empresa e de seus clientes
// =====================================================================
console.log("========== DETALHE DA EMPRESA ==========\n")
console.log(empresa.detalhe())

// =====================================================================
// Testes extras: get dos atributos privados
// =====================================================================
console.log("========== ATRIBUTOS PRIVADOS (get) ==========\n")

console.log("CNPJ da empresa: " + empresa.cnpj)
console.log("CPF do João: " + joao.cpf)

// Tentando alterar os atributos privados: não funciona, pois só existe get.
// Módulos ES6 rodam em modo estrito, então a tentativa gera um TypeError.
console.log("\nTentando alterar com empresa.cnpj = ... e joao.cpf = ...")
try {
    empresa.cnpj = "00.000.000/0000-00"
} catch (erro) {
    console.log("Erro ao alterar o CNPJ -> " + erro.message)
}
try {
    joao.cpf = "000.000.000-00"
} catch (erro) {
    console.log("Erro ao alterar o CPF -> " + erro.message)
}
console.log("CNPJ da empresa continua: " + empresa.cnpj)
console.log("CPF do João continua: " + joao.cpf)

// Acesso direto ao campo privado (#cpf) fora da classe gera erro de sintaxe,
// por isso o valor só pode ser lido pelo get.
console.log("O objeto não expõe o cpf como propriedade comum: "
    + JSON.stringify(Object.keys(joao)))

// =====================================================================
// Testes extras: caixa alta e caixa baixa
// =====================================================================
console.log("\n========== CAIXA ALTA E CAIXA BAIXA ==========\n")

console.log("Empresa")
console.log("  Razão social (alta/baixa): " + empresa.razaoSocialCaixaAlta() + " / " + empresa.razaoSocialCaixaBaixa())
console.log("  Nome fantasia (alta/baixa): " + empresa.nomeFantasiaCaixaAlta() + " / " + empresa.nomeFantasiaCaixaBaixa())
console.log("  CNPJ (alta/baixa): " + empresa.cnpjCaixaAlta() + " / " + empresa.cnpjCaixaBaixa())
console.log("  Endereço (alta): " + empresa.enderecoCaixaAlta())
console.log("  Endereço (baixa): " + empresa.enderecoCaixaBaixa())
console.log("  Telefones (alta):\n" + empresa.telefonesCaixaAlta())
console.log("  Clientes (alta): " + empresa.clientesCaixaAlta())
console.log("  Clientes (baixa): " + empresa.clientesCaixaBaixa())

console.log("\nCliente Márcia")
console.log("  Nome (alta/baixa): " + marcia.nomeCaixaAlta() + " / " + marcia.nomeCaixaBaixa())
console.log("  CPF (alta/baixa): " + marcia.cpfCaixaAlta() + " / " + marcia.cpfCaixaBaixa())
console.log("  Endereço (alta): " + marcia.enderecoCaixaAlta())
console.log("  Endereço (baixa): " + marcia.enderecoCaixaBaixa())
console.log("  Telefones (baixa):\n" + marcia.telefonesCaixaBaixa())

console.log("\nEndereço da Barbara")
console.log("  Estado (alta/baixa): " + barbara.endereco.estadoCaixaAlta() + " / " + barbara.endereco.estadoCaixaBaixa())
console.log("  Cidade (alta/baixa): " + barbara.endereco.cidadeCaixaAlta() + " / " + barbara.endereco.cidadeCaixaBaixa())
console.log("  Rua (alta/baixa): " + barbara.endereco.ruaCaixaAlta() + " / " + barbara.endereco.ruaCaixaBaixa())
console.log("  Número (alta/baixa): " + barbara.endereco.numeroCaixaAlta() + " / " + barbara.endereco.numeroCaixaBaixa())

const primeiroTelefoneGabriel = gabriel.telefones.values().next().value
console.log("\nTelefone do Gabriel")
console.log("  DDD (alta/baixa): " + primeiroTelefoneGabriel.dddCaixaAlta() + " / " + primeiroTelefoneGabriel.dddCaixaBaixa())
console.log("  Número (alta/baixa): " + primeiroTelefoneGabriel.numeroCaixaAlta() + " / " + primeiroTelefoneGabriel.numeroCaixaBaixa())

// =====================================================================
// Testes extras: lista de telefones pode crescer ou diminuir
// =====================================================================
console.log("\n========== TELEFONES: CRESCER E DIMINUIR ==========\n")

const telefoneExtra = new Telefone("11", "912345678")
console.log("Telefones do Rafael: " + rafael.telefones.size)
rafael.adicionarTelefone(telefoneExtra)
console.log("Após adicionar um telefone: " + rafael.telefones.size)
console.log(rafael.descricao())
rafael.removerTelefone(telefoneExtra)
console.log("Após remover o telefone: " + rafael.telefones.size)
console.log(rafael.descricao())
