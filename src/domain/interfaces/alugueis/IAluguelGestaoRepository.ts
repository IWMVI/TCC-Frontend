import {AluguelRequest, AluguelResponse, AluguelUpdateRequest} from '@domain/entidades';

export interface IAluguelGestaoRepository {
    criar(dados: AluguelRequest): Promise<AluguelResponse>;

    atualizar(id: number, dados: AluguelUpdateRequest): Promise<AluguelResponse>;

    deletar(id: number): Promise<void>;

    marcarComoConcluido(id: number): Promise<AluguelResponse>;
}
