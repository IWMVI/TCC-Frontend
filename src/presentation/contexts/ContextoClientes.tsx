/* eslint-disable react-refresh/only-export-components */
import {createContext, ReactNode, useCallback, useContext, useState} from 'react';
import {TAMANHO_PAGINA_PADRAO} from '@domain/constants/comuns/paginacao';
import {ClienteResponse} from '@domain/entidades';
import {PaginacaoListagem, useEstadoListagemCrud} from './useEstadoListagemCrud';

interface EstadoClientes {
  clientes: ClienteResponse[];
  clienteSelecionado: ClienteResponse | null;
  estaCarregando: boolean;
  erro: string | null;
  paginaAtual: number;
  totalPaginas: number;
  totalRegistros: number;
  tamanhoPagina: number;
}

interface ContextoClientesType {
  estado: EstadoClientes;
    selecionarCliente: (cliente: ClienteResponse | null) => void;
    adicionarCliente: (cliente: ClienteResponse) => void;
    atualizarCliente: (cliente: ClienteResponse) => void;
    removerCliente: (id: number) => void;
    definirClientes: (clientes: ClienteResponse[]) => void;
    definirCarregando: (carregando: boolean) => void;
    definirErro: (erro: string | null) => void;
    definirPaginacao: (paginacao: PaginacaoListagem) => void;
}

const ContextoClientes = createContext<ContextoClientesType | undefined>(undefined);

export function ProvedorClientes({ children }: { children: ReactNode }) {
    const {
        estado: estadoBase,
        definirItens,
        adicionarItem,
        atualizarItem,
        removerItem,
        definirCarregando,
        definirErro,
        definirPaginacao,
    } = useEstadoListagemCrud<ClienteResponse>(TAMANHO_PAGINA_PADRAO);

    const [clienteSelecionado, setClienteSelecionado] = useState<ClienteResponse | null>(null);
    const selecionarCliente = useCallback(
        (cliente: ClienteResponse | null) => setClienteSelecionado(cliente),
        []
    );

    const estado: EstadoClientes = {
        clientes: estadoBase.itens,
        clienteSelecionado,
        estaCarregando: estadoBase.estaCarregando,
        erro: estadoBase.erro,
        paginaAtual: estadoBase.paginaAtual,
        totalPaginas: estadoBase.totalPaginas,
        totalRegistros: estadoBase.totalRegistros,
        tamanhoPagina: estadoBase.tamanhoPagina,
    };

  return (
      <ContextoClientes.Provider
          value={{
              estado,
              selecionarCliente,
              adicionarCliente: adicionarItem,
              atualizarCliente: atualizarItem,
              removerCliente: removerItem,
              definirClientes: definirItens,
              definirCarregando,
              definirErro,
              definirPaginacao,
          }}
      >
      {children}
    </ContextoClientes.Provider>
  );
}

export function useClientes() {
  const contexto = useContext(ContextoClientes);
  if (contexto === undefined) {
    throw new Error('useClientes deve ser usado dentro de um ProvedorClientes');
  }
  return contexto;
}
