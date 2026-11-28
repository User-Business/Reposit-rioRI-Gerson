// =====================================================================
// RI4 - Módulo ES6: Cadastro de clientes
// Exporta as classes Telefone, Endereco, Cliente e Empresa
// =====================================================================

// =====================================================================
// Classe Telefone (sem atributos privados)
// =====================================================================
export class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }

    // ---- ddd ----
    dddCaixaAlta() {
        return String(this.ddd).toUpperCase()
    }
    dddCaixaBaixa() {
        return String(this.ddd).toLowerCase()
    }

    // ---- numero ----
    numeroCaixaAlta() {
        return String(this.numero).toUpperCase()
    }
    numeroCaixaBaixa() {
        return String(this.numero).toLowerCase()
    }

    // Texto usado na descrição da empresa
    descricao() {
        return "ddd: " + this.ddd + " numero: " + this.numero
    }
}

// =====================================================================
// Classe Endereco (sem atributos privados)
// =====================================================================
export class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    // ---- estado ----
    estadoCaixaAlta() {
        return String(this.estado).toUpperCase()
    }
    estadoCaixaBaixa() {
        return String(this.estado).toLowerCase()
    }

    // ---- cidade ----
    cidadeCaixaAlta() {
        return String(this.cidade).toUpperCase()
    }
    cidadeCaixaBaixa() {
        return String(this.cidade).toLowerCase()
    }

    // ---- rua ----
    ruaCaixaAlta() {
        return String(this.rua).toUpperCase()
    }
    ruaCaixaBaixa() {
        return String(this.rua).toLowerCase()
    }

    // ---- numero ----
    numeroCaixaAlta() {
        return String(this.numero).toUpperCase()
    }
    numeroCaixaBaixa() {
        return String(this.numero).toLowerCase()
    }

    // Texto usado na descrição da empresa
    descricao() {
        return "Estado: " + this.estado
            + " cidade: " + this.cidade
            + " rua: " + this.rua
            + " numero: " + this.numero
    }
}

// Função auxiliar: transforma um Set de telefones em texto (um por linha).
// Ela NÃO é exportada, então só pode ser usada dentro deste módulo.
function telefonesEmTexto(telefones) {
    const linhas = []
    for (const telefone of telefones) {
        linhas.push(telefone.descricao())
    }
    return linhas.join("\n")
}

// =====================================================================
// Classe Cliente (cpf privado)
// =====================================================================
export class Cliente {
    #cpf

    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    // ---- get do atributo privado (não existe set: o cpf não pode mudar) ----
    get cpf() {
        return this.#cpf
    }

    // ---- lista de telefones: pode crescer ou diminuir ----
    adicionarTelefone(telefone) {
        this.telefones.add(telefone)
    }
    removerTelefone(telefone) {
        return this.telefones.delete(telefone)
    }

    // ---- nome ----
    nomeCaixaAlta() {
        return this.nome.toUpperCase()
    }
    nomeCaixaBaixa() {
        return this.nome.toLowerCase()
    }

    // ---- cpf ----
    cpfCaixaAlta() {
        return String(this.#cpf).toUpperCase()
    }
    cpfCaixaBaixa() {
        return String(this.#cpf).toLowerCase()
    }

    // ---- endereco ----
    enderecoCaixaAlta() {
        return this.endereco.descricao().toUpperCase()
    }
    enderecoCaixaBaixa() {
        return this.endereco.descricao().toLowerCase()
    }

    // ---- telefones ----
    telefonesCaixaAlta() {
        return telefonesEmTexto(this.telefones).toUpperCase()
    }
    telefonesCaixaBaixa() {
        return telefonesEmTexto(this.telefones).toLowerCase()
    }

    // Texto usado na descrição da empresa
    descricao() {
        return "Nome: " + this.nome + "\n"
            + this.endereco.descricao() + "\n"
            + telefonesEmTexto(this.telefones)
    }
}

// =====================================================================
// Classe Empresa (cnpj privado)
// =====================================================================
export class Empresa {
    #cnpj

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    // ---- get do atributo privado (não existe set: o cnpj não pode mudar) ----
    get cnpj() {
        return this.#cnpj
    }

    // ---- conjuntos de clientes e telefones ----
    adicionarCliente(cliente) {
        this.clientes.add(cliente)
    }
    removerCliente(cliente) {
        return this.clientes.delete(cliente)
    }
    adicionarTelefone(telefone) {
        this.telefones.add(telefone)
    }
    removerTelefone(telefone) {
        return this.telefones.delete(telefone)
    }

    // ---- razaoSocial ----
    razaoSocialCaixaAlta() {
        return this.razaoSocial.toUpperCase()
    }
    razaoSocialCaixaBaixa() {
        return this.razaoSocial.toLowerCase()
    }

    // ---- nomeFantasia ----
    nomeFantasiaCaixaAlta() {
        return this.nomeFantasia.toUpperCase()
    }
    nomeFantasiaCaixaBaixa() {
        return this.nomeFantasia.toLowerCase()
    }

    // ---- cnpj ----
    cnpjCaixaAlta() {
        return String(this.#cnpj).toUpperCase()
    }
    cnpjCaixaBaixa() {
        return String(this.#cnpj).toLowerCase()
    }

    // ---- endereco ----
    enderecoCaixaAlta() {
        return this.endereco.descricao().toUpperCase()
    }
    enderecoCaixaBaixa() {
        return this.endereco.descricao().toLowerCase()
    }

    // ---- telefones ----
    telefonesCaixaAlta() {
        return telefonesEmTexto(this.telefones).toUpperCase()
    }
    telefonesCaixaBaixa() {
        return telefonesEmTexto(this.telefones).toLowerCase()
    }

    // ---- clientes ----
    clientesCaixaAlta() {
        return this.#nomesDosClientes().toUpperCase()
    }
    clientesCaixaBaixa() {
        return this.#nomesDosClientes().toLowerCase()
    }
    #nomesDosClientes() {
        const nomes = []
        for (const cliente of this.clientes) {
            nomes.push(cliente.nome)
        }
        return nomes.join(", ")
    }

    // ---- Parte 3: descrição da empresa e de seus clientes ----
    detalhe() {
        let texto = "Razão Social: " + this.razaoSocial + "\n"
            + "Nome fantasia: " + this.nomeFantasia + "\n"
            + "-----------------\n"

        for (const cliente of this.clientes) {
            texto += cliente.descricao() + "\n\n"
        }

        return texto
    }
}

