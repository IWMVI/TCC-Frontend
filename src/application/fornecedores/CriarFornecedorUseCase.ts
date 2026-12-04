import {FornecedorRequest, FornecedorResponse} from '@/domain/entidades';
import {IFornecedorRepository} from '@/domain/interfaces/fornecedores/IFornecedorRepository';

export class CriarFornecedorUseCase {
    constructor(private readonly repositorio: IFornecedorRepository) {
    }

    async executar(dados: FornecedorRequest): Promise<FornecedorResponse> {
        return this.repositorio.criar(dados);
    }
}
