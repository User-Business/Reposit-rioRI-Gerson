// Função de descrição compartilhada por todos os personagens.
// Usa "this" para acessar os atributos do objeto que a chamou.
function descricao() {
    return "Nome do personagem: " + this.nome + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma principal: " + this.armaPrincipal + "\n"
        + "Arma secundaria: " + this.armaSecundaria + "\n"
        + "Nível de força: " + this.forca + "\n"
        + "Nível de velocidade: " + this.velocidade + "\n"
        + "Nível de resistência: " + this.resistencia;
}

// ===================== VINGADORES =====================

const capitaoAmerica = {
    nome: "Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo americano",
    armaSecundaria: "",
    velocidade: 85, // considere de 0 a 100
    forca: 75,      // considere de 0 a 100
    resistencia: 80, // considere de 0 a 100
    descricao: descricao
};

const homemDeFerro = {
    nome: "Tony Stark",
    codinome: "Homem de Ferro",
    armaPrincipal: "Armadura Mark",
    armaSecundaria: "Raios repulsores",
    velocidade: 90,
    forca: 85,
    resistencia: 85,
    descricao: descricao
};

const thor = {
    nome: "Thor Odinson",
    codinome: "Thor",
    armaPrincipal: "Mjolnir",
    armaSecundaria: "Rompe-Tormentas",
    velocidade: 92,
    forca: 95,
    resistencia: 95,
    descricao: descricao
};

const hulk = {
    nome: "Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "Força bruta",
    armaSecundaria: "",
    velocidade: 70,
    forca: 99,
    resistencia: 98,
    descricao: descricao
};

const viuvaNegra = {
    nome: "Natasha Romanoff",
    codinome: "Viúva Negra",
    armaPrincipal: "Bastões elétricos",
    armaSecundaria: "Pistolas",
    velocidade: 80,
    forca: 45,
    resistencia: 60,
    descricao: descricao
};

const gaviaoArqueiro = {
    nome: "Clint Barton",
    codinome: "Gavião Arqueiro",
    armaPrincipal: "Arco",
    armaSecundaria: "Flechas especiais",
    velocidade: 75,
    forca: 45,
    resistencia: 55,
    descricao: descricao
};

const homemAranha = {
    nome: "Peter Parker",
    codinome: "Homem-Aranha",
    armaPrincipal: "Lançadores de teia",
    armaSecundaria: "Traje Aranha de Ferro",
    velocidade: 88,
    forca: 70,
    resistencia: 70,
    descricao: descricao
};

const panteraNegra = {
    nome: "T'Challa",
    codinome: "Pantera Negra",
    armaPrincipal: "Traje de vibranium",
    armaSecundaria: "Garras de vibranium",
    velocidade: 85,
    forca: 70,
    resistencia: 85,
    descricao: descricao
};

const doutorEstranho = {
    nome: "Stephen Strange",
    codinome: "Doutor Estranho",
    armaPrincipal: "Magia mística",
    armaSecundaria: "Olho de Agamotto",
    velocidade: 70,
    forca: 50,
    resistencia: 65,
    descricao: descricao
};

const capitaMarvel = {
    nome: "Carol Danvers",
    codinome: "Capitã Marvel",
    armaPrincipal: "Rajadas de energia cósmica",
    armaSecundaria: "",
    velocidade: 97,
    forca: 92,
    resistencia: 94,
    descricao: descricao
};

const feiticeiraEscarlate = {
    nome: "Wanda Maximoff",
    codinome: "Feiticeira Escarlate",
    armaPrincipal: "Magia do Caos",
    armaSecundaria: "Telecinese",
    velocidade: 70,
    forca: 60,
    resistencia: 65,
    descricao: descricao
};

const visao = {
    nome: "Visão",
    codinome: "Visão",
    armaPrincipal: "Joia da Mente",
    armaSecundaria: "Controle de densidade",
    velocidade: 85,
    forca: 85,
    resistencia: 88,
    descricao: descricao
};

const falcao = {
    nome: "Sam Wilson",
    codinome: "Falcão",
    armaPrincipal: "Asas mecânicas",
    armaSecundaria: "Drone Asa Vermelha",
    velocidade: 85,
    forca: 50,
    resistencia: 60,
    descricao: descricao
};

const homemFormiga = {
    nome: "Scott Lang",
    codinome: "Homem-Formiga",
    armaPrincipal: "Traje com partículas Pym",
    armaSecundaria: "Discos de encolhimento",
    velocidade: 72,
    forca: 65,
    resistencia: 68,
    descricao: descricao
};

// ===================== VILÃO =====================

const thanos = {
    nome: "Thanos, o Titã Louco",
    codinome: "Thanos",
    armaPrincipal: "Manopla do Infinito",
    armaSecundaria: "Espada de lâmina dupla",
    velocidade: 80,
    forca: 100,
    resistencia: 100,
    descricao: descricao
};

// Array com todos os personagens
const personagens = [
    capitaoAmerica,
    homemDeFerro,
    thor,
    hulk,
    viuvaNegra,
    gaviaoArqueiro,
    homemAranha,
    panteraNegra,
    doutorEstranho,
    capitaMarvel,
    feiticeiraEscarlate,
    visao,
    falcao,
    homemFormiga,
    thanos
];

module.exports = personagens;
