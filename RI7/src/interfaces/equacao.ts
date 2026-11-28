// Comportamento: resolver uma equação a partir de VÁRIOS números (coeficientes)
// e devolver as raízes encontradas (pode ser nenhuma, uma ou mais).
// É um comportamento diferente de Calculo, por isso fica em outra interface.
export default interface Equacao {
    resolver(coeficientes: number[]): number[];

    // Informações extras sobre a última resolução (ex: o valor do delta)
    readonly detalhes: string;
}
