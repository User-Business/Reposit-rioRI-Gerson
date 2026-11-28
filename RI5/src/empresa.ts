import Endereco from "./endereco";
import Funcionario from "./funcionario";
import Telefone from "./telefone";

// Classe Empresa (conforme o diagrama UML)
// Uma empresa tem 0..* funcionários, 0..* telefones e 0..1 endereço.
export default class Empresa {
    public razaoSocial: string;
    public nomeFantasia: string;
    public cnpj: string;
    public endereco: Endereco;
    public funcionarios: Funcionario[];
    public telefones: Telefone[];

    // A ordem dos parâmetros segue o diagrama UML. O parâmetro "telefones"
    // aparece no diagrama como associação (0..*) e no código de exemplo como
    // último argumento; por isso ele é o último e tem valor padrão [].
    constructor(
        funcionarios: Funcionario[],
        endereco: Endereco,
        razaoSocial: string,
        nomeFantasia: string,
        cnpj: string,
        telefones: Telefone[] = []
    ) {
        this.funcionarios = funcionarios;
        this.endereco = endereco;
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.cnpj = cnpj;
        this.telefones = telefones;
    }
}
