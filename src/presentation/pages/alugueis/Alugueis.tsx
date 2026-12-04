import {ClipboardList, ClipboardPlus} from 'lucide-react';
import {PaginaNavegacao} from '@/presentation/components/layout/PaginaNavegacao';
import styles from '@/presentation/pages/alugueis/Alugueis.module.css';

export function Alugueis() {
    return (
        <PaginaNavegacao
            titulo="Aluguéis"
            rotuloOpcoes="Opções de aluguéis"
            classes={{
                raiz: styles.alugueis,
                cabecalho: styles.alugueis__cabecalho,
                titulo: styles.alugueis__titulo,
                subtitulo: styles.alugueis__subtitulo,
                opcoes: styles.alugueis__cards,
            }}
            opcoes={[
                {
                    rota: '/alugueis/novo',
                    titulo: 'Adicionar Aluguel',
                    descricao: 'Cadastre um novo aluguel no sistema',
                    icone: <ClipboardPlus size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Cadastrar',
                },
                {
                    rota: '/alugueis/listar',
                    titulo: 'Listar Aluguéis',
                    descricao: 'Visualize e edite aluguéis cadastrados',
                    icone: <ClipboardList size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Visualizar',
                },
            ]}
        />
    );
}
