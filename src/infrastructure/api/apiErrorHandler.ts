import {isAxiosError} from 'axios';
import {FalhaConexao, FalhaRequisicao} from '@infrastructure/api/shared/erros';

/**
 * Traduz um erro de chamada HTTP (axios) para um erro de domínio.
 * Centraliza a política de tradução usada por todos os repositórios de API,
 * que continuam responsáveis por mapear 404 para `RecursoNaoEncontrado`
 * com o nome do recurso específico antes de chegar aqui.
 */
export function traduzirErroApi(erro: unknown, mensagemPadrao: string): Error {
  if (isAxiosError(erro)) {
    if (!erro.response) {
      return new FalhaConexao(mensagemPadrao);
    }
    const dados = erro.response.data as Record<string, unknown> | undefined;
    const detalhes = (dados?.message as string) || (dados?.erro as string) || erro.message;
    return new FalhaRequisicao(`${mensagemPadrao}: ${detalhes}`, erro.response.status);
  }
  return new FalhaRequisicao(mensagemPadrao);
}
