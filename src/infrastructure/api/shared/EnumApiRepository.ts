import {httpClient} from '@/infrastructure/api/shared/httpClient';
import {EnumValues} from '@domain/types';

export type {EnumValues} from '@domain/types';

class EnumApiRepository {
  async buscarValoresEnum(): Promise<EnumValues> {
    try {
      const resposta = await httpClient.get<EnumValues>('/enums');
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
