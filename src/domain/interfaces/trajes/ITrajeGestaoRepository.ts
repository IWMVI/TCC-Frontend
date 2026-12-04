import {TrajeRequest, TrajeResponse} from '@domain/entidades';

export interface ITrajeGestaoRepository {
    criar(dados: TrajeRequest): Promise<TrajeResponse>;

    atualizar(id: number, dados: TrajeRequest): Promise<TrajeResponse>;

    deletar(id: number): Promise<void>;
}
