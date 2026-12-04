import { IClienteRepository } from '@domain/interfaces';

export class DeletarClienteUseCase {
  constructor(private readonly clienteRepositorio: IClienteRepository) {}

  async executar(id: number): Promise<void> {
    return this.clienteRepositorio.deletar(id);
  }
}
