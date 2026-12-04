import {FornecedorResponse} from '@/domain/entidades';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';

export interface IFornecedorConsultaRepository {
    listar(
        busca?: string,
        pagina?: number,
        tamanho?: number
    ): Promise<PaginacaoResultado<FornecedorResponse>>;

    buscarPorId(id: number): Promise<FornecedorResponse>;
}
