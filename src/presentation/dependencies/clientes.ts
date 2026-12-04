import {ClienteApiRepository} from '@infrastructure/api';
import {IClienteRepository, IMedidasClienteRepository} from '@domain/interfaces';
import {
    AtualizarClienteUseCase,
    BuscarClientePorIdUseCase,
    CriarClienteUseCase,
    DeletarClienteUseCase,
    ListarClientesExcluidosUseCase,
    ListarClientesUseCase,
    RecuperarClienteUseCase,
} from '@application/clientes';

const clienteApiRepository = new ClienteApiRepository();
export const clienteRepositorio: IClienteRepository = clienteApiRepository;
export const medidasClienteRepositorio: IMedidasClienteRepository = clienteApiRepository;
export const criarClienteUseCase = new CriarClienteUseCase(clienteRepositorio);
export const buscarClienteUseCase = new BuscarClientePorIdUseCase(clienteRepositorio);
export const atualizarClienteUseCase = new AtualizarClienteUseCase(clienteRepositorio);
export const listarClientesUseCase = new ListarClientesUseCase(clienteRepositorio);
export const deletarClienteUseCase = new DeletarClienteUseCase(clienteRepositorio);
export const listarClientesExcluidosUseCase = new ListarClientesExcluidosUseCase(clienteRepositorio);
export const recuperarClienteUseCase = new RecuperarClienteUseCase(clienteRepositorio);
