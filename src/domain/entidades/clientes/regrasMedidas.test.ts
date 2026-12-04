import {
    construirPayloadMedidaFeminina,
    construirPayloadMedidaMasculina,
    determinarMedidasParaSalvar,
} from './regrasMedidas';

describe('determinarMedidasParaSalvar', () => {
    it('pessoa física feminina sempre salva apenas feminina', () => {
        expect(determinarMedidasParaSalvar('fisica', 'feminino', {})).toEqual({
            salvarFeminina: true,
            salvarMasculina: false,
        });
    });

    it('pessoa física masculina sempre salva apenas masculina', () => {
        expect(determinarMedidasParaSalvar('fisica', 'masculino', {})).toEqual({
            salvarFeminina: false,
            salvarMasculina: true,
        });
    });

    it('pessoa jurídica com campo específico feminino preenchido salva feminina', () => {
        const resultado = determinarMedidasParaSalvar('juridica', 'feminino', {alturaBusto: 90});
        expect(resultado).toEqual({salvarFeminina: true, salvarMasculina: false});
    });

    it('pessoa jurídica com campo específico masculino preenchido salva masculina', () => {
        const resultado = determinarMedidasParaSalvar('juridica', 'feminino', {colarinho: 40});
        expect(resultado).toEqual({salvarFeminina: false, salvarMasculina: true});
    });

    it('pessoa jurídica com ambos específicos preenchidos salva ambas', () => {
        const resultado = determinarMedidasParaSalvar('juridica', 'feminino', {
            alturaBusto: 90,
            colarinho: 40,
        });
        expect(resultado).toEqual({salvarFeminina: true, salvarMasculina: true});
    });

    it('pessoa jurídica só com medida masculina específica e campo comum salva feminina também', () => {
        const resultado = determinarMedidasParaSalvar('juridica', 'feminino', {
            colarinho: 40,
            cintura: 70,
        });
        expect(resultado).toEqual({salvarFeminina: true, salvarMasculina: true});
    });

    it('pessoa jurídica sem nenhuma medida preenchida não salva nenhuma', () => {
        const resultado = determinarMedidasParaSalvar('juridica', 'feminino', {});
        expect(resultado).toEqual({salvarFeminina: false, salvarMasculina: false});
    });

    it('pessoa jurídica apenas com campos comuns preenchidos não salva nenhuma', () => {
        const resultado = determinarMedidasParaSalvar('juridica', 'feminino', {
            cintura: 70,
            manga: 60,
        });
        expect(resultado).toEqual({salvarFeminina: false, salvarMasculina: false});
    });
});

describe('construirPayloadMedidaFeminina', () => {
    it('converte centésimos para decimal e preenche o clienteId', () => {
        const payload = construirPayloadMedidaFeminina(5, {
            cintura: 7050,
            manga: 6000,
            alturaBusto: 9000,
        });

        expect(payload).toEqual({
            clienteId: 5,
            cintura: 70.5,
            manga: 60,
            alturaBusto: 90,
            raioBusto: 0,
            corpo: 0,
            ombro: 0,
            decote: 0,
            quadril: 0,
            comprimentoVestido: 0,
        });
    });
});

describe('construirPayloadMedidaMasculina', () => {
    it('converte centésimos para decimal e preenche o clienteId', () => {
        const payload = construirPayloadMedidaMasculina(5, {
            cintura: 8000,
            colarinho: 4050,
        });

        expect(payload).toEqual({
            clienteId: 5,
            cintura: 80,
            manga: 0,
            colarinho: 40.5,
            barra: 0,
            torax: 0,
        });
    });
});
