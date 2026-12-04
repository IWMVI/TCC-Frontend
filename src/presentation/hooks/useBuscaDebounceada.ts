import {useCallback, useEffect, useRef, useState} from 'react';

interface OpcoesBuscaDebounceada<T> {
    buscar: (termo: string) => Promise<T[]>;
    trigger: string;
    desativada?: boolean;
    delayMs?: number;
    aoCarregar?: (resultados: T[], ehRequisicaoAtual: () => boolean) => void | Promise<void>;
    aoLimpar?: () => void;
}

/**
 * Orquestra uma busca com debounce, abort e guarda de sequência de
 * requisição (ignora respostas de buscas já superadas por uma mais
 * recente). Compartilhada pelos seletores de cliente e traje do fluxo de
 * aluguel, que repetiam esse mesmo esqueleto de busca assíncrona.
 *
 * `aoCarregar` roda após os resultados chegarem e recebe `ehRequisicaoAtual`
 * — fechada sobre o número de sequência exato daquela chamada — para que um
 * efeito colateral acoplado (ex.: carregar dados extra por item da lista)
 * possa reutilizar a mesma guarda de corrida sem o hook expor o ref interno.
 */
export function useBuscaDebounceada<T>({
                                           buscar,
                                           trigger,
                                           desativada = false,
                                           delayMs = 300,
                                           aoCarregar,
                                           aoLimpar,
                                       }: OpcoesBuscaDebounceada<T>) {
    const [resultados, setResultados] = useState<T[]>([]);
    const [estaCarregando, setEstaCarregando] = useState(false);
    const [buscaSemResultados, setBuscaSemResultados] = useState(false);

    const abortControllerRef = useRef<AbortController | null>(null);
    const requisicaoAtualRef = useRef(0);

    const limparResultados = useCallback(() => {
        requisicaoAtualRef.current += 1;
        abortControllerRef.current?.abort();
        setEstaCarregando(false);
        setResultados([]);
        setBuscaSemResultados(false);
    }, []);

    const carregar = useCallback(
        async (termo?: string) => {
            abortControllerRef.current?.abort();
            const requisicao = ++requisicaoAtualRef.current;
            abortControllerRef.current = new AbortController();
            setEstaCarregando(true);
            setBuscaSemResultados(false);
            const termoAtual = termo?.trim() ?? '';
            const ehRequisicaoAtual = () => requisicao === requisicaoAtualRef.current;

            try {
                const lista = await buscar(termo ?? '');
                if (!ehRequisicaoAtual()) return;
                setResultados(lista);
                setBuscaSemResultados(termoAtual.length > 0 && lista.length === 0);
                await aoCarregar?.(lista, ehRequisicaoAtual);
            } catch {
                if (!ehRequisicaoAtual()) return;
                setResultados([]);
                setBuscaSemResultados(false);
            } finally {
                if (ehRequisicaoAtual()) setEstaCarregando(false);
            }
        },
        [buscar, aoCarregar]
    );

    useEffect(
        () => () => {
            requisicaoAtualRef.current += 1;
            abortControllerRef.current?.abort();
        },
        []
    );

    useEffect(() => {
        if (desativada || !trigger) {
            limparResultados();
            aoLimpar?.();
            return;
        }

        const timeoutId = setTimeout(() => carregar(trigger), delayMs);
        return () => {
            clearTimeout(timeoutId);
            requisicaoAtualRef.current += 1;
        };
    }, [trigger, desativada, carregar, limparResultados, delayMs, aoLimpar]);

    return {resultados, estaCarregando, buscaSemResultados, limparResultados};
}
