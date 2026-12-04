import {AvisoPreview} from '@/presentation/components/feedback';
import {BadgeStatusValor, Botao, Card, Coluna, Tabela} from '@/presentation/components';
import styles from '@/presentation/pages/financeiro/contasPagar/FinanceiroContasPagar.module.css';
import {Plus} from 'lucide-react';

interface ContaPagar {
    id: number;
    fornecedor: string;
    descricao: string;
    vencimento: string;
    valor: string;
    status: 'Pago' | 'Pendente' | 'Atrasado';
}

const CONTAS_MOCK: ContaPagar[] = [
    {
        id: 1,
        fornecedor: 'Tecidos Bella Vista',
        descricao: 'Compra de tecidos',
        vencimento: '05/12/2026',
        valor: 'R$ 1.280,00',
        status: 'Pendente',
    },
    {
        id: 2,
        fornecedor: 'Aviamentos São Jorge',
        descricao: 'Botões e zíperes',
        vencimento: '28/11/2026',
        valor: 'R$ 340,50',
        status: 'Atrasado',
    },
    {
        id: 3,
        fornecedor: 'Lavanderia Ipê',
        descricao: 'Limpeza a seco mensal',
        vencimento: '10/11/2026',
        valor: 'R$ 620,00',
        status: 'Pago',
    },
];

const colunas: Coluna<ContaPagar>[] = [
    {chave: 'id', titulo: 'ID', width: '60px'},
    {chave: 'fornecedor', titulo: 'Fornecedor', tipo: 'texto'},
    {chave: 'descricao', titulo: 'Descrição', tipo: 'texto'},
    {chave: 'vencimento', titulo: 'Vencimento'},
    {chave: 'valor', titulo: 'Valor', tipo: 'numero'},
    {
        chave: 'status',
        titulo: 'Status',
        render: (conta) => <BadgeStatusValor status={conta.status}/>,
    },
];

export function FinanceiroContasPagar() {
    return (
        <div className={styles.pagina}>
            <header className={styles.cabecalho}>
                <div>
                    <h1>Contas a Pagar</h1>
                    <p>Despesas e pagamentos a fornecedores</p>
                </div>
                <Botao disabled>
                    <Plus size={16}/>
                    Nova Conta
                </Botao>
            </header>

            <AvisoPreview
                mensagem="Pré-visualização de layout — os lançamentos exibidos são fictícios; o backend financeiro ainda não está disponível."/>

            <Card>
                <Tabela colunas={colunas} dados={CONTAS_MOCK} preencherLinhas={false}/>
            </Card>
        </div>
    );
}
