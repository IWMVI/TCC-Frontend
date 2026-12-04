import {aluguelRepository} from '@presentation/dependencies/alugueis';
import {
    aplicarPadraoFiltrosAluguel,
    AluguelResponse,
    StatusAluguel,
    validarIdAluguel,
} from '@domain/entidades';
import {FiltrosAluguel} from '@domain/interfaces';
import {TAMANHO_PAGINA_PADRAO} from '@domain/constants/comuns/paginacao';
import {useCallback, useEffect, useRef, useState} from 'react';

export function useListagemAlugueis() {
    const [alugueis, setAlugueis] = useState<AluguelResponse[]>([]);
    const [estaCarregando, setEstaCarregando] = useState(false);
    const [paginaAtual, setPaginaAtual] = useState(0);
    const [totalPaginas, setTotalPaginas] = useState(0);
    const [totalRegistros, setTotalRegistros] = useState(0);
    const [tamanhoPagina, setTamanhoPagina] = useState(TAMANHO_PAGINA_PADRAO);
    const [alertaSucesso, setAlertaSucesso] = useState<string | null>(null);
    const [alertaErro, setAlertaErro] = useState<string | null>(null);

    const abortControllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        if (alertaSucesso || alertaErro) {
            const timer = setTimeout(() => {
                setAlertaSucesso(null);
                setAlertaErro(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [alertaSucesso, alertaErro]);

    const carregarAluguel = useCallback(async (filtros: FiltrosAluguel, pagina = 0) => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        abortControllerRef.current = new AbortController();
        const signal = abortControllerRef.current.signal;

        setEstaCarregando(true);
        try {
            const resultado = await aluguelRepository.listarComFiltros(
                aplicarPadraoFiltrosAluguel(filtros),
                pagina,
                TAMANHO_PAGINA_PADRAO
            );

            if (!signal.aborted) {
                setAlugueis(resultado.content);
                setTotalPaginas(Math.max(resultado.totalPages, 1));
                setTotalRegistros(resultado.totalElements);
                setTamanhoPagina(TAMANHO_PAGINA_PADRAO);
                setPaginaAtual(resultado.number);
            }
        } catch (erro) {
            if (erro instanceof Error && erro.name !== 'AbortError') {
                setAlertaErro('Erro ao carregar aluguéis');
            }
        } finally {
            if (!signal.aborted) {
                setEstaCarregando(false);
            }
        }
    }, []);

    useEffect(() => {
        carregarAluguel({status: StatusAluguel.ATIVO});
    }, [carregarAluguel]);

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    async function buscarDetalhes(id: number): Promise<AluguelResponse> {
        validarIdAluguel(id);
        return aluguelRepository.buscarPorId(id);
    }

    async function gerarContratoPdf(id: number): Promise<Blob> {
        validarIdAluguel(id);
        return aluguelRepository.gerarContratoPdf(id);
    }

    async function excluirAluguel(id: number): Promise<void> {
        validarIdAluguel(id);
        await aluguelRepository.deletar(id);
    }

    return {
        alugueis,
        estaCarregando,
        paginaAtual,
        totalPaginas,
        totalRegistros,
        tamanhoPagina,
        alertaSucesso,
        alertaErro,
        setAlertaSucesso,
        setAlertaErro,
        carregarAluguel,
        buscarDetalhes,
        gerarContratoPdf,
        excluirAluguel,
    };
}
