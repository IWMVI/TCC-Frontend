import {ReactNode} from 'react';
import styles from '@/presentation/components/data/CartaoMetrica/CartaoMetrica.module.css';

interface CartaoMetricaProps {
    icone: ReactNode;
    valor: number | string;
    rotulo: string;
    estaCarregando?: boolean;
    tom?: 'neutro' | 'aviso';
}

export function CartaoMetrica({
                                  icone,
                                  valor,
                                  rotulo,
                                  estaCarregando = false,
                                  tom = 'neutro',
                              }: Readonly<CartaoMetricaProps>) {
    return (
        <div className={`${styles.cartao} ${tom === 'aviso' ? styles['cartao--aviso'] : ''}`}>
            <div className={styles.cartao__icone} aria-hidden="true">
                {icone}
            </div>
            <div className={styles.cartao__conteudo}>
                <span className={styles.cartao__valor}>{estaCarregando ? '—' : valor}</span>
                <span className={styles.cartao__rotulo}>{rotulo}</span>
            </div>
        </div>
    );
}
