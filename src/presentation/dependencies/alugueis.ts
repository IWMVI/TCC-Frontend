import {AluguelApiRepository} from '@infrastructure/api';
import {IAluguelRepository} from '@domain/interfaces';

export const aluguelRepository: IAluguelRepository = new AluguelApiRepository();
