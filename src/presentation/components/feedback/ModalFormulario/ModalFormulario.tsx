import {ReactNode} from 'react';
import {X} from 'lucide-react';
import styles from '@/presentation/components/feedback/ModalFormulario/ModalFormulario.module.css';

interface ModalFormularioProps {
    titulo: string;
    subtitulo?: string;
    estaAberto: boolean;
    aoFechar: () => void;
    children: ReactNode;
    centralizarConteudo?: boolean;
    larguraMaxima?: string;
}

export function ModalFormulario({
                                    titulo,
                                    subtitulo,
                                    estaAberto,
                                    aoFechar,
                                    children,
                                    centralizarConteudo = false,
                                    larguraMaxima,
}: Readonly<ModalFormularioProps>) {
    if (!estaAberto) {
        return null;
    }

    const classeBody = centralizarConteudo
        ? `${styles.modal__body} ${styles['modal__body--centralizado']}`
        : styles.modal__body;

    return (
        <div className={styles.modal__overlay}>
            <button
                type="button"
                className={styles.modal__backdrop}
                onClick={aoFechar}
                aria-label="Fechar modal"
            />
            <dialog
                className={styles.modal__container}
                style={larguraMaxima ? {maxWidth: larguraMaxima} : undefined}
                open
            >
                <div className={styles.modal__header}>
                    <div className={styles.modal__tituloGrupo}>
                        <h2 className={styles.modal__titulo}>{titulo}</h2>
                        {subtitulo && <span className={styles.modal__subtitulo}>{subtitulo}</span>}
                    </div>
                    <button type="button" className={styles.modal__fechar} onClick={aoFechar} title="Fechar">
                        <X size={20}/>
                    </button>
                </div>
                <div className={classeBody}>{children}</div>
            </dialog>
        </div>
    );
}
