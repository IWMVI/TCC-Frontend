import {IFornecedorConsultaRepository} from './IFornecedorConsultaRepository';
import {IFornecedorGestaoRepository} from './IFornecedorGestaoRepository';

export interface IFornecedorRepository
    extends IFornecedorConsultaRepository, IFornecedorGestaoRepository {
}
