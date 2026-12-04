import {FornecedorResponse} from '@/domain/entidades';
import {IFornecedorRepository} from '@/domain/interfaces/fornecedores/IFornecedorRepository';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';

export class ListarFornecedoresUseCase {
    constructor(private readonly repositorio: IFornecedorRepository) {
    }

    async executar(busca?: string, pagina?: number, tamanho?: number): Promise<PaginacaoResultado<FornecedorResponse>> {
        return this.repositorio.listar(busca, pagina, tamanho);
    }
}
