import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {AlertCircle, Calendar, CheckCircle2} from 'lucide-react';
import {PeriodoAlugado} from '@domain/entidades';
import {dataDentroDePeriodoReservado} from '@/presentation/pages/alugueis/utils/validacaoDatasAluguel';
import styles from '@/presentation/pages/alugueis/realizar/components/SelecionadorTraje.module.css';

// ─── helpers de calendário ────────────────────────────────────────────────────

const DIAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

function dataDentroDeAlgumPeriodo(date: Date, periodos: PeriodoAlugado[]): boolean {
    const dataIso = toIsoDateLocal(date);
    return dataDentroDePeriodoReservado(dataIso, periodos);
}

function toIsoDateLocal(date: Date): string {
    const mes = String(date.getMonth() + 1).padStart(2, '0');
    const dia = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${mes}-${dia}`;
}

function gerarSemanas(ano: number, mes: number): (Date | null)[][] {
    const primeiroDia = new Date(ano, mes, 1);
    const ultimoDia = new Date(ano, mes + 1, 0);
    const semanas: (Date | null)[][] = [];
    let semanaAtual: (Date | null)[] = Array(primeiroDia.getDay()).fill(null);

    for (let d = 1; d <= ultimoDia.getDate(); d++) {
        semanaAtual.push(new Date(ano, mes, d));
        if (semanaAtual.length === 7) {
            semanas.push(semanaAtual);
            semanaAtual = [];
        }
    }
    if (semanaAtual.length > 0) {
        while (semanaAtual.length < 7) semanaAtual.push(null);
        semanas.push(semanaAtual);
    }
    return semanas;
}

// ─── Mini calendário (renderizado dentro do popover) ─────────────────────────

interface MiniCalendarioProps {
    periodos: PeriodoAlugado[];
    carregando: boolean;
}

function MiniCalendario({periodos, carregando}: MiniCalendarioProps) {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const meses = [
        {ano: hoje.getFullYear(), mes: hoje.getMonth()},
        {
            ano: hoje.getMonth() === 11 ? hoje.getFullYear() + 1 : hoje.getFullYear(),
            mes: (hoje.getMonth() + 1) % 12,
        },
    ];

    if (carregando) {
        return (
            <div className={styles.calCarregando}>
                <span className={styles.calSpinner}/>
                <span className={styles.calCarregandoTexto}>Verificando disponibilidade…</span>
            </div>
        );
    }

    return (
        <div className={styles.calWrapper}>
            {meses.map(({ano, mes}) => {
                const semanas = gerarSemanas(ano, mes);
                return (
                    <div key={`${ano}-${mes}`} className={styles.calMes}>
                        <div className={styles.calMesTitulo}>
                            {MESES[mes]} {ano}
                        </div>
                        <div className={styles.calGrid}>
                            {DIAS_SEMANA.map((d, i) => (
                                <span key={i} className={styles.calDiaSemana}>
                  {d}
                </span>
                            ))}
                            {semanas.flat().map((date, i) => {
                                if (!date) return <span key={i} className={styles.calVazio}/>;
                                const passado = date < hoje;
                                const ocupado = dataDentroDeAlgumPeriodo(date, periodos);
                                const ehHoje = date.toDateString() === hoje.toDateString();

                                let cls = styles.calDia;
                                if (passado) cls += ` ${styles.calDiaPassado}`;
                                else if (ocupado) cls += ` ${styles.calDiaOcupado}`;
                                else cls += ` ${styles.calDiaLivre}`;
                                if (ehHoje) cls += ` ${styles.calDiaHoje}`;

                                return (
                                    <span
                                        key={i}
                                        className={cls}
                                        title={ocupado ? 'Ocupado' : passado ? '' : 'Disponível'}
                                    >
                    {date.getDate()}
                  </span>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

// ─── Botão de disponibilidade com popover de calendário ──────────────────────

interface BotaoDisponibilidadeProps {
    periodos: PeriodoAlugado[];
    carregando: boolean;
}

export function BotaoDisponibilidade({periodos, carregando}: BotaoDisponibilidadeProps) {
    const [aberto, setAberto] = useState(false);
    const [posicao, setPosicao] = useState<{ top: number; left: number; abrirParaCima: boolean }>({
        top: 0,
        left: 0,
        abrirParaCima: false,
    });
    const btnRef = useRef<HTMLButtonElement>(null);
    const popRef = useRef<HTMLDivElement>(null);

    // Fecha ao clicar fora
    useEffect(() => {
        if (!aberto) return;

        function handleClick(e: MouseEvent) {
            if (
                popRef.current &&
                !popRef.current.contains(e.target as Node) &&
                btnRef.current &&
                !btnRef.current.contains(e.target as Node)
            ) {
                setAberto(false);
            }
        }

        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [aberto]);

    function togglePopover() {
        if (!btnRef.current) return;
        const rect = btnRef.current.getBoundingClientRect();
        const popoverAltura = 280;
        const espacoAbaixo = window.innerHeight - rect.bottom;
        const abrirParaCima = espacoAbaixo < popoverAltura + 16;

        setPosicao({
            // Se abre para cima: ancora no topo do botão e subtrai a altura do popover
            // Se abre para baixo: ancora no bottom do botão
            top: abrirParaCima ? rect.top - popoverAltura - 6 : rect.bottom + 6,
            left: Math.min(rect.left, window.innerWidth - 340),
            abrirParaCima,
        });
        setAberto((v) => !v);
    }

    const temReserva = !carregando && periodos.length > 0;

    return (
        <>
            <button
                ref={btnRef}
                type="button"
                className={`${styles.btnDisponibilidade} ${
                    carregando
                        ? styles.btnDisponibilidadeCarregando
                        : temReserva
                            ? styles.btnDisponibilidadeOcupado
                            : styles.btnDisponibilidadeLivre
                }`}
                onClick={togglePopover}
                aria-expanded={aberto}
                title="Ver disponibilidade no calendário"
            >
                {carregando ? (
                    <span className={styles.calSpinner}/>
                ) : temReserva ? (
                    <>
                        <AlertCircle size={12}/> {periodos.length} reserva{periodos.length > 1 ? 's' : ''}
                    </>
                ) : (
                    <>
                        <CheckCircle2 size={12}/> Livre
                    </>
                )}
                <Calendar size={11} className={styles.btnDisponibilidadeIconeCal}/>
            </button>

            {aberto &&
                createPortal(
                    <div
                        ref={popRef}
                        className={`${styles.popover} ${posicao.abrirParaCima ? styles.popoverCima : styles.popoverBaixo}`}
                        style={{
                            top: posicao.abrirParaCima ? posicao.top - 8 : posicao.top,
                            left: posicao.left,
                        }}
                        role="dialog"
                        aria-label="Calendário de disponibilidade"
                    >
                        <div className={styles.popoverTitulo}>
              <span
                  className={
                      temReserva ? styles.popoverTituloPontoOcupado : styles.popoverTituloPontoLivre
                  }
                  aria-hidden="true"
              />
                            {temReserva ? 'Datas reservadas' : 'Sem reservas ativas'}
                        </div>
                        <MiniCalendario periodos={periodos} carregando={carregando}/>
                        <div className={styles.calLegenda}>
                            <span className={styles.calLegendaLivre}>Disponível</span>
                            <span className={styles.calLegendaOcupado}>Ocupado</span>
                            <span className={styles.calLegendaPassado}>Passado</span>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
