import {AxiosInstance} from 'axios';
import {httpClient} from '@/infrastructure/api/shared/httpClient';
import {EnumValues} from '@domain/types';
import {IEnumRepository} from '@domain/interfaces';

export type {EnumValues} from '@domain/types';

export class EnumApiRepository implements IEnumRepository {
  constructor(private readonly enumApi: AxiosInstance = httpClient) {
  }

  async buscarValoresEnum(): Promise<EnumValues> {
    try {
      const resposta = await this.enumApi.get<EnumValues>('/enums');
      return resposta.data;
    } catch (error) {
      console.error('Erro ao buscar enums:', error);
      return {
        tecido: [],
        cor: [],
        estampa: [],
        tipoTraje: [],
        tamanho: [],
        textura: [],
        status: [],
        genero: [],
        condicao: [],
        statusAluguel: [],
        ocasiao: [],
      };
    }
  }
}

export const enumApiRepository = new EnumApiRepository();
