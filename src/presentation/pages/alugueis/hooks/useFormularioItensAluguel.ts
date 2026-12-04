import {trajeRepository as trajeRepositorio} from '@presentation/dependencies/trajes';
import {Traje} from '@domain/entidades';
import {usePeriodosOcupadosTrajes} from '@/presentation/pages/alugueis/hooks/usePeriodosOcupadosTrajes';
import {
    dataDevolucaoComConflitoReserva,
    dataDevolucaoIndisponivel,
} from '@/presentation/pages/alugueis/utils/validacaoDatasAluguel';
import {
    converterMoedaBrParaNumero,
    formatarMoedaBrPartindoDeDigitos,
    formatarNumeroParaMoedaBr,
} from '@/presentation/utils/formatacoes';
import {useCallback, useState} from 'react';

export interface ItemSelecionado {
    trajeId: number;
    traje: Traje;
}

interface OpcoesFormularioItensAluguel {
    dataRetiradaIgnorar?: string;
    dataDevolucaoIgnorar?: string;
}

/**
 * Estado e regras de seleção de trajes, datas e desconto compartilhados
 * pelas páginas de Realizar e Editar aluguel, que repetiam exatamente a
 * mesma lógica (seleção de itens, conflito de datas com reservas e
 * limite do desconto pelo subtotal).
 */
export function useFormularioItensAluguel(opcoes: OpcoesFormularioItensAluguel = {}) {
    const [itensSelecionados, setItensSelecionados] = useState<ItemSelecionado[]>([]);
    const [dataRetirada, setDataRetirada] = useState('');
    const [dataDevolucao, setDataDevolucao] = useState('');
    const [valorDesconto, setValorDesconto] = useState('0,00');

    const trajeIds = itensSelecionados.map((item) => item.trajeId);
    const {periodosOcupados, estaCarregando: carregandoPeriodos} = usePeriodosOcupadosTrajes({
        trajeIds,
        trajeRepository: trajeRepositorio,
        dataRetiradaIgnorar: opcoes.dataRetiradaIgnorar,
        dataDevolucaoIgnorar: opcoes.dataDevolucaoIgnorar,
    });

    const calcularSubtotal = useCallback(
        () => itensSelecionados.reduce((total, item) => total + (item.traje.preco || 0), 0),
        [itensSelecionados]
    );

    function adicionarTraje(traje: Traje) {
        if (!traje.id) return;
        const trajeId = traje.id;
        setItensSelecionados((estadoAtual) => {
            if (estadoAtual.some((item) => item.trajeId === trajeId)) {
                return estadoAtual;
            }
            return [...estadoAtual, {trajeId, traje}];
        });
    }

    function removerTraje(index: number) {
        setItensSelecionados((estadoAtual) => estadoAtual.filter((_, i) => i !== index));
    }

    function handleDataRetiradaChange(novaData: string) {
        setDataRetirada(novaData);
        if (
            dataDevolucao &&
            (dataDevolucao <= novaData ||
                dataDevolucaoIndisponivel(novaData, dataDevolucao, periodosOcupados))
        ) {
            setDataDevolucao('');
        }
    }

    function handleDataDevolucaoChange(novaData: string) {
        if (dataRetirada && novaData <= dataRetirada) {
            return;
        }
        if (dataRetirada && dataDevolucaoComConflitoReserva(dataRetirada, novaData, periodosOcupados)) {
            return;
        }
        setDataDevolucao(novaData);
    }

    function handleValorDescontoChange(valor: string) {
        const descontoFormatado = formatarMoedaBrPartindoDeDigitos(valor);
        const descontoDigitado = converterMoedaBrParaNumero(descontoFormatado);
        const subtotalAtual = calcularSubtotal();
        const descontoFinal = Math.min(descontoDigitado, subtotalAtual);
        setValorDesconto(formatarNumeroParaMoedaBr(descontoFinal));
    }

    return {
        itensSelecionados,
        setItensSelecionados,
        dataRetirada,
        setDataRetirada,
        dataDevolucao,
        setDataDevolucao,
        valorDesconto,
        setValorDesconto,
        periodosOcupados,
        carregandoPeriodos,
        calcularSubtotal,
        adicionarTraje,
        removerTraje,
        handleDataRetiradaChange,
        handleDataDevolucaoChange,
        handleValorDescontoChange,
    };
}
