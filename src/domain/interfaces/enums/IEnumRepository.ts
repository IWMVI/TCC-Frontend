import {EnumValues} from '@domain/types';

export interface IEnumRepository {
    buscarValoresEnum(): Promise<EnumValues>;
}
