// =====================================================================
// RI2 - Construindo objetos: Listagem de clientes
// =====================================================================

const SEPARADOR = "---------------";

// ---------------------------------------------------------------------
// Funções auxiliares de validação (deixam o script mais robusto)
// ---------------------------------------------------------------------

function validarTexto(valor, campo) {
    if (typeof valor !== "string" || valor.trim() === "") {
        throw new Error("O campo '" + campo + "' deve ser um texto não vazio.");
    }
    return valor.trim();
}

function validarPadrao(valor, campo, padrao, mensagem) {
    const texto = validarTexto(String(valor), campo);
    if (!padrao.test(texto)) {
        throw new Error("Valor inválido para '" + campo + "': " + mensagem);
    }
    return texto;
}

// =====================================================================
// Função construtora: TelefoneCelular
// =====================================================================
function TelefoneCelular(ddd, numero) {
    // Valores "privados", acessíveis apenas pelos métodos get/set
    let _ddd;
    let _numero;

    // ---- ddd ----
    Object.defineProperty(this, "ddd", {
        get: function () {
            return _ddd;
        },
        set: function (valor) {
            _ddd = validarPadrao(valor, "ddd", /^\d{2}$/, "o DDD deve ter 2 dígitos.");
        },
        enumerable: true
    });
    this.dddCaixaAlta = function () {
        return _ddd.toUpperCase();
    };
    this.dddCaixaBaixa = function () {
        return _ddd.toLowerCase();
    };

    // ---- numero ----
    Object.defineProperty(this, "numero", {
        get: function () {
            return _numero;
        },
        set: function (valor) {
            _numero = validarPadrao(valor, "numero", /^\d{8,9}$/, "o número deve ter 8 ou 9 dígitos.");
        },
        enumerable: true
    });
    this.numeroCaixaAlta = function () {
        return _numero.toUpperCase();
    };
    this.numeroCaixaBaixa = function () {
        return _numero.toLowerCase();
    };

    // ---- descricao (somente get) ----
    Object.defineProperty(this, "descricao", {
        get: function () {
            return SEPARADOR + "\n"
                + "Telefone:\n"
                + "DDD: " + _ddd + "\n"
                + "Número: " + _numero;
        }
    });

    // Usa os setters para já validar os valores recebidos
    this.ddd = ddd;
    this.numero = numero;
}

// =====================================================================
// Função construtora: Endereco
// =====================================================================
function Endereco(estado, cidade, rua, numero) {
    let _estado;
    let _cidade;
    let _rua;
    let _numero;

    // ---- estado ----
    Object.defineProperty(this, "estado", {
        get: function () {
            return _estado;
        },
        set: function (valor) {
            _estado = validarPadrao(valor, "estado", /^[A-Za-z]{2}$/, "use a sigla do estado com 2 letras (ex: SP).");
        },
        enumerable: true
    });
    this.estadoCaixaAlta = function () {
        return _estado.toUpperCase();
    };
    this.estadoCaixaBaixa = function () {
        return _estado.toLowerCase();
    };

    // ---- cidade ----
    Object.defineProperty(this, "cidade", {
        get: function () {
            return _cidade;
        },
        set: function (valor) {
            _cidade = validarTexto(valor, "cidade");
        },
        enumerable: true
    });
    this.cidadeCaixaAlta = function () {
        return _cidade.toUpperCase();
    };
    this.cidadeCaixaBaixa = function () {
        return _cidade.toLowerCase();
    };

    // ---- rua ----
    Object.defineProperty(this, "rua", {
        get: function () {
            return _rua;
        },
        set: function (valor) {
            _rua = validarTexto(valor, "rua");
        },
        enumerable: true
    });
    this.ruaCaixaAlta = function () {
        return _rua.toUpperCase();
    };
    this.ruaCaixaBaixa = function () {
        return _rua.toLowerCase();
    };

    // ---- numero ----
    Object.defineProperty(this, "numero", {
        get: function () {
            return _numero;
        },
        set: function (valor) {
            _numero = validarTexto(String(valor), "numero");
        },
        enumerable: true
    });
    this.numeroCaixaAlta = function () {
        return _numero.toUpperCase();
    };
    this.numeroCaixaBaixa = function () {
        return _numero.toLowerCase();
    };

    // ---- descricao (somente get) ----
    Object.defineProperty(this, "descricao", {
        get: function () {
            return SEPARADOR + "\n"
                + "Endereço:\n"
                + "Rua: " + _rua + "\n"
                + "Número: " + _numero + "\n"
                + "Cidade: " + _cidade + "\n"
                + "Estado: " + _estado + "\n"
                + SEPARADOR;
        }
    });

    this.estado = estado;
    this.cidade = cidade;
    this.rua = rua;
    this.numero = numero;
}

