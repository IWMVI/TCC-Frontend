import {useNavigate} from 'react-router-dom';
import {Botao} from '@/presentation/components/base/Botao';
import styles from '@/presentation/components/base/CardNavegacao/CardNavegacao.module.css';

interface CardNavegacaoProps {
    icone: React.ReactNode;
    titulo: string;
    descricao: string;
    rota: string;
    textoBotao?: string;
}

export function CardNavegacao({
                                  icone,
                                  titulo,
                                  descricao,
                                  rota,
                                  textoBotao = 'Acessar',
                              }: Readonly<CardNavegacaoProps>) {
    const navegar = useNavigate();

    return (
        <div className={styles['card-navegacao']}>
            <div className={styles['card-navegacao__icone']} aria-hidden="true">
                {icone}
            </div>
            <div className={styles['card-navegacao__conteudo']}>
                <h2 className={styles['card-navegacao__titulo']}>{titulo}</h2>
                <p className={styles['card-navegacao__descricao']}>{descricao}</p>
            </div>
            <div className={styles['card-navegacao__acao']}>
                <Botao onClick={() => navegar(rota)}>{textoBotao}</Botao>
            </div>
        </div>
    );
}
