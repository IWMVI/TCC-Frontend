import {enumApiRepository, TrajeApiRepository} from '@infrastructure/api';
import {IEnumRepository, ITrajeImagemRepository, ITrajeRepository} from '@domain/interfaces';

const trajeRepository: ITrajeRepository = new TrajeApiRepository();
const enumRepository: IEnumRepository = enumApiRepository;
const trajeImagemRepository: ITrajeImagemRepository = trajeRepository;

export {trajeRepository, trajeImagemRepository, enumRepository};

export const TRAJE_CONSTANTS = {
  TAMANHO_PAGINA_PADRAO: 10,
  DEBOUNCE_DELAY_MS: 300,
  ROUTES: {
    LISTAR: '/trajes/listar',
    CRIAR: '/trajes/novo',
    EDITAR: (id: number | string) => `/trajes/${id}/editar`,
    LISTA: '/trajes',
  },
} as const;
