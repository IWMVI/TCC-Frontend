import {clienteRepository} from '@presentation/dependencies/clientes';
import {ClienteResponse} from '@domain/entidades';
import {useCallback, useEffect, useRef, useState} from 'react';

const DEBOUNCE_DELAY_MS = 300;

export function useBuscaClientes(desativada: boolean) {
  const [termoBuscaCPF, setTermoBuscaCPF] = useState('');
  const [termoBuscaNome, setTermoBuscaNome] = useState('');
  const [clientes, setClientes] = useState<ClienteResponse[]>([]);
  const [estaCarregando, setEstaCarregando] = useState(false);
  const [buscaSemResultados, setBuscaSemResultados] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const requisicaoAtualRef = useRef(0);

  const limparResultados = useCallback(() => {
    requisicaoAtualRef.current += 1;
    abortControllerRef.current?.abort();
    setEstaCarregando(false);
    setTermoBuscaCPF('');
    setTermoBuscaNome('');
    setClientes([]);
    setBuscaSemResultados(false);
  }, []);

  const carregarClientes = useCallback(async (busca?: string) => {
    abortControllerRef.current?.abort();
    const requisicao = ++requisicaoAtualRef.current;
    abortControllerRef.current = new AbortController();
    setEstaCarregando(true);
    setBuscaSemResultados(false);
    const termoAtual = busca?.trim() ?? '';

    try {
      const resultado = await clienteRepository.listar(busca, 0, 50);
      if (requisicao !== requisicaoAtualRef.current) return;
      const lista = resultado.content || [];
      setClientes(lista);
      setBuscaSemResultados(termoAtual.length > 0 && lista.length === 0);
    } catch {
      if (requisicao !== requisicaoAtualRef.current) return;
      setClientes([]);
      setBuscaSemResultados(false);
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
    if (desativada || (!termoBuscaCPF && !termoBuscaNome)) {
      limparResultados();
      return;
    }

    const timeoutId = setTimeout(() => {
      carregarClientes(termoBuscaCPF || termoBuscaNome);
    }, DEBOUNCE_DELAY_MS);

    return () => {
      clearTimeout(timeoutId);
      requisicaoAtualRef.current += 1;
    };
  }, [termoBuscaCPF, termoBuscaNome, desativada, carregarClientes, limparResultados]);

  return {
    termoBuscaCPF,
    setTermoBuscaCPF,
    termoBuscaNome,
    setTermoBuscaNome,
    clientes,
    estaCarregando,
    buscaSemResultados,
    limparResultados,
  };
}
