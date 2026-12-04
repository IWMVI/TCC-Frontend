import {FornecedorRequest, FornecedorResponse} from '@/domain/entidades';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';

export interface IFornecedorRepository {
    listar(busca?: string, pagina?: number, tamanho?: number): Promise<PaginacaoResultado<FornecedorResponse>>;

    buscarPorId(id: number): Promise<FornecedorResponse>;

    criar(dados: FornecedorRequest): Promise<FornecedorResponse>;

    atualizar(id: number, dados: FornecedorRequest): Promise<FornecedorResponse>;

    deletar(id: number): Promise<void>;
}
