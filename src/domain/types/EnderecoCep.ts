import {SiglaEstado} from '@domain/entidades/clientes/Cliente';

export interface EnderecoCep {
    logradouro: string;
    bairro: string;
    cidade: string;
    estado: SiglaEstado;
}
