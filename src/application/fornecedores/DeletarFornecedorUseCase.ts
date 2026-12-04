import {IFornecedorRepository} from '@/domain/interfaces/fornecedores/IFornecedorRepository';

export class DeletarFornecedorUseCase {
    constructor(private readonly repositorio: IFornecedorRepository) {
    }

    async executar(id: number): Promise<void> {
        return this.repositorio.deletar(id);
    }
}
