import { TAMANHO_PAGINA_PADRAO } from '@domain/constants/comuns/paginacao';
import { ITrajeRepository } from '@domain/interfaces';
import { TrajeResponse } from '@domain/entidades';
import { PaginacaoResultado } from '@domain/types/PaginacaoResultado';

export class ListarTrajesUseCase {
  constructor(private readonly trajeRepositorio: ITrajeRepository) {}

  async executar(
    busca?: string,
    pagina = 0,
    tamanho = TAMANHO_PAGINA_PADRAO,
  ): Promise<PaginacaoResultado<TrajeResponse>> {
    return this.trajeRepositorio.listar(busca, pagina, tamanho);
  }
}