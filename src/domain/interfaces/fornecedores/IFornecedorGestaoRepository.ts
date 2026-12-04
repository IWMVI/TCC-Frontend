import {FornecedorRequest, FornecedorResponse} from '@/domain/entidades';

export interface IFornecedorGestaoRepository {
    criar(dados: FornecedorRequest): Promise<FornecedorResponse>;

    atualizar(id: number, dados: FornecedorRequest): Promise<FornecedorResponse>;

    deletar(id: number): Promise<void>;
}
