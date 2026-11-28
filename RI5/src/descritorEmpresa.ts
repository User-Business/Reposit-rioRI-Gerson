import Empresa from "./empresa";
import Endereco from "./endereco";
import Funcionario from "./funcionario";

// Classe responsável por imprimir no terminal os atributos de uma empresa
export default class Descritor {
    public descrever(empresa: Empresa): void {
        console.log("Razão social: " + empresa.razaoSocial);
        console.log("Nome fantasia:" + empresa.nomeFantasia);
        console.log("cnpj: " + empresa.cnpj);
        console.log("Endereco");
        console.log(this.descreverEndereco(empresa.endereco));
        console.log("");
        console.log("funcionários:");

        for (let i = 0; i < empresa.funcionarios.length; i++) {
            if (i > 0) {
                console.log("");
            }
            this.descreverFuncionario(empresa.funcionarios[i]);
        }
    }

    private descreverFuncionario(funcionario: Funcionario): void {
        console.log("Nome: " + funcionario.nome);
        console.log("matricula: " + funcionario.matricula);
        console.log("cpf: " + funcionario.cpf);
        console.log(this.descreverEndereco(funcionario.endereco));
    }

    private descreverEndereco(endereco: Endereco): string {
        return "Rua: " + endereco.rua
            + " Bairro: " + endereco.bairro
            + " Cidade: " + endereco.cidade
            + " numero: " + endereco.numero;
    }
}
