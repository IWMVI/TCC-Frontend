import styles from '@/presentation/components/data/GraficoBarraMock/GraficoBarraMock.module.css';

export interface PontoGraficoMock {
    rotulo: string;
    valor: number;
}

interface GraficoBarraMockProps {
    dados: PontoGraficoMock[];
    ariaLabel: string;
    formatarValor?: (valor: number) => string;
}

const LARGURA = 480;
const ALTURA = 160;
const PADDING_INFERIOR = 24;
const PADDING_SUPERIOR = 12;
const ALTURA_UTIL = ALTURA - PADDING_INFERIOR - PADDING_SUPERIOR;

function formatarMoedaPadrao(valor: number): string {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 0,
    });
}

export function GraficoBarraMock({
                                     dados,
                                     ariaLabel,
                                     formatarValor = formatarMoedaPadrao,
                                 }: Readonly<GraficoBarraMockProps>) {
    const valorMaximo = Math.max(...dados.map((p) => Math.abs(p.valor)), 1);
    const larguraBarra = LARGURA / dados.length;
    const larguraBarraUtil = larguraBarra * 0.55;

    return (
        <div className={styles.grafico}>
            <svg
                viewBox={`0 0 ${LARGURA} ${ALTURA}`}
                className={styles.svg}
                role="img"
                aria-label={ariaLabel}
            >
                <line
                    x1={0}
                    y1={ALTURA - PADDING_INFERIOR}
                    x2={LARGURA}
                    y2={ALTURA - PADDING_INFERIOR}
                    className={styles.eixo}
                />

                {dados.map((ponto, indice) => {
                    const alturaBarra = (Math.abs(ponto.valor) / valorMaximo) * ALTURA_UTIL;
                    const x = indice * larguraBarra + (larguraBarra - larguraBarraUtil) / 2;
                    const y = ALTURA - PADDING_INFERIOR - alturaBarra;

                    return (
                        <g key={ponto.rotulo}>
                            <rect
                                x={x}
                                y={y}
                                width={larguraBarraUtil}
                                height={alturaBarra}
                                rx={3}
                                className={styles.barra}
                            >
                                <title>{`${ponto.rotulo}: ${formatarValor(ponto.valor)} (ilustrativo)`}</title>
                            </rect>
                            <text
                                x={x + larguraBarraUtil / 2}
                                y={ALTURA - PADDING_INFERIOR + 15}
                                textAnchor="middle"
                                className={styles.rotuloEixo}
                            >
                                {ponto.rotulo}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
