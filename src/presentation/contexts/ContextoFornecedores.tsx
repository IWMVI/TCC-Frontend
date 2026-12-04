/* eslint-disable react-refresh/only-export-components */
import {createContext, ReactNode, useContext} from 'react';
import {TAMANHO_PAGINA_PADRAO} from '@domain/constants/comuns/paginacao';
import {FornecedorResponse} from '@domain/entidades';
import {PaginacaoListagem, useEstadoListagemCrud} from './useEstadoListagemCrud';

interface EstadoFornecedores {
    fornecedores: FornecedorResponse[];
    estaCarregando: boolean;
    erro: string | null;
    paginaAtual: number;
    totalPaginas: number;
    totalRegistros: number;
    tamanhoPagina: number;
}

interface ContextoFornecedoresType {
    estado: EstadoFornecedores;
    definirFornecedores: (fornecedores: FornecedorResponse[]) => void;
    adicionarFornecedor: (fornecedor: FornecedorResponse) => void;
    atualizarFornecedor: (fornecedor: FornecedorResponse) => void;
    removerFornecedor: (id: number) => void;
    definirCarregando: (carregando: boolean) => void;
    definirErro: (erro: string | null) => void;
    definirPaginacao: (paginacao: PaginacaoListagem) => void;
}

const ContextoFornecedores = createContext<ContextoFornecedoresType | undefined>(undefined);

export function ProvedorFornecedores({children}: { children: ReactNode }) {
    const {
        estado: estadoBase,
        definirItens,
        adicionarItem,
        atualizarItem,
        removerItem,
        definirCarregando,
        definirErro,
        definirPaginacao,
    } = useEstadoListagemCrud<FornecedorResponse>(TAMANHO_PAGINA_PADRAO);

    const estado: EstadoFornecedores = {
        fornecedores: estadoBase.itens,
        estaCarregando: estadoBase.estaCarregando,
        erro: estadoBase.erro,
        paginaAtual: estadoBase.paginaAtual,
        totalPaginas: estadoBase.totalPaginas,
        totalRegistros: estadoBase.totalRegistros,
        tamanhoPagina: estadoBase.tamanhoPagina,
    };

    return (
        <ContextoFornecedores.Provider
            value={{
                estado,
                definirFornecedores: definirItens,
                adicionarFornecedor: adicionarItem,
                atualizarFornecedor: atualizarItem,
                removerFornecedor: removerItem,
                definirCarregando,
                definirErro,
                definirPaginacao,
            }}
        >
            {children}
        </ContextoFornecedores.Provider>
    );
}

export function useFornecedores() {
    const contexto = useContext(ContextoFornecedores);
    if (contexto === undefined) {
        throw new Error('useFornecedores deve ser usado dentro de um ProvedorFornecedores');
    }
    return contexto;
}
