export class FalhaValidacao extends Error {
    public readonly erros: Record<string, string[]>;

    constructor(mensagem: string, erros: Record<string, string[]> = {}) {
        super(mensagem);
        this.name = 'FalhaValidacao';
        this.erros = erros;
    }
}
