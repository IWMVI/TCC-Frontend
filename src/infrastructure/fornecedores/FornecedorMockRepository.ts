import {FornecedorRequest, FornecedorResponse, TipoFornecimento} from '@/domain/entidades';
import {IFornecedorRepository} from '@/domain/interfaces/fornecedores/IFornecedorRepository';
import {PaginacaoResultado} from '@domain/types/PaginacaoResultado';
import {paginarLista} from '@domain/constants/comuns/paginacao';

let proximoId = 4;

let fornecedores: FornecedorResponse[] = [
    {
        id: 1,
        nome: 'Tecidos Bella Vista',
        cpfCnpj: '12.345.678/0001-90',
        email: 'contato@bellavista.com',
        telefone: '(11) 3456-7890',
        endereco: 'Rua dos Tecidos, 450 — São Paulo/SP',
        tipoFornecimento: TipoFornecimento.TECIDOS,
        dataCadastro: '2026-03-10',
    },
    {
        id: 2,
        nome: 'Aviamentos São Jorge',
        cpfCnpj: '23.456.789/0001-01',
        email: 'vendas@saojorge.com',
        telefone: '(11) 2345-6789',
        endereco: 'Av. das Confecções, 1200 — São Paulo/SP',
        tipoFornecimento: TipoFornecimento.AVIAMENTOS,
        dataCadastro: '2026-05-22',
    },
    {
        id: 3,
        nome: 'Lavanderia Ipê',
        cpfCnpj: '34.567.890/0001-12',
        email: 'contato@lavanderiaipe.com',
        telefone: '(11) 9876-5432',
        endereco: 'Rua do Ipê, 88 — São Paulo/SP',
        tipoFornecimento: TipoFornecimento.SERVICOS,
        dataCadastro: '2026-07-14',
    },
];

function normalizar(valor: string): string {
    return valor
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{M}/gu, '');
}

export class FornecedorMockRepository implements IFornecedorRepository {
    async listar(busca?: string, pagina = 0, tamanho = 10): Promise<PaginacaoResultado<FornecedorResponse>> {
        const termo = busca ? normalizar(busca) : '';
        const filtrados = termo
            ? fornecedores.filter(
                (f) => normalizar(f.nome).includes(termo) || normalizar(f.cpfCnpj).includes(termo),
            )
            : fornecedores;

        const content = paginarLista(filtrados, pagina, tamanho);

        return {
            content,
            totalElements: filtrados.length,
            totalPages: Math.max(Math.ceil(filtrados.length / tamanho), 1),
            size: tamanho,
            number: pagina,
        };
    }

    async buscarPorId(id: number): Promise<FornecedorResponse> {
        const fornecedor = fornecedores.find((f) => f.id === id);
        if (!fornecedor) {
            throw new Error('Fornecedor não encontrado');
        }
        return fornecedor;
    }

    async criar(dados: FornecedorRequest): Promise<FornecedorResponse> {
        const novoFornecedor: FornecedorResponse = {
            ...dados,
            id: proximoId++,
            dataCadastro: new Date().toISOString().slice(0, 10),
        };
        fornecedores = [...fornecedores, novoFornecedor];
        return novoFornecedor;
    }

    async atualizar(id: number, dados: FornecedorRequest): Promise<FornecedorResponse> {
        const existente = fornecedores.find((f) => f.id === id);
        if (!existente) {
            throw new Error('Fornecedor não encontrado');
        }
        const atualizado: FornecedorResponse = {...existente, ...dados};
        fornecedores = fornecedores.map((f) => (f.id === id ? atualizado : f));
        return atualizado;
    }

    async deletar(id: number): Promise<void> {
        fornecedores = fornecedores.filter((f) => f.id !== id);
    }
}
