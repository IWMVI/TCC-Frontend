import {EnderecoCep} from '@domain/types/EnderecoCep';

export interface IEnderecoCepRepository {
    buscarPorCep(cep: string): Promise<EnderecoCep | null>;
}
