import {AvisoPreview} from '@/presentation/components/feedback';
import {BadgeStatusValor, Card, Coluna, Tabela} from '@/presentation/components';
import styles from '@/presentation/pages/financeiro/contasReceber/FinanceiroContasReceber.module.css';

interface ContaReceber {
    id: number;
    cliente: string;
    referencia: string;
    vencimento: string;
    valor: string;
    status: 'Recebido' | 'Pendente' | 'Atrasado';
}

const CONTAS_MOCK: ContaReceber[] = [
    {
        id: 1,
        cliente: 'Mariana Alves',
        referencia: 'Aluguel #104',
        vencimento: '08/12/2026',
        valor: 'R$ 450,00',
        status: 'Pendente',
    },
    {
        id: 2,
        cliente: 'Carlos Eduardo',
        referencia: 'Aluguel #098',
        vencimento: '22/11/2026',
        valor: 'R$ 680,00',
        status: 'Atrasado',
    },
    {
        id: 3,
        cliente: 'Fernanda Lima',
        referencia: 'Aluguel #091',
        vencimento: '02/11/2026',
        valor: 'R$ 320,00',
        status: 'Recebido',
    },
];

const colunas: Coluna<ContaReceber>[] = [
    {chave: 'id', titulo: 'ID', width: '60px'},
    {chave: 'cliente', titulo: 'Cliente', tipo: 'texto'},
    {chave: 'referencia', titulo: 'Referência', tipo: 'texto'},
    {chave: 'vencimento', titulo: 'Vencimento'},
    {chave: 'valor', titulo: 'Valor', tipo: 'numero'},
    {
        chave: 'status',
        titulo: 'Status',
        render: (conta) => <BadgeStatusValor status={conta.status}/>,
    },
];

export function FinanceiroContasReceber() {
    return (
        <div className={styles.pagina}>
            <header className={styles.cabecalho}>
                <h1>Contas a Receber</h1>
                <p>Recebimentos pendentes de clientes e aluguéis</p>
            </header>

            <AvisoPreview
                mensagem="Pré-visualização de layout — os lançamentos exibidos são fictícios; o backend financeiro ainda não está disponível."/>

            <Card>
                <Tabela colunas={colunas} dados={CONTAS_MOCK} preencherLinhas={false}/>
            </Card>
        </div>
    );
}
