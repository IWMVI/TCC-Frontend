import {ClienteResponse} from '@domain/entidades';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';

export interface IClienteConsultaRepository {
    listar(
        busca?: string,
        pagina?: number,
        tamanho?: number
    ): Promise<PaginacaoResultado<ClienteResponse>>;

    listarTodos(): Promise<ClienteResponse[]>;

    buscarPorId(id: number): Promise<ClienteResponse>;
}
