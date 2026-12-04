import {Outlet} from 'react-router-dom';
import {useTema} from '@/presentation/contexts/ContextoTema';
import {Moon, Sun} from 'lucide-react';
import {Sidebar} from '@/presentation/components/layout/Sidebar';
import styles from '@/presentation/components/layout/Layout/Layout.module.css';

export function Layout() {
    const {tema, alternarTema} = useTema();

    return (
        <div className={styles.layout}>
            <header className={styles.layout__header}>
                <div className={styles.layout__marca}>
                    <span className={styles.layout__wordmark}>Trajes a Rigor</span>
                    <span className={styles.layout__selo}>Painel administrativo</span>
                </div>
                <button
                    onClick={alternarTema}
                    className={styles.layout__tema_botao}
                    aria-label="Alternar tema"
                >
                    {tema === 'light' ? <Moon size={18}/> : <Sun size={18}/>}
                </button>
            </header>

            <div className={styles.layout__corpo}>
                <Sidebar/>
                <main className={styles.layout__conteudo}>
                    <Outlet/>
                </main>
            </div>

            <footer className={styles.layout__footer}>
                <span>Sistema de locação de trajes a rigor</span>
            </footer>
        </div>
    );
}
