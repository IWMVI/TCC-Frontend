import {useCallback, useState} from 'react';

interface OpcoesExclusaoComConfirmacao<T> {
    deletar: (id: number) => Promise<void>;
    aoExcluirComSucesso: (item: T) => void;
    aoFalharExclusao: (erro: unknown, item: T) => void;
}

/**
 * Orquestra o fluxo de "excluir com confirmação" (abrir modal, excluir,
 * tratar erro, fechar) comum às páginas de listagem. Compartilhado por
 * clientes, fornecedores e trajes, que repetiam o mesmo estado e os mesmos
 * handlers de modal de exclusão.
 */
export function useExclusaoComConfirmacao<T extends { id: number }>({
                                                                        deletar,
                                                                        aoExcluirComSucesso,
                                                                        aoFalharExclusao,
                                                                    }: OpcoesExclusaoComConfirmacao<T>) {
    const [itemParaExcluir, setItemParaExcluir] = useState<T | null>(null);
    const [modalAberto, setModalAberto] = useState(false);
    const [estaExcluindo, setEstaExcluindo] = useState(false);

    const abrirModalExclusao = useCallback((item: T) => {
        setItemParaExcluir(item);
        setModalAberto(true);
    }, []);

    const fecharModal = useCallback(() => {
        setModalAberto(false);
        setItemParaExcluir(null);
    }, []);

    const confirmarExclusao = useCallback(async () => {
        if (!itemParaExcluir) return;

        setEstaExcluindo(true);
        try {
            await deletar(itemParaExcluir.id);
            fecharModal();
            aoExcluirComSucesso(itemParaExcluir);
        } catch (erro) {
            fecharModal();
            aoFalharExclusao(erro, itemParaExcluir);
        } finally {
            setEstaExcluindo(false);
        }
    }, [itemParaExcluir, deletar, fecharModal, aoExcluirComSucesso, aoFalharExclusao]);

    return {itemParaExcluir, modalAberto, estaExcluindo, abrirModalExclusao, fecharModal, confirmarExclusao};
}
