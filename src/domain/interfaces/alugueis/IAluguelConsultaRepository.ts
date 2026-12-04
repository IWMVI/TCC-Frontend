import {AluguelResponse, StatusAluguel, TipoOcasiao} from '@domain/entidades';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';

export interface FiltrosAluguel {
    status?: StatusAluguel;
    clienteId?: number;
    nomeCliente?: string;
    dataRetiradaInicio?: string;
    dataRetiradaFim?: string;
    ocasiao?: TipoOcasiao;
}

export interface IAluguelConsultaRepository {
    listar(
        busca?: string,
        pagina?: number,
        tamanho?: number
    ): Promise<PaginacaoResultado<AluguelResponse>>;

    buscarPorId(id: number): Promise<AluguelResponse>;

    listarComFiltros(
        filtros: FiltrosAluguel,
        pagina?: number,
        tamanho?: number
    ): Promise<PaginacaoResultado<AluguelResponse>>;

    buscarAtivoByTrajeId(trajeId: number): Promise<AluguelResponse>;
}
