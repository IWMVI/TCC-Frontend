import {FalhaValidacao} from '@/domain/erros';
import {AluguelRequest, AluguelUpdateRequest, StatusAluguel} from './Aluguel';
import type {FiltrosAluguel} from '@domain/interfaces';

export function validarIdAluguel(id: number): void {
    if (!id || id <= 0) {
        throw new FalhaValidacao('ID de aluguel inválido');
    }
}

export function validarDadosCriacaoAluguel(dados: AluguelRequest): void {
    if (!dados.clienteId || dados.clienteId <= 0) {
        throw new FalhaValidacao('Cliente inválido');
    }

    if (!dados.dataRetirada || !dados.dataDevolucao) {
        throw new FalhaValidacao('Datas de retirada e devolução são obrigatórias');
    }

    if (dados.dataDevolucao <= dados.dataRetirada) {
        throw new FalhaValidacao('Data de devolução deve ser após a data de retirada');
    }

    if (!dados.ocasiao) {
        throw new FalhaValidacao('Ocasião é obrigatória');
    }

    if (!dados.itens || dados.itens.length === 0) {
        throw new FalhaValidacao('Pelo menos um item deve ser adicionado ao aluguel');
    }
}

export function validarDadosAtualizacaoAluguel(dados: AluguelUpdateRequest): void {
    if (!dados.dataRetirada || !dados.dataDevolucao) {
        throw new FalhaValidacao('Datas de retirada e devolução são obrigatórias');
    }

    if (dados.dataDevolucao <= dados.dataRetirada) {
        throw new FalhaValidacao('Data de devolução deve ser após a data de retirada');
    }

    if (!dados.ocasiao) {
        throw new FalhaValidacao('Ocasião é obrigatória');
    }

    if (!dados.status) {
        throw new FalhaValidacao('Status é obrigatório');
    }

    if (!dados.itens || dados.itens.length === 0) {
        throw new FalhaValidacao('Pelo menos um item deve estar associado ao aluguel');
    }
}

export function aplicarPadraoFiltrosAluguel(filtros: FiltrosAluguel): FiltrosAluguel {
    return {
        status: StatusAluguel.ATIVO,
        ...filtros,
    };
}
