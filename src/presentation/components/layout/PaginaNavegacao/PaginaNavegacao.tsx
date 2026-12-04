import type {ReactNode} from 'react';
import {CardNavegacao} from '@/presentation/components/base/CardNavegacao';

export interface OpcaoPaginaNavegacao {
    rota: string;
    titulo: string;
    descricao: string;
    icone: ReactNode;
    textoBotao: string;
}

interface ClassesPaginaNavegacao {
    raiz: string;
    cabecalho: string;
    titulo: string;
    subtitulo: string;
    opcoes: string;
}

interface PaginaNavegacaoProps {
    titulo: string;
    rotuloOpcoes: string;
    classes: ClassesPaginaNavegacao;
    opcoes: readonly OpcaoPaginaNavegacao[];
}

export function PaginaNavegacao({
                                    titulo,
                                    rotuloOpcoes,
                                    classes,
                                    opcoes,
                                }: Readonly<PaginaNavegacaoProps>) {
    return (
        <div className={classes.raiz}>
            <section className={classes.cabecalho}>
                <h1 className={classes.titulo}>{titulo}</h1>
                <p className={classes.subtitulo}>Escolha uma opção abaixo</p>
            </section>

            <section className={classes.opcoes} aria-label={rotuloOpcoes}>
                {opcoes.map((opcao) => (
                    <CardNavegacao key={opcao.rota} {...opcao} />
                ))}
            </section>
        </div>
    );
}
