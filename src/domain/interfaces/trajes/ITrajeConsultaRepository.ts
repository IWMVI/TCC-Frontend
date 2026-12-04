import {PeriodoAlugado, TrajeResponse} from '@domain/entidades';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';

export interface ITrajeConsultaRepository {
    listar(
        busca?: string,
        pagina?: number,
        tamanhoPagina?: number,
        status?: string,
        genero?: string,
        tipo?: string,
        tamanho?: string
    ): Promise<PaginacaoResultado<TrajeResponse>>;

    listarTodos(): Promise<TrajeResponse[]>;

    buscarPorId(id: number): Promise<TrajeResponse>;

    buscarPeriodosAlugados(trajeId: number): Promise<PeriodoAlugado[]>;
}
