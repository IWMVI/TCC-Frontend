import {AvisoPreview} from '@/presentation/components/feedback';
import {Card} from '@/presentation/components/layout';
import {GraficoBarraMock} from '@/presentation/components';
import styles from '@/presentation/pages/financeiro/fluxoCaixa/FinanceiroFluxoCaixa.module.css';

const ENTRADAS_MOCK = [
    {rotulo: 'Jun', valor: 8400},
    {rotulo: 'Jul', valor: 10200},
    {rotulo: 'Ago', valor: 9100},
    {rotulo: 'Set', valor: 12600},
    {rotulo: 'Out', valor: 11300},
    {rotulo: 'Nov', valor: 14800},
];

const SAIDAS_MOCK = [
    {rotulo: 'Jun', valor: 5200},
    {rotulo: 'Jul', valor: 6100},
    {rotulo: 'Ago', valor: 6300},
    {rotulo: 'Set', valor: 7000},
    {rotulo: 'Out', valor: 6600},
    {rotulo: 'Nov', valor: 8600},
];

export function FinanceiroFluxoCaixa() {
    return (
        <div className={styles.pagina}>
            <header className={styles.cabecalho}>
                <h1>Fluxo de Caixa</h1>
                <p>Entradas e saídas ao longo do tempo</p>
            </header>

            <AvisoPreview
                mensagem="Pré-visualização de layout — os valores exibidos são ilustrativos até que o backend financeiro esteja disponível."/>

            <Card titulo="Entradas por mês">
                <GraficoBarraMock
                    dados={ENTRADAS_MOCK}
                    ariaLabel="Entradas mensais ilustrativas, de junho a novembro"
                />
            </Card>

            <Card titulo="Saídas por mês">
                <GraficoBarraMock
                    dados={SAIDAS_MOCK}
                    ariaLabel="Saídas mensais ilustrativas, de junho a novembro"
                />
            </Card>
        </div>
    );
}
