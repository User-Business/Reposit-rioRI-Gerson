// Calcula as raízes de uma função do segundo grau: ax² + bx + c = 0
// Usa três números (a, b e c), por isso não estende Calculo,
// que trabalha sempre com dois números.
export default class Bhaskara {
    // Encapsulamento: o último delta calculado fica privado e só pode ser lido pelo get
    private _delta: number = 0

    public get delta(): number {
        return this._delta
    }

    public calcular(a: number, b: number, c: number): number[] {
        if (a === 0) {
            throw new Error("O valor de 'a' não pode ser zero (a função não seria do segundo grau).")
        }

        this._delta = this.calcularDelta(a, b, c)

        // Delta negativo: não existem raízes reais
        if (this._delta < 0) {
            return []
        }

        const raizDelta = Math.sqrt(this._delta)
        const x1 = (-b + raizDelta) / (2 * a)
        const x2 = (-b - raizDelta) / (2 * a)

        // Delta igual a zero: as duas raízes são iguais
        if (this._delta === 0) {
            return [x1]
        }

        return [x1, x2]
    }

    private calcularDelta(a: number, b: number, c: number): number {
        return b * b - 4 * a * c
    }
}
