import Calculo from "./calculo";
import Equacao from "./equacao";
import Validavel from "./validavel";

// Interfaces só existem no TypeScript; depois de compilado elas somem.
// Por isso, para saber em tempo de execução se um objeto "tem" um
// comportamento, verificamos se ele possui o método da interface.
// Estas funções são "type guards": depois do if, o TypeScript passa a
// tratar o objeto como sendo daquela interface.

export function ehCalculo(objeto: object): objeto is Calculo {
    return typeof (objeto as Calculo).calcular === 'function'
}

export function ehEquacao(objeto: object): objeto is Equacao {
    return typeof (objeto as Equacao).resolver === 'function'
}

export function ehValidavel(objeto: object): objeto is Validavel {
    return typeof (objeto as Validavel).validar === 'function'
}
