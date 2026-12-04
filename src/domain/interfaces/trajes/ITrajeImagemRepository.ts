export interface ITrajeImagemRepository {
    atualizarImagem(trajeId: number, file: File): Promise<string>;

    removerImagem(trajeId: number): Promise<void>;
}
