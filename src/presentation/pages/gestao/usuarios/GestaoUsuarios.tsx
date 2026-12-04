import {AvisoPreview} from '@/presentation/components/feedback';
import {BadgeStatusValor} from '@/presentation/components/data/BadgeStatusValor';
import {Botao} from '@/presentation/components/base/Botao';
import {Card} from '@/presentation/components/layout';
import {Coluna, Tabela} from '@/presentation/components/data/Tabela';
import styles from '@/presentation/pages/gestao/usuarios/GestaoUsuarios.module.css';
import {Check, Edit2, Minus, UserPlus} from 'lucide-react';

interface Usuario {
    id: number;
    nome: string;
    email: string;
    perfil: 'Administrador' | 'Atendente' | 'Visualizador';
    status: 'Ativo' | 'Inativo';
}

const USUARIOS_MOCK: Usuario[] = [
    {
        id: 1,
        nome: 'Wallace Martins',
        email: 'wallace@atelie.com',
        perfil: 'Administrador',
        status: 'Ativo',
    },
    {id: 2, nome: 'Marina Souza', email: 'marina@atelie.com', perfil: 'Atendente', status: 'Ativo'},
    {
        id: 3,
        nome: 'João Pereira',
        email: 'joao@atelie.com',
        perfil: 'Visualizador',
        status: 'Inativo',
    },
];

const RECURSOS = ['Clientes', 'Trajes', 'Aluguéis', 'Gestão'] as const;

const MATRIZ_PERMISSOES: Record<Usuario['perfil'], Record<(typeof RECURSOS)[number], boolean>> = {
    Administrador: {Clientes: true, Trajes: true, Aluguéis: true, Gestão: true},
    Atendente: {Clientes: true, Trajes: true, Aluguéis: true, Gestão: false},
    Visualizador: {Clientes: true, Trajes: true, Aluguéis: true, Gestão: false},
};

const colunas: Coluna<Usuario>[] = [
    {chave: 'id', titulo: 'ID', width: '60px'},
    {chave: 'nome', titulo: 'Nome', tipo: 'texto'},
    {chave: 'email', titulo: 'E-mail', tipo: 'texto'},
    {chave: 'perfil', titulo: 'Perfil'},
    {
        chave: 'status',
        titulo: 'Status',
        render: (usuario) => <BadgeStatusValor status={usuario.status}/>,
    },
    {
        chave: 'acoes',
        titulo: 'Ações',
        width: '70px',
        render: () => (
            <button type="button" className={styles.botaoEditar} title="Editar usuário" disabled>
                <Edit2 size={16} strokeWidth={1.75}/>
            </button>
        ),
    },
];

export function GestaoUsuarios() {
    return (
        <div className={styles.pagina}>
            <header className={styles.cabecalho}>
                <div>
                    <h1>Usuários e Permissões</h1>
                    <p>Gerencie contas de funcionários e seus níveis de acesso ao sistema</p>
                </div>
                <Botao disabled>
                    <UserPlus size={16}/>
                    Novo Usuário
                </Botao>
            </header>

            <AvisoPreview
                mensagem="Pré-visualização de layout — esta tela ainda não está conectada a um backend de autenticação e perfis. Os dados exibidos são fictícios e as ações estão desabilitadas."/>

            <Card titulo="Contas de usuário">
                <Tabela colunas={colunas} dados={USUARIOS_MOCK} preencherLinhas={false}/>
            </Card>

            <Card titulo="Perfis de acesso">
                <div className={styles.matrizWrapper}>
                    <table className={styles.matriz}>
                        <thead>
                        <tr>
                            <th>Perfil</th>
                            {RECURSOS.map((recurso) => (
                                <th key={recurso}>{recurso}</th>
                            ))}
                        </tr>
                        </thead>
                        <tbody>
                        {(Object.keys(MATRIZ_PERMISSOES) as Usuario['perfil'][]).map((perfil) => (
                            <tr key={perfil}>
                                <td className={styles.matrizPerfil}>{perfil}</td>
                                {RECURSOS.map((recurso) => (
                                    <td key={recurso} className={styles.matrizCelula}>
                                        {MATRIZ_PERMISSOES[perfil][recurso] ? (
                                            <Check size={16} strokeWidth={2} className={styles.iconePermitido}/>
                                        ) : (
                                            <Minus size={16} strokeWidth={2} className={styles.iconeNegado}/>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
