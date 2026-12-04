export class FalhaConexao extends Error {
    constructor(mensagem: string = 'Falha ao conectar com o servidor') {
        super(mensagem);
        this.name = 'FalhaConexao';
    }
}
