import {useEffect, useState} from 'react';
import {NavLink, useLocation} from 'react-router-dom';
import {
    ChevronDown,
    ClipboardList,
    Landmark,
    LayoutDashboard,
    Settings,
    Shirt,
    Truck,
    Users,
} from 'lucide-react';
import styles from '@/presentation/components/layout/Sidebar/Sidebar.module.css';

interface SubitemMenu {
    rota: string;
    titulo: string;
}

interface ItemMenu {
    rota?: string;
    titulo: string;
    icone: typeof LayoutDashboard;
    subitens?: SubitemMenu[];
}

const ITENS_MENU: ItemMenu[] = [
    {rota: '/dashboard', titulo: 'Painel', icone: LayoutDashboard},
    {
        titulo: 'Clientes',
        icone: Users,
        subitens: [
            {rota: '/clientes/novo', titulo: 'Adicionar Cliente'},
            {rota: '/clientes/listar', titulo: 'Listar Clientes'},
        ],
    },
    {
        titulo: 'Trajes',
        icone: Shirt,
        subitens: [
            {rota: '/trajes/novo', titulo: 'Adicionar Traje'},
            {rota: '/trajes/listar', titulo: 'Listar Trajes'},
        ],
    },
    {
        titulo: 'Aluguéis',
        icone: ClipboardList,
        subitens: [
            {rota: '/alugueis/novo', titulo: 'Novo Aluguel'},
            {rota: '/alugueis/listar', titulo: 'Listar Aluguéis'},
        ],
    },
    {
        titulo: 'Fornecedores',
        icone: Truck,
        subitens: [
            {rota: '/fornecedores/novo', titulo: 'Adicionar Fornecedor'},
            {rota: '/fornecedores/listar', titulo: 'Listar Fornecedores'},
        ],
    },
    {
        titulo: 'Financeiro',
        icone: Landmark,
        subitens: [
            {rota: '/financeiro/visao-geral', titulo: 'Visão Geral'},
            {rota: '/financeiro/contas-pagar', titulo: 'Contas a Pagar'},
            {rota: '/financeiro/contas-receber', titulo: 'Contas a Receber'},
            {rota: '/financeiro/fluxo-caixa', titulo: 'Fluxo de Caixa'},
        ],
    },
    {
        titulo: 'Gestão',
        icone: Settings,
        subitens: [
            {rota: '/gestao/usuarios', titulo: 'Usuários e Permissões'},
            {rota: '/gestao/configuracoes', titulo: 'Configurações'},
        ],
    },
];

function secaoAtiva(pathname: string, item: ItemMenu): boolean {
    return Boolean(
        item.subitens?.some((sub) => pathname.startsWith(sub.rota.split('/').slice(0, 2).join('/')))
    );
}

export function Sidebar() {
    const {pathname} = useLocation();
    const [expandidos, setExpandidos] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const secao = ITENS_MENU.find((item) => item.subitens && secaoAtiva(pathname, item));
        if (secao) {
            setExpandidos((atual) => ({...atual, [secao.titulo]: true}));
        }
    }, [pathname]);

    function alternarExpansao(titulo: string) {
        setExpandidos((atual) => ({...atual, [titulo]: !atual[titulo]}));
    }

    return (
        <nav className={styles.sidebar} aria-label="Navegação principal">
            <ul className={styles.sidebar__lista}>
                {ITENS_MENU.map((item) => {
                    const {rota, titulo, icone: Icone, subitens} = item;
                    const expandido = Boolean(expandidos[titulo]);
                    const ativo = subitens ? secaoAtiva(pathname, item) : false;

                    return (
                        <li key={titulo}>
                            {rota ? (
                                <NavLink
                                    to={rota}
                                    end
                                    className={({isActive}) =>
                                        `${styles.sidebar__link} ${isActive ? styles['sidebar__link--ativo'] : ''}`
                                    }
                                >
                                    <Icone size={18} strokeWidth={1.5} aria-hidden="true"/>
                                    <span>{titulo}</span>
                                </NavLink>
                            ) : (
                                <button
                                    type="button"
                                    className={`${styles.sidebar__link} ${ativo ? styles['sidebar__link--ativo'] : ''}`}
                                    onClick={() => alternarExpansao(titulo)}
                                    aria-expanded={expandido}
                                >
                                    <Icone size={18} strokeWidth={1.5} aria-hidden="true"/>
                                    <span>{titulo}</span>
                                    <ChevronDown
                                        size={16}
                                        strokeWidth={1.75}
                                        aria-hidden="true"
                                        className={`${styles.sidebar__seta} ${expandido ? styles['sidebar__seta--aberta'] : ''}`}
                                    />
                                </button>
                            )}

                            {subitens && expandido && (
                                <ul className={styles.sidebar__sublista}>
                                    {subitens.map((sub) => (
                                        <li key={sub.rota}>
                                            <NavLink
                                                to={sub.rota}
                                                className={({isActive}) =>
                                                    `${styles.sidebar__sublink} ${isActive ? styles['sidebar__sublink--ativo'] : ''}`
                                                }
                                            >
                                                {sub.titulo}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
