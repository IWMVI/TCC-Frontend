import {UserPlus, Users} from 'lucide-react';
import {PaginaNavegacao} from '@/presentation/components/layout/PaginaNavegacao';
import styles from '@/presentation/pages/clientes/Clientes.module.css';

export function Clientes() {
    return (
        <PaginaNavegacao
            titulo="Clientes"
            rotuloOpcoes="Opções de clientes"
            classes={{
                raiz: styles.clientes,
                cabecalho: styles.clientes__cabecalho,
                titulo: styles.clientes__titulo,
                subtitulo: styles.clientes__subtitulo,
                opcoes: styles.clientes__cards,
            }}
            opcoes={[
                {
                    rota: '/clientes/novo',
                    titulo: 'Adicionar Cliente',
                    descricao: 'Cadastre um novo cliente no sistema',
                    icone: <UserPlus size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Cadastrar',
                },
                {
                    rota: '/clientes/listar',
                    titulo: 'Listar Clientes',
                    descricao: 'Visualize e edite clientes cadastrados',
                    icone: <Users size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Visualizar',
                },
            ]}
        />
    );
}
