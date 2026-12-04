import {ClienteRequest, ClienteResponse} from '@domain/entidades';

export interface IClienteGestaoRepository {
    criar(dados: ClienteRequest): Promise<ClienteResponse>;

    atualizar(id: number, dados: ClienteRequest): Promise<ClienteResponse>;

    deletar(id: number): Promise<void>;
}
