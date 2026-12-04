import { IClienteRepository } from '@domain/interfaces';
import { ClienteResponse } from '@domain/entidades';

export class BuscarClientePorIdUseCase {
  constructor(private readonly clienteRepositorio: IClienteRepository) {}

  async executar(id: number): Promise<ClienteResponse> {
    return this.clienteRepositorio.buscarPorId(id);
  }
}
