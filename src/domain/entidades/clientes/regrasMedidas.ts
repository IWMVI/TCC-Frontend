import {MedidaFemininaRequest, MedidaMasculinaRequest} from './Cliente';

const CAMPOS_ESPECIFICOS_FEMININOS = [
    'alturaBusto',
    'raioBusto',
    'corpo',
    'ombro',
    'decote',
    'quadril',
    'comprimentoVestido',
] as const;

const CAMPOS_ESPECIFICOS_MASCULINOS = ['colarinho', 'barra', 'torax'] as const;

const CAMPOS_COMUNS = ['cintura', 'manga'] as const;

function algumCampoPreenchido(medidas: Record<string, number>, campos: readonly string[]): boolean {
    return campos.some((campo) => (medidas[campo] ?? 0) > 0);
}

export interface MedidasParaSalvar {
    salvarFeminina: boolean;
    salvarMasculina: boolean;
}

/**
 * Decide, a partir do tipo de pessoa, sexo e medidas preenchidas, quais
 * registros de medida (feminina/masculina) devem ser persistidos. Pessoa
 * jurídica pode ter ambos preenchidos simultaneamente; pessoa física segue
 * o sexo informado.
 */
export function determinarMedidasParaSalvar(
    tipoPessoa: 'fisica' | 'juridica',
    sexo: 'masculino' | 'feminino',
    medidas: Record<string, number>
): MedidasParaSalvar {
    if (tipoPessoa === 'fisica') {
        return sexo === 'feminino'
            ? {salvarFeminina: true, salvarMasculina: false}
            : {salvarFeminina: false, salvarMasculina: true};
    }

    const temMedidasFemininas = algumCampoPreenchido(medidas, CAMPOS_ESPECIFICOS_FEMININOS);
    const temMedidasMasculinas = algumCampoPreenchido(medidas, CAMPOS_ESPECIFICOS_MASCULINOS);
    const temMedidasComuns = algumCampoPreenchido(medidas, CAMPOS_COMUNS);

    return {
        salvarFeminina: temMedidasFemininas || (temMedidasMasculinas && temMedidasComuns),
        salvarMasculina: temMedidasMasculinas,
    };
}

function centesimosParaDecimal(valorEmCentesimos: number): number {
    return parseFloat((valorEmCentesimos / 100).toFixed(2));
}

export function construirPayloadMedidaFeminina(
    clienteId: number,
    medidas: Record<string, number>
): MedidaFemininaRequest {
    return {
        clienteId,
        cintura: centesimosParaDecimal(medidas['cintura'] ?? 0),
        manga: centesimosParaDecimal(medidas['manga'] ?? 0),
        alturaBusto: centesimosParaDecimal(medidas['alturaBusto'] ?? 0),
        raioBusto: centesimosParaDecimal(medidas['raioBusto'] ?? 0),
        corpo: centesimosParaDecimal(medidas['corpo'] ?? 0),
        ombro: centesimosParaDecimal(medidas['ombro'] ?? 0),
        decote: centesimosParaDecimal(medidas['decote'] ?? 0),
        quadril: centesimosParaDecimal(medidas['quadril'] ?? 0),
        comprimentoVestido: centesimosParaDecimal(medidas['comprimentoVestido'] ?? 0),
    };
}

export function construirPayloadMedidaMasculina(
    clienteId: number,
    medidas: Record<string, number>
): MedidaMasculinaRequest {
    return {
        clienteId,
        cintura: centesimosParaDecimal(medidas['cintura'] ?? 0),
        manga: centesimosParaDecimal(medidas['manga'] ?? 0),
        colarinho: centesimosParaDecimal(medidas['colarinho'] ?? 0),
        barra: centesimosParaDecimal(medidas['barra'] ?? 0),
        torax: centesimosParaDecimal(medidas['torax'] ?? 0),
    };
}
