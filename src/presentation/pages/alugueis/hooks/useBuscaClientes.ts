import {clienteRepository} from '@presentation/dependencies/clientes';
import {ClienteResponse} from '@domain/entidades';
import {useBuscaDebounceada} from '@/presentation/hooks/useBuscaDebounceada';
import {useCallback, useState} from 'react';

export function useBuscaClientes(desativada: boolean) {
  const [termoBuscaCPF, setTermoBuscaCPF] = useState('');
  const [termoBuscaNome, setTermoBuscaNome] = useState('');

  const buscar = useCallback(
      async (termo: string) => (await clienteRepository.listar(termo, 0, 50)).content || [],
      []
  );

  const {
    resultados: clientes,
    estaCarregando,
    buscaSemResultados,
    limparResultados: limparBase,
  } = useBuscaDebounceada<ClienteResponse>({
    buscar,
    trigger: termoBuscaCPF || termoBuscaNome,
    desativada,
    aoLimpar: () => {
      setTermoBuscaCPF('');
      setTermoBuscaNome('');
    },
  });

  const limparResultados = useCallback(() => {
    limparBase();
    setTermoBuscaCPF('');
    setTermoBuscaNome('');
  }, [limparBase]);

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
