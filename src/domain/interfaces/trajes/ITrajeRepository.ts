import {ITrajeConsultaRepository} from './ITrajeConsultaRepository';
import {ITrajeGestaoRepository} from './ITrajeGestaoRepository';
import {ITrajeImagemRepository} from './ITrajeImagemRepository';

export interface ITrajeRepository
    extends ITrajeConsultaRepository, ITrajeGestaoRepository, ITrajeImagemRepository {
}
