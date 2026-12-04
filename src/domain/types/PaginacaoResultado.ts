/** Estrutura de paginação compartilhada pelos contratos de repositório. */
export type PaginacaoResultado<T> = {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    first?: boolean;
    last?: boolean;
    empty?: boolean;
};
