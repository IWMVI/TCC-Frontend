import {AlertTriangle, ClipboardList, ClockAlert, Shirt, ShoppingBag, Users} from 'lucide-react';
import {CartaoMetrica} from '@/presentation/components/data/CartaoMetrica';
import {GraficoBarraMock} from '@/presentation/components/data/GraficoBarraMock';
import {useMetricasDashboard} from '@/presentation/pages/dashboard/hooks/useMetricasDashboard';
import styles from '@/presentation/pages/dashboard/Dashboard.module.css';

const RECEITA_MENSAL_MOCK = [
    {rotulo: 'Jun', valor: 8400},
    {rotulo: 'Jul', valor: 10200},
    {rotulo: 'Ago', valor: 9100},
    {rotulo: 'Set', valor: 12600},
    {rotulo: 'Out', valor: 11300},
    {rotulo: 'Nov', valor: 14800},
];

export function Dashboard() {
    const {metricas, estaCarregando, erro} = useMetricasDashboard();

    return (
        <div className={styles.dashboard}>
            <section className={styles.dashboard__boas_vindas}>
                <h1 className={styles.dashboard__titulo}>Bem-vindo(a).</h1>
                <p className={styles.dashboard__subtitulo}>Um retrato rápido da operação, hoje.</p>
            </section>

            {erro && <p className={styles.dashboard__aviso}>{erro}</p>}

            <section className={styles.dashboard__secao} aria-label="Clientes e trajes">
                <h2 className={styles.dashboard__secao_titulo}>Cadastro</h2>
                <div className={styles.dashboard__grade}>
                    <CartaoMetrica
                        icone={<Users size={22} strokeWidth={1.5}/>}
                        valor={metricas.totalClientes}
                        rotulo="Clientes cadastrados"
                        estaCarregando={estaCarregando}
                    />
                    <CartaoMetrica
                        icone={<Shirt size={22} strokeWidth={1.5}/>}
                        valor={metricas.totalTrajes}
                        rotulo="Trajes no acervo"
                        estaCarregando={estaCarregando}
                    />
                    <CartaoMetrica
                        icone={<ShoppingBag size={22} strokeWidth={1.5}/>}
                        valor={metricas.trajesDisponiveis}
                        rotulo="Trajes disponíveis agora"
                        estaCarregando={estaCarregando}
                    />
                </div>
            </section>

            <section className={styles.dashboard__secao} aria-label="Aluguéis">
                <h2 className={styles.dashboard__secao_titulo}>Aluguéis</h2>
                <div className={styles.dashboard__grade}>
                    <CartaoMetrica
                        icone={<ClipboardList size={22} strokeWidth={1.5}/>}
                        valor={metricas.alugueisAtivos}
                        rotulo="Aluguéis em andamento"
                        estaCarregando={estaCarregando}
                    />
                    <CartaoMetrica
                        icone={<ClockAlert size={22} strokeWidth={1.5}/>}
                        valor={metricas.alugueisEmAtraso}
                        rotulo="Devoluções em atraso"
                        estaCarregando={estaCarregando}
                        tom={metricas.alugueisEmAtraso > 0 ? 'aviso' : 'neutro'}
                    />
                </div>
            </section>

            <section className={styles.dashboard__secao} aria-label="Financeiro">
                <h2 className={styles.dashboard__secao_titulo}>Financeiro</h2>
                <div className={styles.dashboard__pendente}>
                    <AlertTriangle size={18} strokeWidth={1.5} aria-hidden="true"/>
                    <p>
                        Receita e indicadores financeiros reais aparecem aqui assim que o relatório financeiro
                        do backend estiver disponível. O gráfico abaixo é um exemplo ilustrativo de como a
                        receita mensal será exibida.
                    </p>
                </div>
                <div className={styles.dashboard__grafico}>
                    <div className={styles.dashboard__grafico_cabecalho}>
                        <span>Receita mensal</span>
                        <span className={styles.dashboard__grafico_selo}>Dados ilustrativos</span>
                    </div>
                    <GraficoBarraMock
                        dados={RECEITA_MENSAL_MOCK}
                        ariaLabel="Receita mensal ilustrativa, de junho a novembro"
                    />
                </div>
            </section>
        </div>
    );
}
