import {FalhaValidacao} from '@/domain/erros';
import {TrajeRequest} from './Traje';

export const MENSAGENS_VALIDACAO_TRAJE = {
    nomeObrigatorio: 'Nome é obrigatório',
    tecidoObrigatorio: 'Tecido é obrigatório',
    tipoObrigatorio: 'Tipo do traje é obrigatório',
    tamanhoObrigatorio: 'Tamanho é obrigatório',
    corObrigatoria: 'Cor é obrigatória',
    texturaObrigatoria: 'Textura é obrigatória',
    statusObrigatorio: 'Status é obrigatório',
    sexoObrigatorio: 'Sexo é obrigatório',
    condicaoObrigatoria: 'Condição é obrigatória',
    precoInvalido: 'Preço deve ser maior que zero',
} as const;

export function validarDadosTraje(dados: TrajeRequest): void {
    const erros: Record<string, string[]> = {};

    if (!dados.nome?.trim()) erros.nome = [MENSAGENS_VALIDACAO_TRAJE.nomeObrigatorio];
    if (!dados.tecido) erros.tecido = [MENSAGENS_VALIDACAO_TRAJE.tecidoObrigatorio];
    if (!dados.tipo) erros.tipo = [MENSAGENS_VALIDACAO_TRAJE.tipoObrigatorio];
    if (!dados.tamanho) erros.tamanho = [MENSAGENS_VALIDACAO_TRAJE.tamanhoObrigatorio];
    if (!dados.cor) erros.cor = [MENSAGENS_VALIDACAO_TRAJE.corObrigatoria];
    if (!dados.textura) erros.textura = [MENSAGENS_VALIDACAO_TRAJE.texturaObrigatoria];
    if (!dados.status) erros.status = [MENSAGENS_VALIDACAO_TRAJE.statusObrigatorio];
    if (!dados.genero) erros.genero = [MENSAGENS_VALIDACAO_TRAJE.sexoObrigatorio];
    if (!dados.condicao) erros.condicao = [MENSAGENS_VALIDACAO_TRAJE.condicaoObrigatoria];
    if (dados.valorItem <= 0) erros.valorItem = [MENSAGENS_VALIDACAO_TRAJE.precoInvalido];

    if (Object.keys(erros).length > 0) {
        throw new FalhaValidacao('Dados do traje inválidos', erros);
    }
}
