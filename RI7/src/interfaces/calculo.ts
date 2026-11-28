// Comportamento: fazer um cálculo com DOIS números e devolver UM resultado.
// No RI6 isto era uma classe abstrata. Agora é uma interface: ela só diz
// O QUE a classe precisa saber fazer, sem dizer COMO.
export default interface Calculo {
    calcular(numero1: number, numero2: number): number;
}
