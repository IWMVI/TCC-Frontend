import {IClienteConsultaRepository} from './IClienteConsultaRepository';
import {IClienteGestaoRepository} from './IClienteGestaoRepository';
import {IClienteExcluidoRepository} from './IClienteExcluidoRepository';

export interface IClienteRepository
    extends IClienteConsultaRepository, IClienteGestaoRepository, IClienteExcluidoRepository {
}
