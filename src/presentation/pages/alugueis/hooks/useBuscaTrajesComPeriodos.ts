import {trajeRepository} from '@presentation/dependencies/trajes';
import {PeriodoAlugado, Traje} from '@domain/entidades';
import {normalizarPeriodosAlugados} from '@/presentation/pages/alugueis/utils/validacaoDatasAluguel';
import {useCallback, useEffect, useRef, useState} from 'react';

const DEBOUNCE_DELAY_MS = 300;

export function useBuscaTrajesComPeriodos() {
    const [termoBusca, setTermoBusca] = useState('');
    const [trajes, setTrajes] = useState<Traje[]>([]);
    const [estaCarregando, setEstaCarregando] = useState(false);
    const [buscaSemResultados, setBuscaSemResultados] = useState(false);
    const [periodosMap, setPeriodosMap] = useState<Record<number, PeriodoAlugado[]>>({});
    const [periodosMapCarregando, setPeriodosMapCarregando] = useState<Record<number, boolean>>({});

    const abortControllerRef = useRef<AbortController | null>(null);
    const requisicaoAtualRef = useRef(0);

    const limparResultados = useCallback(() => {
        requisicaoAtualRef.current += 1;
        abortControllerRef.current?.abort();
        setEstaCarregando(false);
        setTrajes([]);
        setBuscaSemResultados(false);
        setPeriodosMap({});
    }, []);

    const carregarTrajes = useCallback(async (busca?: string) => {
        abortControllerRef.current?.abort();
        const requisicao = ++requisicaoAtualRef.current;
        abortControllerRef.current = new AbortController();
        setEstaCarregando(true);
        setBuscaSemResultados(false);
        setPeriodosMap({});
        setPeriodosMapCarregando({});
        const termoAtual = busca?.trim() ?? '';

        try {
            const resultado = await trajeRepository.listar(busca, 0, 50);
            if (requisicao !== requisicaoAtualRef.current) return;
            const lista = resultado.content || [];
            setTrajes(lista);
            setBuscaSemResultados(termoAtual.length > 0 && lista.length === 0);

            if (lista.length > 0) {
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
                            if (requisicao !== requisicaoAtualRef.current) return;
                            setPeriodosMap((prev) => ({...prev, [t.id!]: periodos}));
                        } finally {
                            if (requisicao === requisicaoAtualRef.current) {
                                setPeriodosMapCarregando((prev) => ({...prev, [t.id!]: false}));
                            }
                        }
                    })
                );
            }
        } catch {
            if (requisicao === requisicaoAtualRef.current) {
                setTrajes([]);
                setBuscaSemResultados(false);
            }
        } finally {
            if (requisicao === requisicaoAtualRef.current) setEstaCarregando(false);
        }
    }, []);

    useEffect(
        () => () => {
            requisicaoAtualRef.current += 1;
            abortControllerRef.current?.abort();
        },
        []
    );

    useEffect(() => {
        const id = setTimeout(() => {
            if (termoBusca) carregarTrajes(termoBusca);
            else limparResultados();
        }, DEBOUNCE_DELAY_MS);
        return () => {
            clearTimeout(id);
            requisicaoAtualRef.current += 1;
        };
    }, [termoBusca, carregarTrajes, limparResultados]);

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
