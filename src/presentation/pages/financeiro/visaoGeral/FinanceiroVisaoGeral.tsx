import {AvisoPreview} from '@/presentation/components/feedback';
import {Card} from '@/presentation/components/layout';
import {CartaoMetrica, GraficoBarraMock} from '@/presentation/components';
import styles from '@/presentation/pages/financeiro/visaoGeral/FinanceiroVisaoGeral.module.css';
import {ArrowDownCircle, ArrowUpCircle, Scale, Wallet} from 'lucide-react';

const SALDO_MENSAL_MOCK = [
    {rotulo: 'Jun', valor: 3200},
    {rotulo: 'Jul', valor: 4100},
    {rotulo: 'Ago', valor: 2800},
    {rotulo: 'Set', valor: 5600},
    {rotulo: 'Out', valor: 4700},
    {rotulo: 'Nov', valor: 6200},
];

export function FinanceiroVisaoGeral() {
    return (
        <div className={styles.pagina}>
            <header className={styles.cabecalho}>
                <h1>Visão Geral</h1>
                <p>Indicadores financeiros consolidados do ateliê</p>
            </header>

            <AvisoPreview
                mensagem="Pré-visualização de layout — os valores exibidos são ilustrativos até que o relatório financeiro do backend esteja disponível."/>

            <div className={styles.grade}>
                <CartaoMetrica
                    icone={<ArrowUpCircle size={20} strokeWidth={1.5}/>}
                    valor="R$ 14.800"
                    rotulo="Receita no mês"
                />
                <CartaoMetrica
                    icone={<ArrowDownCircle size={20} strokeWidth={1.5}/>}
                    valor="R$ 8.600"
                    rotulo="Despesas no mês"
                />
                <CartaoMetrica
                    icone={<Scale size={20} strokeWidth={1.5}/>}
                    valor="R$ 6.200"
                    rotulo="Saldo líquido"
                />
                <CartaoMetrica
                    icone={<Wallet size={20} strokeWidth={1.5}/>}
                    valor="R$ 2.350"
                    rotulo="A receber em atraso"
                    tom="aviso"
                />
            </div>

            <Card titulo="Saldo líquido mensal">
                <GraficoBarraMock
                    dados={SALDO_MENSAL_MOCK}
                    ariaLabel="Saldo líquido mensal ilustrativo, de junho a novembro"
                />
            </Card>
        </div>
    );
}
