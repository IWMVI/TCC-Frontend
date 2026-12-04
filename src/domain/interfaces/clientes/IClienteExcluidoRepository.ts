import {ClienteResponse} from '@domain/entidades';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';

export interface IClienteExcluidoRepository {
    listarExcluidos(pagina?: number, tamanho?: number): Promise<PaginacaoResultado<ClienteResponse>>;

    listarTodosExcluidos(): Promise<ClienteResponse[]>;

    recuperarCliente(id: number): Promise<ClienteResponse>;
}
