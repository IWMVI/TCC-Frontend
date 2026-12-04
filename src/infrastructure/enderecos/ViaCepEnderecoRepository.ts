import {SiglaEstado} from '@domain/entidades/clientes/Cliente';
import {EnderecoCep} from '@domain/types/EnderecoCep';
import {IEnderecoCepRepository} from '@domain/interfaces';

interface RespostaViaCep {
    erro?: boolean;
    logradouro?: string;
    bairro?: string;
    localidade?: string;
    uf?: string;
}

export class ViaCepEnderecoRepository implements IEnderecoCepRepository {
    async buscarPorCep(cep: string): Promise<EnderecoCep | null> {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        if (!resposta.ok) throw new Error(`Falha ao consultar CEP: HTTP ${resposta.status}`);

        const dados = (await resposta.json()) as RespostaViaCep;
        const estado = Object.values(SiglaEstado).find((sigla) => sigla === dados.uf);
        if (dados.erro || !estado) return null;

        return {
            logradouro: dados.logradouro ?? '',
            bairro: dados.bairro ?? '',
            cidade: dados.localidade ?? '',
            estado,
        };
    }
}
