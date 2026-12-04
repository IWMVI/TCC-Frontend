export enum TipoFornecimento {
    TECIDOS = 'TECIDOS',
    AVIAMENTOS = 'AVIAMENTOS',
    SERVICOS = 'SERVICOS',
    MANUTENCAO = 'MANUTENCAO',
    OUTRO = 'OUTRO',
}

export const ROTULOS_TIPO_FORNECIMENTO: Record<TipoFornecimento, string> = {
    [TipoFornecimento.TECIDOS]: 'Tecidos',
    [TipoFornecimento.AVIAMENTOS]: 'Aviamentos',
    [TipoFornecimento.SERVICOS]: 'Serviços',
    [TipoFornecimento.MANUTENCAO]: 'Manutenção',
    [TipoFornecimento.OUTRO]: 'Outro',
};

export interface FornecedorRequest {
    nome: string;
    cpfCnpj: string;
    email: string;
    telefone: string;
    endereco: string;
    tipoFornecimento: TipoFornecimento;
}

export interface FornecedorResponse extends FornecedorRequest {
    id: number;
    dataCadastro: string;
}
