import {
    aplicarPadraoFiltrosAluguel,
    validarDadosAtualizacaoAluguel,
    validarDadosCriacaoAluguel,
    validarIdAluguel,
} from './regrasAluguel';
import {AluguelRequest, AluguelUpdateRequest, StatusAluguel, TipoOcasiao} from './Aluguel';
import {FalhaValidacao} from '@/domain/erros';

describe('validarIdAluguel', () => {
    it('não lança erro para ID válido', () => {
        expect(() => validarIdAluguel(1)).not.toThrow();
    });

    it('rejeita ID zero ou negativo', () => {
        expect(() => validarIdAluguel(0)).toThrow('ID de aluguel inválido');
        expect(() => validarIdAluguel(-1)).toThrow('ID de aluguel inválido');
        expect(() => validarIdAluguel(0)).toThrow(FalhaValidacao);
    });
});

describe('validarDadosCriacaoAluguel', () => {
    const dadosValidos: AluguelRequest = {
        clienteId: 1,
        dataRetirada: '2026-05-10',
        dataDevolucao: '2026-05-15',
        ocasiao: TipoOcasiao.CASAMENTO,
        itens: [{trajeId: 10}],
    };

    it('não lança erro quando todos os dados são válidos', () => {
        expect(() => validarDadosCriacaoAluguel(dadosValidos)).not.toThrow();
    });

    it('rejeita cliente inválido', () => {
        expect(() => validarDadosCriacaoAluguel({...dadosValidos, clienteId: 0})).toThrow(
            'Cliente inválido'
        );
        expect(() => validarDadosCriacaoAluguel({...dadosValidos, clienteId: -1})).toThrow(
            'Cliente inválido'
        );
    });

    it('rejeita quando datas estiverem ausentes', () => {
        expect(() => validarDadosCriacaoAluguel({...dadosValidos, dataRetirada: ''})).toThrow(
            'Datas de retirada e devolução são obrigatórias'
        );
        expect(() => validarDadosCriacaoAluguel({...dadosValidos, dataDevolucao: ''})).toThrow(
            'Datas de retirada e devolução são obrigatórias'
        );
    });

    it('rejeita quando data de devolução for anterior ou igual à retirada', () => {
        expect(() =>
            validarDadosCriacaoAluguel({...dadosValidos, dataDevolucao: '2026-05-09'})
        ).toThrow('Data de devolução deve ser após a data de retirada');
        expect(() =>
            validarDadosCriacaoAluguel({...dadosValidos, dataDevolucao: '2026-05-10'})
        ).toThrow('Data de devolução deve ser após a data de retirada');
    });

    it('rejeita quando ocasião estiver ausente', () => {
        expect(() =>
            validarDadosCriacaoAluguel({...dadosValidos, ocasiao: undefined as unknown as TipoOcasiao})
        ).toThrow('Ocasião é obrigatória');
    });

    it('rejeita quando não houver itens', () => {
        expect(() => validarDadosCriacaoAluguel({...dadosValidos, itens: []})).toThrow(
            'Pelo menos um item deve ser adicionado ao aluguel'
        );
        expect(() =>
            validarDadosCriacaoAluguel({...dadosValidos, itens: undefined as unknown as []})
        ).toThrow('Pelo menos um item deve ser adicionado ao aluguel');
    });
});

describe('validarDadosAtualizacaoAluguel', () => {
    const dadosValidos: AluguelUpdateRequest = {
        dataRetirada: '2026-05-10',
        dataDevolucao: '2026-05-15',
        ocasiao: TipoOcasiao.CASAMENTO,
        status: StatusAluguel.ATIVO,
        itens: [{trajeId: 10}],
    };

    it('não lança erro quando todos os dados são válidos', () => {
        expect(() => validarDadosAtualizacaoAluguel(dadosValidos)).not.toThrow();
    });

    it('rejeita quando datas estiverem ausentes', () => {
        expect(() => validarDadosAtualizacaoAluguel({...dadosValidos, dataRetirada: ''})).toThrow(
            'Datas de retirada e devolução são obrigatórias'
        );
        expect(() => validarDadosAtualizacaoAluguel({...dadosValidos, dataDevolucao: ''})).toThrow(
            'Datas de retirada e devolução são obrigatórias'
        );
    });

    it('rejeita quando data de devolução for anterior ou igual à retirada', () => {
        expect(() =>
            validarDadosAtualizacaoAluguel({...dadosValidos, dataDevolucao: '2026-05-09'})
        ).toThrow('Data de devolução deve ser após a data de retirada');
        expect(() =>
            validarDadosAtualizacaoAluguel({...dadosValidos, dataDevolucao: '2026-05-10'})
        ).toThrow('Data de devolução deve ser após a data de retirada');
    });

    it('rejeita quando ocasião estiver ausente', () => {
        expect(() =>
            validarDadosAtualizacaoAluguel({
                ...dadosValidos,
                ocasiao: undefined as unknown as TipoOcasiao,
            })
        ).toThrow('Ocasião é obrigatória');
    });

    it('rejeita quando status estiver ausente', () => {
        expect(() =>
            validarDadosAtualizacaoAluguel({
                ...dadosValidos,
                status: undefined as unknown as StatusAluguel,
            })
        ).toThrow('Status é obrigatório');
    });

    it('rejeita quando não houver itens', () => {
        expect(() => validarDadosAtualizacaoAluguel({...dadosValidos, itens: []})).toThrow(
            'Pelo menos um item deve estar associado ao aluguel'
        );
        expect(() =>
            validarDadosAtualizacaoAluguel({...dadosValidos, itens: undefined as unknown as []})
        ).toThrow('Pelo menos um item deve estar associado ao aluguel');
    });
});

describe('aplicarPadraoFiltrosAluguel', () => {
    it('usa status ATIVO como padrão quando status não for informado', () => {
        const resultado = aplicarPadraoFiltrosAluguel({ocasiao: TipoOcasiao.CASAMENTO});

        expect(resultado).toEqual({ocasiao: TipoOcasiao.CASAMENTO, status: StatusAluguel.ATIVO});
    });

    it('respeita status explicitamente informado', () => {
        const resultado = aplicarPadraoFiltrosAluguel({status: StatusAluguel.CONCLUIDO});

        expect(resultado).toEqual({status: StatusAluguel.CONCLUIDO});
    });

    it('respeita filtro "Todos" (status indefinido explicitamente)', () => {
        const resultado = aplicarPadraoFiltrosAluguel({status: undefined, clienteId: 1});

        expect(resultado.status).toBeUndefined();
        expect(resultado.clienteId).toBe(1);
    });
});
