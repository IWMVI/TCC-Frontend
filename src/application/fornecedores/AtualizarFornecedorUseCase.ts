import {FornecedorRequest, FornecedorResponse} from '@/domain/entidades';
import {IFornecedorRepository} from '@/domain/interfaces/fornecedores/IFornecedorRepository';

export class AtualizarFornecedorUseCase {
    constructor(private readonly repositorio: IFornecedorRepository) {
    }

    async executar(id: number, dados: FornecedorRequest): Promise<FornecedorResponse> {
        return this.repositorio.atualizar(id, dados);
    }
}
