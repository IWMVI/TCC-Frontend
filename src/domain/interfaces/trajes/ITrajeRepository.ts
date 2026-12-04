import { TrajeRequest, TrajeResponse, PeriodoAlugado } from '@/domain/entidades';
import { PaginacaoResultado } from '@domain/types/PaginacaoResultado';

export interface ITrajeRepository {
  listar(
    busca?: string,
    pagina?: number,
    tamanho?: number,
    status?: string,
    genero?: string,
    tipo?: string,
    tamanhoTraje?: string
  ): Promise<PaginacaoResultado<TrajeResponse>>;
  listarTodos(): Promise<TrajeResponse[]>;
  buscarPorId(id: number): Promise<TrajeResponse>;
  criar(dados: TrajeRequest): Promise<TrajeResponse>;
  atualizar(id: number, dados: TrajeRequest): Promise<TrajeResponse>;
  deletar(id: number): Promise<void>;
  atualizarImagem(trajeId: number, file: File): Promise<string>;
  removerImagem(trajeId: number): Promise<void>;
  buscarPeriodosAlugados(trajeId: number): Promise<PeriodoAlugado[]>;
}
