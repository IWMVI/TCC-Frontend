import { IClienteRepository } from '@domain/interfaces';
import { ClienteRequest, ClienteResponse } from '@domain/entidades';

export class AtualizarClienteUseCase {
  constructor(private readonly clienteRepositorio: IClienteRepository) {}

  async executar(id: number, dados: ClienteRequest): Promise<ClienteResponse> {
    return this.clienteRepositorio.atualizar(id, dados);
  }
}
