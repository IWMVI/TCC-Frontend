import {
    MedidaFemininaRequest,
    MedidaFemininaResponse,
    MedidaMasculinaRequest,
    MedidaMasculinaResponse,
} from '@domain/entidades';

export interface IMedidasClienteRepository {
    buscarMedidas(
        clienteId: number
    ): Promise<MedidaFemininaResponse[] | MedidaMasculinaResponse[] | null>;

    criarMedidaFeminina(dados: MedidaFemininaRequest): Promise<void>;

    criarMedidaMasculina(dados: MedidaMasculinaRequest): Promise<void>;

    atualizarMedidasFeminina(dados: MedidaFemininaRequest, id: number): Promise<void>;

    atualizarMedidasMasculina(dados: MedidaMasculinaRequest, id: number): Promise<void>;
}
