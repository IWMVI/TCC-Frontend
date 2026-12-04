import {IAluguelConsultaRepository} from './IAluguelConsultaRepository';
import {IAluguelGestaoRepository} from './IAluguelGestaoRepository';
import {IDevolucaoAluguelRepository} from './IDevolucaoAluguelRepository';
import {IContratoAluguelRepository} from './IContratoAluguelRepository';

export interface IAluguelRepository
    extends IAluguelConsultaRepository,
        IAluguelGestaoRepository,
        IDevolucaoAluguelRepository,
        IContratoAluguelRepository {
}
