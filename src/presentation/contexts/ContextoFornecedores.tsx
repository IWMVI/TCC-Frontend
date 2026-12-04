/* eslint-disable react-refresh/only-export-components */
import React, {createContext, ReactNode, useContext, useReducer} from 'react';
import {TAMANHO_PAGINA_PADRAO} from '@domain/constants/comuns/paginacao';
import {FornecedorResponse} from '@domain/entidades';

interface EstadoFornecedores {
    fornecedores: FornecedorResponse[];
    estaCarregando: boolean;
    erro: string | null;
    paginaAtual: number;
    totalPaginas: number;
    totalRegistros: number;
    tamanhoPagina: number;
}

type AcaoFornecedores =
    | { tipo: 'SET_FORNECEDORES'; payload: FornecedorResponse[] }
    | { tipo: 'ADICIONAR_FORNECEDOR'; payload: FornecedorResponse }
    | { tipo: 'ATUALIZAR_FORNECEDOR'; payload: FornecedorResponse }
    | { tipo: 'REMOVER_FORNECEDOR'; payload: number }
    | { tipo: 'SET_CARREGANDO'; payload: boolean }
    | { tipo: 'SET_ERRO'; payload: string | null }
    | {
    tipo: 'SET_PAGINACAO';
    payload: { totalPaginas: number; totalRegistros: number; tamanhoPagina: number; paginaAtual: number };
};

const estadoInicial: EstadoFornecedores = {
    fornecedores: [],
    estaCarregando: false,
    erro: null,
    paginaAtual: 0,
    totalPaginas: 0,
    totalRegistros: 0,
    tamanhoPagina: TAMANHO_PAGINA_PADRAO,
};

function fornecedoresReducer(estado: EstadoFornecedores, acao: AcaoFornecedores): EstadoFornecedores {
    switch (acao.tipo) {
        case 'SET_FORNECEDORES':
            return {...estado, fornecedores: acao.payload};
        case 'ADICIONAR_FORNECEDOR':
            return {...estado, fornecedores: [...estado.fornecedores, acao.payload]};
        case 'ATUALIZAR_FORNECEDOR':
            return {
                ...estado,
                fornecedores: estado.fornecedores.map((f) => (f.id === acao.payload.id ? acao.payload : f)),
            };
        case 'REMOVER_FORNECEDOR':
            return {...estado, fornecedores: estado.fornecedores.filter((f) => f.id !== acao.payload)};
        case 'SET_CARREGANDO':
            return {...estado, estaCarregando: acao.payload};
        case 'SET_ERRO':
            return {...estado, erro: acao.payload};
        case 'SET_PAGINACAO':
            return {
                ...estado,
                totalPaginas: acao.payload.totalPaginas,
                totalRegistros: acao.payload.totalRegistros,
                tamanhoPagina: acao.payload.tamanhoPagina,
                paginaAtual: acao.payload.paginaAtual,
            };
        default:
            return estado;
    }
}

interface ContextoFornecedoresType {
    estado: EstadoFornecedores;
    dispatch: React.Dispatch<AcaoFornecedores>;
}

const ContextoFornecedores = createContext<ContextoFornecedoresType | undefined>(undefined);

export function ProvedorFornecedores({children}: { children: ReactNode }) {
    const [estado, dispatch] = useReducer(fornecedoresReducer, estadoInicial);

    return (
        <ContextoFornecedores.Provider value={{estado, dispatch}}>{children}</ContextoFornecedores.Provider>
    );
}

export function useFornecedores() {
    const contexto = useContext(ContextoFornecedores);
    if (contexto === undefined) {
        throw new Error('useFornecedores deve ser usado dentro de um ProvedorFornecedores');
    }
    return contexto;
}
