import {ClienteApiRepository} from '@infrastructure/api';
import {
    IClienteRepository,
    IEnderecoCepRepository,
    IMedidasClienteRepository,
} from '@domain/interfaces';
import {ViaCepEnderecoRepository} from '@infrastructure/enderecos/ViaCepEnderecoRepository';

const clienteApiRepository = new ClienteApiRepository();
export const clienteRepository: IClienteRepository = clienteApiRepository;
export const medidasClienteRepository: IMedidasClienteRepository = clienteApiRepository;
export const enderecoCepRepository: IEnderecoCepRepository = new ViaCepEnderecoRepository();
