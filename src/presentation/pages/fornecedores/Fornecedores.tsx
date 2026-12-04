import {Truck, UserPlus} from 'lucide-react';
import {PaginaNavegacao} from '@/presentation/components/layout/PaginaNavegacao';
import styles from '@/presentation/pages/fornecedores/Fornecedores.module.css';

export function Fornecedores() {
    return (
        <PaginaNavegacao
            titulo="Fornecedores"
            rotuloOpcoes="Opções de fornecedores"
            classes={{
                raiz: styles.fornecedores,
                cabecalho: styles.fornecedores__cabecalho,
                titulo: styles.fornecedores__titulo,
                subtitulo: styles.fornecedores__subtitulo,
                opcoes: styles.fornecedores__cards,
            }}
            opcoes={[
                {
                    rota: '/fornecedores/novo',
                    titulo: 'Adicionar Fornecedor',
                    descricao: 'Cadastre um novo fornecedor no sistema',
                    icone: <UserPlus size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Cadastrar',
                },
                {
                    rota: '/fornecedores/listar',
                    titulo: 'Listar Fornecedores',
                    descricao: 'Visualize e edite fornecedores cadastrados',
                    icone: <Truck size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Visualizar',
                },
            ]}
        />
    );
}
