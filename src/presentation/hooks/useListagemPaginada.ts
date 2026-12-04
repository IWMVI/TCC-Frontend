import {useCallback, useEffect, useRef, useState} from 'react';
import {PaginacaoResultado} from '@domain/types';

interface Paginacao {
    totalPaginas: number;
    totalRegistros: number;
    tamanhoPagina: number;
    paginaAtual: number;
}

interface OpcoesListagemPaginada<T> {
    buscar: (busca: string | undefined, pagina: number) => Promise<PaginacaoResultado<T>>;
    definirCarregando: (carregando: boolean) => void;
    definirItens: (itens: T[]) => void;
    definirPaginacao: (paginacao: Paginacao) => void;
    tamanhoPagina: number;
    mensagemErro: string;
}

/**
 * Carrega uma listagem paginada (busca + paginação + carregando/erro),
 * ignorando respostas de requisições já superadas por uma busca mais
 * recente. Compartilhado pelas páginas de listagem de clientes e
 * fornecedores, que repetiam essa mesma orquestração com AbortController.
 */
export function useListagemPaginada<T>({
                                           buscar,
                                           definirCarregando,
                                           definirItens,
                                           definirPaginacao,
                                           tamanhoPagina,
                                           mensagemErro,
                                       }: OpcoesListagemPaginada<T>) {
    const [alertaErro, setAlertaErro] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        if (!alertaErro) return;
        const timer = setTimeout(() => setAlertaErro(null), 5000);
        return () => clearTimeout(timer);
    }, [alertaErro]);

    const carregar = useCallback(
        async (busca?: string, pagina?: number) => {
            abortControllerRef.current?.abort();
            abortControllerRef.current = new AbortController();
            const signal = abortControllerRef.current.signal;

            definirCarregando(true);
            setAlertaErro(null);
            try {
                const resultado = await buscar(busca, pagina ?? 0);
                if (!signal.aborted) {
                    definirItens(resultado.content);
                    definirPaginacao({
                        totalPaginas: Math.max(resultado.totalPages, 1),
                        totalRegistros: resultado.totalElements,
                        tamanhoPagina,
                        paginaAtual: resultado.number,
                    });
                }
            } catch (erro) {
                if (erro instanceof Error && erro.name !== 'AbortError') {
                    setAlertaErro(mensagemErro);
                }
            } finally {
                if (!signal.aborted) {
                    definirCarregando(false);
                }
            }
        },
        [buscar, definirCarregando, definirItens, definirPaginacao, tamanhoPagina, mensagemErro]
    );

    useEffect(() => {
        carregar();
    }, [carregar]);

    useEffect(() => () => abortControllerRef.current?.abort(), []);

    return {alertaErro, setAlertaErro, carregar};
}
