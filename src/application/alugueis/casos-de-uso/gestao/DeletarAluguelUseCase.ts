import { AluguelRepository } from '@/application/alugueis/casos-de-uso/gestao/CriarAluguelUseCase';

export class DeletarAluguelUseCase {
  constructor(private aluguelRepository: AluguelRepository) {}

  async executar(id: number): Promise<void> {
    if (!id || id <= 0) {
      throw new Error('ID de aluguel inválido');
    }

    return this.aluguelRepository.deletar(id);
  }
}
