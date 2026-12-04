import {useEffect, useState} from 'react';
import {clienteRepository} from '@presentation/dependencies/clientes';
import {trajeRepository as trajeRepositorio} from '@presentation/dependencies/trajes';
import {aluguelRepository} from '@presentation/dependencies/alugueis';
import {StatusAluguel} from '@domain/entidades';

export interface MetricasDashboard {
    totalClientes: number;
    totalTrajes: number;
    trajesDisponiveis: number;
    alugueisAtivos: number;
    alugueisEmAtraso: number;
}

const METRICAS_ZERADAS: MetricasDashboard = {
    totalClientes: 0,
    totalTrajes: 0,
    trajesDisponiveis: 0,
    alugueisAtivos: 0,
    alugueisEmAtraso: 0,
};

export function useMetricasDashboard() {
    const [metricas, setMetricas] = useState<MetricasDashboard>(METRICAS_ZERADAS);
    const [estaCarregando, setEstaCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        let cancelado = false;

        async function carregar() {
            setEstaCarregando(true);
            setErro(null);
            try {
                const [clientes, trajes, trajesDisponiveis, ativos, atraso] = await Promise.all([
                    clienteRepository.listar(undefined, 0, 1),
                    trajeRepositorio.listar(undefined, 0, 1),
                    trajeRepositorio.listar(undefined, 0, 1, 'DISPONIVEL'),
                    aluguelRepository.listarComFiltros({status: StatusAluguel.ATIVO}, 0, 1),
                    aluguelRepository.listarComFiltros({status: StatusAluguel.ATRASO}, 0, 1),
                ]);

                if (cancelado) return;

                setMetricas({
                    totalClientes: clientes.totalElements,
                    totalTrajes: trajes.totalElements,
                    trajesDisponiveis: trajesDisponiveis.totalElements,
                    alugueisAtivos: ativos.totalElements,
                    alugueisEmAtraso: atraso.totalElements,
                });
            } catch {
                if (!cancelado) {
                    setErro('Não foi possível carregar os números do painel agora.');
                }
            } finally {
                if (!cancelado) setEstaCarregando(false);
            }
        }

        carregar();
        return () => {
            cancelado = true;
        };
    }, []);

    return {metricas, estaCarregando, erro};
}
