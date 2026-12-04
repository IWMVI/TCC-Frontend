import {useCallback, useReducer} from 'react';

export interface PaginacaoListagem {
    totalPaginas: number;
    totalRegistros: number;
    tamanhoPagina: number;
    paginaAtual: number;
}

export interface EstadoListagemCrud<T> {
    itens: T[];
    estaCarregando: boolean;
    erro: string | null;
    paginaAtual: number;
    totalPaginas: number;
    totalRegistros: number;
    tamanhoPagina: number;
}

type AcaoListagemCrud<T> =
    | { tipo: 'SET_ITENS'; payload: T[] }
    | { tipo: 'ADICIONAR_ITEM'; payload: T }
    | { tipo: 'ATUALIZAR_ITEM'; payload: T }
    | { tipo: 'REMOVER_ITEM'; payload: number }
    | { tipo: 'SET_CARREGANDO'; payload: boolean }
    | { tipo: 'SET_ERRO'; payload: string | null }
    | { tipo: 'SET_PAGINACAO'; payload: PaginacaoListagem };

function reducerListagemCrud<T extends { id: number }>(
    estado: EstadoListagemCrud<T>,
    acao: AcaoListagemCrud<T>
): EstadoListagemCrud<T> {
    switch (acao.tipo) {
        case 'SET_ITENS':
            return {...estado, itens: acao.payload};
        case 'ADICIONAR_ITEM':
            return {...estado, itens: [...estado.itens, acao.payload]};
        case 'ATUALIZAR_ITEM':
            return {
                ...estado,
                itens: estado.itens.map((item) => (item.id === acao.payload.id ? acao.payload : item)),
            };
        case 'REMOVER_ITEM':
            return {...estado, itens: estado.itens.filter((item) => item.id !== acao.payload)};
        case 'SET_CARREGANDO':
            return {...estado, estaCarregando: acao.payload};
        case 'SET_ERRO':
            return {...estado, erro: acao.payload};
        case 'SET_PAGINACAO':
            return {...estado, ...acao.payload};
        default:
            return estado;
    }
}

/**
 * Estado + ações de um reducer de listagem CRUD paginada (itens, carregando,
 * erro, paginação). Compartilhado pelos contextos de clientes, fornecedores e
 * trajes, que até então repetiam o mesmo reducer e os mesmos wrappers de
 * dispatch com nomes diferentes por entidade.
 */
export function useEstadoListagemCrud<T extends { id: number }>(tamanhoPaginaPadrao: number) {
    const estadoInicial: EstadoListagemCrud<T> = {
        itens: [],
        estaCarregando: false,
        erro: null,
        paginaAtual: 0,
        totalPaginas: 0,
        totalRegistros: 0,
        tamanhoPagina: tamanhoPaginaPadrao,
    };

    const [estado, dispatch] = useReducer(reducerListagemCrud<T>, estadoInicial);

    const definirItens = useCallback(
        (itens: T[]) => dispatch({tipo: 'SET_ITENS', payload: itens}),
        []
    );
    const adicionarItem = useCallback(
        (item: T) => dispatch({tipo: 'ADICIONAR_ITEM', payload: item}),
        []
    );
    const atualizarItem = useCallback(
        (item: T) => dispatch({tipo: 'ATUALIZAR_ITEM', payload: item}),
        []
    );
    const removerItem = useCallback(
        (id: number) => dispatch({tipo: 'REMOVER_ITEM', payload: id}),
        []
    );
    const definirCarregando = useCallback(
        (carregando: boolean) => dispatch({tipo: 'SET_CARREGANDO', payload: carregando}),
        []
    );
    const definirErro = useCallback(
        (erro: string | null) => dispatch({tipo: 'SET_ERRO', payload: erro}),
        []
    );
    const definirPaginacao = useCallback(
        (paginacao: PaginacaoListagem) => dispatch({tipo: 'SET_PAGINACAO', payload: paginacao}),
        []
    );

    return {
        estado,
        definirItens,
        adicionarItem,
        atualizarItem,
        removerItem,
        definirCarregando,
        definirErro,
        definirPaginacao,
    };
}
