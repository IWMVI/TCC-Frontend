import {AtualizarClienteUseCase} from '@/application/clientes/AtualizarClienteUseCase';
import {IClienteRepository} from '@domain/interfaces';
import {ClienteRequest, ClienteResponse, SiglaEstado} from '@domain/entidades';
import {FalhaConexao, FalhaRequisicao} from '@infrastructure/api/shared/erros';

import {RecursoNaoEncontrado} from '@domain/erros';

describe('AtualizarClienteUseCase', () => {
  let mockClienteRepositorio: jest.Mocked<IClienteRepository>;
  let useCase: AtualizarClienteUseCase;

  beforeEach(() => {
    mockClienteRepositorio = {
      criar: jest.fn(),
      listar: jest.fn(),
      listarTodos: jest.fn(),
      buscarPorId: jest.fn(),
      atualizar: jest.fn(),
      deletar: jest.fn(),
      listarExcluidos: jest.fn(),
      listarTodosExcluidos: jest.fn(),
      recuperarCliente: jest.fn(),
    };

    useCase = new AtualizarClienteUseCase(mockClienteRepositorio);
  });

  const clienteRequest: ClienteRequest = {
    nome: 'João da Silva',
    cpfCnpj: '12345678901',
    email: 'joao@email.com',
    celular: '11999999999',
    endereco: {
      cep: '01001000',
      logradouro: 'Rua Exemplo',
      numero: '100',
      cidade: 'São Paulo',
      bairro: 'Centro',
      estado: 'SP' as unknown as string,
      complemento: 'Sala 1',
    },
  };

  const clienteAtualizado: ClienteResponse = {
    id: 1,
    nome: 'João da Silva Atualizado',
    cpfCnpj: '12345678901',
    email: 'joao@email.com',
    celular: '11999999999',
    sexo: 'MASCULINO',
    endereco: {
      cep: '01001000',
      logradouro: 'Rua Exemplo',
      numero: '100',
      cidade: 'São Paulo',
      bairro: 'Centro',
      estado: 'SP' as SiglaEstado,
      complemento: 'Sala 1',
    },
    dataCadastro: '2024-01-01',
  };

  describe('executar', () => {
    it('deve atualizar cliente com sucesso quando dados forem válidos', async () => {
      // Arrange
      mockClienteRepositorio.atualizar.mockResolvedValue(clienteAtualizado);

      // Act
      const resultado = await useCase.executar(1, clienteRequest);

      // Assert
      expect(resultado).toEqual(clienteAtualizado);
      expect(mockClienteRepositorio.atualizar).toHaveBeenCalledWith(1, clienteRequest);
      expect(mockClienteRepositorio.atualizar).toHaveBeenCalledTimes(1);
    });

    it('deve lançar RecursoNaoEncontrado quando cliente não existir', async () => {
      // Arrange
        mockClienteRepositorio.atualizar.mockRejectedValue(new RecursoNaoEncontrado('Cliente', 999));

      // Act & Assert
      await expect(useCase.executar(999, clienteRequest)).rejects.toThrow(RecursoNaoEncontrado);
      expect(mockClienteRepositorio.atualizar).toHaveBeenCalledWith(999, clienteRequest);
    });

      it('deve propagar falha de requisição do repositório', async () => {
      // Arrange
      mockClienteRepositorio.atualizar.mockRejectedValue(
        new FalhaRequisicao('Erro ao atualizar cliente', 400)
      );

      // Act & Assert
          await expect(useCase.executar(1, clienteRequest)).rejects.toThrow(FalhaRequisicao);
      expect(mockClienteRepositorio.atualizar).toHaveBeenCalledWith(1, clienteRequest);
    });

      it('deve propagar falha de conexão do repositório', async () => {
      // Arrange
      mockClienteRepositorio.atualizar.mockRejectedValue(new FalhaConexao());

      // Act & Assert
          await expect(useCase.executar(1, clienteRequest)).rejects.toThrow(FalhaConexao);
    });

    it('deve chamar repositório exatamente uma vez', async () => {
      // Arrange
      mockClienteRepositorio.atualizar.mockResolvedValue(clienteAtualizado);

      // Act
      await useCase.executar(1, clienteRequest);

      // Assert
      expect(mockClienteRepositorio.atualizar).toHaveBeenCalledTimes(1);
    });
  });
});

