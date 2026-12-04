import {FornecedorMockRepository} from '@infrastructure/fornecedores/FornecedorMockRepository';
import {IFornecedorRepository} from '@domain/interfaces';

export const fornecedorRepository: IFornecedorRepository = new FornecedorMockRepository();
