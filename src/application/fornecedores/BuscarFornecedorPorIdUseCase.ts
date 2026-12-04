import {FornecedorResponse} from '@/domain/entidades';
import {IFornecedorRepository} from '@/domain/interfaces/fornecedores/IFornecedorRepository';

export class BuscarFornecedorPorIdUseCase {
    constructor(private readonly repositorio: IFornecedorRepository) {
    }

    async executar(id: number): Promise<FornecedorResponse> {
        return this.repositorio.buscarPorId(id);
    }
}
