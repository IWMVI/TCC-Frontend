export class RecursoNaoEncontrado extends Error {
    public readonly recurso: string;
    public readonly identificador: string | number;

    constructor(recurso: string, identificador: string | number) {
        super(`${recurso} com identificador ${identificador} não encontrado`);
        this.name = 'RecursoNaoEncontrado';
        this.recurso = recurso;
        this.identificador = identificador;
    }
}
