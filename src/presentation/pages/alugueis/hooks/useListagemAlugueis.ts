import {aluguelRepository} from '@presentation/dependencies/alugueis';
import {AluguelResponse, aplicarPadraoFiltrosAluguel, validarIdAluguel} from '@domain/entidades';
import {FiltrosAluguel} from '@domain/interfaces';
import {TAMANHO_PAGINA_PADRAO} from '@domain/constants/comuns/paginacao';
import {useListagemPaginada} from '@/presentation/hooks/useListagemPaginada';
import {useCallback, useEffect, useState} from 'react';

export function useListagemAlugueis() {
    const [alugueis, setAlugueis] = useState<AluguelResponse[]>([]);
    const [estaCarregando, setEstaCarregando] = useState(false);
    const [paginaAtual, setPaginaAtual] = useState(0);
    const [totalPaginas, setTotalPaginas] = useState(0);
    const [totalRegistros, setTotalRegistros] = useState(0);
    const [tamanhoPagina, setTamanhoPagina] = useState(TAMANHO_PAGINA_PADRAO);
    const [alertaSucesso, setAlertaSucesso] = useState<string | null>(null);

    useEffect(() => {
        if (!alertaSucesso) return;
        const timer = setTimeout(() => setAlertaSucesso(null), 5000);
        return () => clearTimeout(timer);
    }, [alertaSucesso]);

    const buscarAlugueis = useCallback(
        (filtros: FiltrosAluguel | undefined, pagina: number) =>
            aluguelRepository.listarComFiltros(
                aplicarPadraoFiltrosAluguel(filtros ?? {}),
                pagina,
                TAMANHO_PAGINA_PADRAO
            ),
        []
    );

    const {alertaErro, setAlertaErro, carregar: carregarAluguel} = useListagemPaginada<
        AluguelResponse,
        FiltrosAluguel
    >({
        buscar: buscarAlugueis,
        definirCarregando: setEstaCarregando,
        definirItens: setAlugueis,
        definirPaginacao: (paginacao) => {
            setTotalPaginas(paginacao.totalPaginas);
            setTotalRegistros(paginacao.totalRegistros);
            setTamanhoPagina(paginacao.tamanhoPagina);
            setPaginaAtual(paginacao.paginaAtual);
        },
        tamanhoPagina: TAMANHO_PAGINA_PADRAO,
        mensagemErro: 'Erro ao carregar aluguéis',
    });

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
