import {FornecedorMockRepository} from '@infrastructure/fornecedores/FornecedorMockRepository';
import {IFornecedorRepository} from '@domain/interfaces';
import {
    AtualizarFornecedorUseCase,
    BuscarFornecedorPorIdUseCase,
    CriarFornecedorUseCase,
    DeletarFornecedorUseCase,
    ListarFornecedoresUseCase,
} from '@application/fornecedores';

export const fornecedorRepositorio: IFornecedorRepository = new FornecedorMockRepository();
export const criarFornecedorUseCase = new CriarFornecedorUseCase(fornecedorRepositorio);
export const buscarFornecedorUseCase = new BuscarFornecedorPorIdUseCase(fornecedorRepositorio);
export const atualizarFornecedorUseCase = new AtualizarFornecedorUseCase(fornecedorRepositorio);
export const listarFornecedoresUseCase = new ListarFornecedoresUseCase(fornecedorRepositorio);
export const deletarFornecedorUseCase = new DeletarFornecedorUseCase(fornecedorRepositorio);
