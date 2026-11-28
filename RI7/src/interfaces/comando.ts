// Comportamento: ser uma opção que o usuário pode escolher na calculadora.
// Toda operação tem um nome (o que o usuário digita) e sabe se descrever no menu.
export default interface Comando {
    readonly nome: string;
    descrever(): string;
}
