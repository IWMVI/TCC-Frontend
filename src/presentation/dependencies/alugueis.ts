import {AluguelApiRepository} from '@infrastructure/api';
import {IAluguelRepository} from '@domain/interfaces';
import {
    AtualizarAluguelUseCase,
    BuscarAluguelPorIdUseCase,
    CriarAluguelUseCase,
    DeletarAluguelUseCase,
    GerarContratoAluguelUseCase,
    ListarAlugueisUseCase,
    RegistrarDevolucaoUseCase,
} from '@application/alugueis';

export const aluguelRepositorio: IAluguelRepository = new AluguelApiRepository();
export const criarAluguelUseCase = new CriarAluguelUseCase(aluguelRepositorio);
export const buscarAluguelUseCase = new BuscarAluguelPorIdUseCase(aluguelRepositorio);
export const atualizarAluguelUseCase = new AtualizarAluguelUseCase(aluguelRepositorio);
export const listarAlugueisUseCase = new ListarAlugueisUseCase(aluguelRepositorio);
export const deletarAluguelUseCase = new DeletarAluguelUseCase(aluguelRepositorio);
export const gerarContratoUseCase = new GerarContratoAluguelUseCase(aluguelRepositorio);
export const registrarDevolucaoUseCase = new RegistrarDevolucaoUseCase(aluguelRepositorio);
