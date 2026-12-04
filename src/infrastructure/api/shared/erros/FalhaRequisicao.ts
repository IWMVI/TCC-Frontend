export class FalhaRequisicao extends Error {
    public readonly statusCode?: number;

    constructor(mensagem: string, statusCode?: number) {
        super(mensagem);
        this.name = 'FalhaRequisicao';
        this.statusCode = statusCode;
    }
}
