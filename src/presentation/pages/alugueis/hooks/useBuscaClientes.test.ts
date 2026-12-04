import {act, renderHook} from '@testing-library/react';
import {clienteRepository} from '@presentation/dependencies/clientes';
import {useBuscaClientes} from './useBuscaClientes';

jest.mock('@presentation/dependencies/clientes', () => ({
    clienteRepository: {listar: jest.fn()},
}));

function deferred<T>() {
    let resolve!: (value: T) => void;
    const promise = new Promise<T>((resolver) => {
        resolve = resolver;
    });
    return {promise, resolve};
}

describe('useBuscaClientes', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.clearAllMocks();
    });

    afterEach(() => jest.useRealTimers());

    it('ignora uma resposta antiga que termina depois da busca mais recente', async () => {
        const buscaAntiga = deferred<any>();
        const buscaRecente = deferred<any>();
        jest
            .mocked(clienteRepository.listar)
            .mockReturnValueOnce(buscaAntiga.promise)
            .mockReturnValueOnce(buscaRecente.promise);

        const {result} = renderHook(() => useBuscaClientes(false));

        act(() => result.current.setTermoBuscaNome('Ana'));
        act(() => jest.advanceTimersByTime(300));
        expect(clienteRepository.listar).toHaveBeenNthCalledWith(1, 'Ana', 0, 50);

        act(() => result.current.setTermoBuscaNome('Anabela'));
        act(() => jest.advanceTimersByTime(300));
        expect(clienteRepository.listar).toHaveBeenNthCalledWith(2, 'Anabela', 0, 50);

        await act(async () => {
            buscaRecente.resolve({content: [{id: 2, nome: 'Anabela'}]});
            await buscaRecente.promise;
        });
        await act(async () => {
            buscaAntiga.resolve({content: [{id: 1, nome: 'Ana'}]});
            await buscaAntiga.promise;
        });

        expect(result.current.clientes).toEqual([{id: 2, nome: 'Anabela'}]);
    });
});
