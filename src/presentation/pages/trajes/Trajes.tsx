import {PackagePlus, Shirt} from 'lucide-react';
import {TRAJE_CONSTANTS} from '@presentation/dependencies/trajes';
import {PaginaNavegacao} from '@/presentation/components/layout/PaginaNavegacao';
import styles from '@/presentation/pages/trajes/Trajes.module.css';

export function Trajes() {
    return (
        <PaginaNavegacao
            titulo="Trajes"
            rotuloOpcoes="Opções de trajes"
            classes={{
                raiz: styles.trajes,
                cabecalho: styles.trajes__cabecalho,
                titulo: styles.trajes__titulo,
                subtitulo: styles.trajes__subtitulo,
                opcoes: styles.trajes__cards,
            }}
            opcoes={[
                {
                    rota: TRAJE_CONSTANTS.ROUTES.CRIAR,
                    titulo: 'Adicionar Traje',
                    descricao: 'Cadastre um novo traje no sistema',
                    icone: <PackagePlus size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Cadastrar',
                },
                {
                    rota: TRAJE_CONSTANTS.ROUTES.LISTAR,
                    titulo: 'Listar Trajes',
                    descricao: 'Visualize e edite trajes cadastrados',
                    icone: <Shirt size={36} strokeWidth={1.5} aria-hidden="true"/>,
                    textoBotao: 'Visualizar',
                },
            ]}
        />
    );
}
