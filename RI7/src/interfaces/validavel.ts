// Comportamento: verificar se os números informados são válidos ANTES do cálculo.
// Só as operações que podem dar problema implementam esta interface
// (ex: divisão por zero). Soma, subtração e multiplicação não precisam.
export default interface Validavel {
    validar(numeros: number[]): void;
}
