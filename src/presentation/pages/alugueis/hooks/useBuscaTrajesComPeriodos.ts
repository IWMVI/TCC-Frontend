import {trajeRepository} from '@presentation/dependencies/trajes';
import {PeriodoAlugado, Traje} from '@domain/entidades';
import {normalizarPeriodosAlugados} from '@/presentation/pages/alugueis/utils/validacaoDatasAluguel';
import {useBuscaDebounceada} from '@/presentation/hooks/useBuscaDebounceada';
import {useCallback, useState} from 'react';

export function useBuscaTrajesComPeriodos() {
    const [termoBusca, setTermoBusca] = useState('');
    const [periodosMap, setPeriodosMap] = useState<Record<number, PeriodoAlugado[]>>({});
    const [periodosMapCarregando, setPeriodosMapCarregando] = useState<Record<number, boolean>>({});

    const buscar = useCallback(async (termo: string) => {
        setPeriodosMap({});
        setPeriodosMapCarregando({});
        return (await trajeRepository.listar(termo, 0, 50)).content || [];
    }, []);

    const carregarPeriodosDaLista = useCallback(
        async (lista: Traje[], ehRequisicaoAtual: () => boolean) => {
            if (lista.length === 0) return;

            const carregandoInicial: Record<number, boolean> = {};
            lista.forEach((t) => {
                if (t.id) carregandoInicial[t.id] = true;
            });
            setPeriodosMapCarregando(carregandoInicial);

            await Promise.allSettled(
                lista.map(async (t) => {
                    if (!t.id) return;
                    try {
                        const periodos = normalizarPeriodosAlugados(
                            await trajeRepository.buscarPeriodosAlugados(t.id)
                        );
                        if (!ehRequisicaoAtual()) return;
                        setPeriodosMap((prev) => ({...prev, [t.id!]: periodos}));
                    } finally {
                        if (ehRequisicaoAtual()) {
                            setPeriodosMapCarregando((prev) => ({...prev, [t.id!]: false}));
                        }
                    }
                })
            );
        },
        []
    );

    const {
        resultados: trajes,
        estaCarregando,
        buscaSemResultados,
        limparResultados,
    } = useBuscaDebounceada<Traje>({
        buscar,
        trigger: termoBusca,
        aoCarregar: carregarPeriodosDaLista,
        aoLimpar: () => {
            setPeriodosMap({});
            setPeriodosMapCarregando({});
        },
    });

    async function buscarPeriodosDoTraje(trajeId: number): Promise<PeriodoAlugado[]> {
        return normalizarPeriodosAlugados(await trajeRepository.buscarPeriodosAlugados(trajeId));
    }

    return {
        termoBusca,
        setTermoBusca,
        trajes,
        estaCarregando,
        buscaSemResultados,
        periodosMap,
        periodosMapCarregando,
        limparResultados,
        buscarPeriodosDoTraje,
    };
}
