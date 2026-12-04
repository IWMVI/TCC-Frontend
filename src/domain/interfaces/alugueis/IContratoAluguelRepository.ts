export interface IContratoAluguelRepository {
    gerarContratoPdf(id: number): Promise<Blob>;
}