// =====================================================================
// Função construtora: Cliente
// =====================================================================
function Cliente(nome, telefoneCelular, email, endereco) {
    let _nome;
    let _telefoneCelular;
    let _email;
    let _endereco;

    // ---- nome ----
    Object.defineProperty(this, "nome", {
        get: function () {
            return _nome;
        },
        set: function (valor) {
            _nome = validarTexto(valor, "nome");
        },
        enumerable: true
    });
    this.nomeCaixaAlta = function () {
        return _nome.toUpperCase();
    };
    this.nomeCaixaBaixa = function () {
        return _nome.toLowerCase();
    };

    // ---- telefoneCelular ----
    Object.defineProperty(this, "telefoneCelular", {
        get: function () {
            return _telefoneCelular;
        },
        set: function (valor) {
            if (!(valor instanceof TelefoneCelular)) {
                throw new Error("O campo 'telefoneCelular' deve ser um objeto TelefoneCelular.");
            }
            _telefoneCelular = valor;
        },
        enumerable: true
    });
    this.telefoneCelularCaixaAlta = function () {
        return _telefoneCelular.descricao.toUpperCase();
    };
    this.telefoneCelularCaixaBaixa = function () {
        return _telefoneCelular.descricao.toLowerCase();
    };

    // ---- email ----
    Object.defineProperty(this, "email", {
        get: function () {
            return _email;
        },
        set: function (valor) {
            _email = validarPadrao(valor, "email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "informe um e-mail válido.");
        },
        enumerable: true
    });
    this.emailCaixaAlta = function () {
        return _email.toUpperCase();
    };
    this.emailCaixaBaixa = function () {
        return _email.toLowerCase();
    };

    // ---- endereco ----
    Object.defineProperty(this, "endereco", {
        get: function () {
            return _endereco;
        },
        set: function (valor) {
            if (!(valor instanceof Endereco)) {
                throw new Error("O campo 'endereco' deve ser um objeto Endereco.");
            }
            _endereco = valor;
        },
        enumerable: true
    });
    this.enderecoCaixaAlta = function () {
        return _endereco.descricao.toUpperCase();
    };
    this.enderecoCaixaBaixa = function () {
        return _endereco.descricao.toLowerCase();
    };

    // ---- descricao (somente get): saída formatada ----
    Object.defineProperty(this, "descricao", {
        get: function () {
            return SEPARADOR + "\n"
                + "Informações do Cliente:\n"
                + _nome + "\n"
                + SEPARADOR + "\n"
                + _telefoneCelular.descricao + "\n"
                + _endereco.descricao;
        }
    });

    this.nome = nome;
    this.telefoneCelular = telefoneCelular;
    this.email = email;
    this.endereco = endereco;
}

// =====================================================================
// Parte 2 - Ordenação de clientes por nome
// =====================================================================

function validarArrayDeClientes(clientes) {
    if (!Array.isArray(clientes)) {
        throw new TypeError("É necessário informar um Array de clientes.");
    }
    for (let i = 0; i < clientes.length; i++) {
        if (!(clientes[i] instanceof Cliente)) {
            throw new TypeError("O item na posição " + i + " não é um Cliente.");
        }
    }
}

// Recebe um Array de clientes e devolve OUTRO Array com os mesmos
// clientes ordenados alfabeticamente pelo nome (A -> Z).
// O Array original não é alterado.
function ordenarClientesPorNome(clientes) {
    validarArrayDeClientes(clientes);

    const ordenados = clientes.slice(); // cópia do Array original
    ordenados.sort(function (a, b) {
        // localeCompare respeita acentos e ignora maiúsculas/minúsculas
        return a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" });
    });
    return ordenados;
}

// Mesma ideia, mas em ordem decrescente (Z -> A).
function ordenarClientesPorNomeDecrescente(clientes) {
    return ordenarClientesPorNome(clientes).reverse();
}

// =====================================================================
// TESTES
// =====================================================================

console.log("========== TESTE 1: saída formatada ==========\n");

let telefone = new TelefoneCelular('11', '999999999');
let endereco = new Endereco('SP', 'São Paulo', 'Av. Paulista', '987');
let cliente = new Cliente('Carlos Conrado Heinz', telefone, 'carlos.conrado@app.com', endereco);

console.log(cliente.descricao);

console.log("\n========== TESTE 2: métodos get e set ==========\n");

console.log("Nome (get): " + cliente.nome);
console.log("E-mail (get): " + cliente.email);
console.log("DDD (get): " + cliente.telefoneCelular.ddd);
console.log("Cidade (get): " + cliente.endereco.cidade);

cliente.email = "carlos.heinz@app.com";
cliente.telefoneCelular.numero = "988887777";
cliente.endereco.numero = "1000";

console.log("\nApós usar os setters:");
console.log("E-mail (set): " + cliente.email);
console.log("Número do telefone (set): " + cliente.telefoneCelular.numero);
console.log("Número do endereço (set): " + cliente.endereco.numero);

console.log("\n========== TESTE 3: caixa alta e caixa baixa ==========\n");

console.log("Nome em caixa alta: " + cliente.nomeCaixaAlta());
console.log("Nome em caixa baixa: " + cliente.nomeCaixaBaixa());
console.log("E-mail em caixa alta: " + cliente.emailCaixaAlta());
console.log("E-mail em caixa baixa: " + cliente.emailCaixaBaixa());
console.log("Rua em caixa alta: " + cliente.endereco.ruaCaixaAlta());
console.log("Rua em caixa baixa: " + cliente.endereco.ruaCaixaBaixa());
console.log("Cidade em caixa alta: " + cliente.endereco.cidadeCaixaAlta());
console.log("Cidade em caixa baixa: " + cliente.endereco.cidadeCaixaBaixa());
console.log("Estado em caixa alta: " + cliente.endereco.estadoCaixaAlta());
console.log("Estado em caixa baixa: " + cliente.endereco.estadoCaixaBaixa());
console.log("DDD em caixa alta: " + cliente.telefoneCelular.dddCaixaAlta());
console.log("Número do telefone em caixa baixa: " + cliente.telefoneCelular.numeroCaixaBaixa());
console.log("Endereço completo em caixa alta:\n" + cliente.enderecoCaixaAlta());

console.log("\n========== TESTE 4: robustez (valores inválidos) ==========\n");

const testesInvalidos = [
    function () { return new TelefoneCelular('1', '999999999'); },
    function () { return new TelefoneCelular('11', 'abc'); },
    function () { return new Endereco('São Paulo', 'São Paulo', 'Av. Paulista', '987'); },
    function () { return new Cliente('', telefone, 'teste@app.com', endereco); },
    function () { return new Cliente('Fulano', '11999999999', 'teste@app.com', endereco); },
    function () { cliente.email = "email-invalido"; },
    function () { return ordenarClientesPorNome("não é um array"); },
    function () { return ordenarClientesPorNome([cliente, { nome: "Objeto qualquer" }]); }
];

for (let i = 0; i < testesInvalidos.length; i++) {
    try {
        testesInvalidos[i]();
        console.log("Teste " + (i + 1) + ": nenhum erro (inesperado)");
    } catch (erro) {
        console.log("Teste " + (i + 1) + ": erro capturado -> " + erro.message);
    }
}
console.log("\nE-mail do cliente continua válido: " + cliente.email);

console.log("\n========== TESTE 5: ordenação de clientes por nome ==========\n");

const clientes = [
    cliente,
    new Cliente('Mariana Souza',
        new TelefoneCelular('21', '988776655'),
        'mariana.souza@app.com',
        new Endereco('RJ', 'Rio de Janeiro', 'Rua das Laranjeiras', '120')),
    new Cliente('ana Beatriz Lima',
        new TelefoneCelular('31', '977665544'),
        'ana.lima@app.com',
        new Endereco('MG', 'Belo Horizonte', 'Av. Afonso Pena', '1500')),
    new Cliente('Élcio Ramos',
        new TelefoneCelular('41', '966554433'),
        'elcio.ramos@app.com',
        new Endereco('PR', 'Curitiba', 'Rua XV de Novembro', '45')),
    new Cliente('Bruno Ferreira',
        new TelefoneCelular('51', '955443322'),
        'bruno.ferreira@app.com',
        new Endereco('RS', 'Porto Alegre', 'Av. Ipiranga', '800')),
    new Cliente('Zuleica Matos',
        new TelefoneCelular('71', '944332211'),
        'zuleica.matos@app.com',
        new Endereco('BA', 'Salvador', 'Av. Sete de Setembro', '77'))
];

function imprimirNomes(titulo, lista) {
    console.log(titulo);
    for (let i = 0; i < lista.length; i++) {
        console.log("  " + (i + 1) + ". " + lista[i].nome);
    }
    console.log("");
}

imprimirNomes("Array original:", clientes);

const clientesOrdenados = ordenarClientesPorNome(clientes);
imprimirNomes("Array ordenado (A -> Z):", clientesOrdenados);

imprimirNomes("Array ordenado (Z -> A):", ordenarClientesPorNomeDecrescente(clientes));

imprimirNomes("Array original continua igual:", clientes);

console.log("Descrição de todos os clientes ordenados:\n");
for (let i = 0; i < clientesOrdenados.length; i++) {
    console.log(clientesOrdenados[i].descricao);
    console.log("");
}
