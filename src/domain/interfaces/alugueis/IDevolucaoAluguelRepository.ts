import {DevolucaoRequest, DevolucaoResponse} from '@domain/entidades';

export interface IDevolucaoAluguelRepository {
    registrarDevolucao(aluguelId: number, dados: DevolucaoRequest): Promise<DevolucaoResponse>;
}
