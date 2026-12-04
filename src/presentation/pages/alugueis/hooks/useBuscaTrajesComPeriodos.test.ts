import {act, renderHook} from '@testing-library/react';
import {trajeRepository} from '@presentation/dependencies/trajes';
import {Traje} from '@domain/entidades';
import {useBuscaTrajesComPeriodos} from './useBuscaTrajesComPeriodos';

jest.mock('@presentation/dependencies/trajes', () => ({
    trajeRepository: {
        listar: jest.fn(),
        buscarPeriodosAlugados: jest.fn(),
    },
}));

function deferred<T>() {
    let resolve!: (value: T) => void;
    const promise = new Promise<T>((resolver) => {
        resolve = resolver;
    });
    return {promise, resolve};
}

function traje(id: number, nome: string): Traje {
    return {
        id,
        codigo: `TRJ-${id}`,
        nome,
        descricao: '',
        tecido: '',
        cor: '',
        tipo: '',
        tamanho: '',
        textura: '',
        status: 'DISPONIVEL',
        genero: '',
        condicao: '',
    };
}

describe('useBuscaTrajesComPeriodos', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.clearAllMocks();
    });

    afterEach(() => jest.useRealTimers());

    it('ignora lista e períodos de uma busca antiga', async () => {
        const listaAntiga = deferred<any>();
        const listaRecente = deferred<any>();
        const periodosAntigos = deferred<any>();
        const periodosRecentes = deferred<any>();
        jest
            .mocked(trajeRepository.listar)
            .mockReturnValueOnce(listaAntiga.promise)
            .mockReturnValueOnce(listaRecente.promise);
        jest
            .mocked(trajeRepository.buscarPeriodosAlugados)
            .mockReturnValueOnce(periodosAntigos.promise)
            .mockReturnValueOnce(periodosRecentes.promise);

        const {result} = renderHook(() => useBuscaTrajesComPeriodos());

        act(() => result.current.setTermoBusca('antigo'));
        act(() => jest.advanceTimersByTime(300));
        await act(async () => {
            listaAntiga.resolve({content: [traje(1, 'Traje antigo')]});
            await listaAntiga.promise;
        });

        act(() => result.current.setTermoBusca('recente'));
        act(() => jest.advanceTimersByTime(300));
        await act(async () => {
            listaRecente.resolve({content: [traje(2, 'Traje recente')]});
            await listaRecente.promise;
        });

        await act(async () => {
            periodosRecentes.resolve([{dataRetirada: '2026-01-10', dataDevolucao: '2026-01-12'}]);
            await periodosRecentes.promise;
        });
        await act(async () => {
            periodosAntigos.resolve([{dataRetirada: '2026-02-10', dataDevolucao: '2026-02-12'}]);
            await periodosAntigos.promise;
        });

        expect(result.current.trajes).toEqual([traje(2, 'Traje recente')]);
        expect(result.current.periodosMap).toEqual({
            2: [{dataRetirada: '2026-01-10', dataDevolucao: '2026-01-12'}],
        });
    });
});
