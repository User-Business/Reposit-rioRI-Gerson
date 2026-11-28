// Classe abstrata: define o "contrato" que todas as operações seguem.
// Não pode ser instanciada diretamente (new Calculo() dá erro).
export default abstract class Calculo {
    public abstract calcular(numero1: number, numero2: number): number;
}
