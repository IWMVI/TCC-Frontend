import styles
    from '@/presentation/pages/alugueis/components/ResumoFinanceiroAluguel/ResumoFinanceiroAluguel.module.css';
import {ResumoFinanceiro} from '@/presentation/pages/alugueis/utils/resumoFinanceiro';
import {formatarNumeroParaMoedaBr} from '@/presentation/utils/formatacoes';

interface Props {
  resumo: ResumoFinanceiro;
  titulo?: string;
  variante?: 'padrao' | 'modal';
}

export function ResumoFinanceiroAluguel({
  resumo,
  titulo = 'Resumo Financeiro',
  variante = 'padrao',
}: Readonly<Props>) {
    const classeContainer = variante === 'modal' ? styles.resumoModal : styles.resumoPadrao;

  return (
    <section className={classeContainer}>
      {titulo && <h3 className={styles.titulo}>{titulo}</h3>}
      <div className={styles.corpo}>
        <div className={styles.linha}>
          <span>Subtotal</span>
            <span>{formatarNumeroParaMoedaBr(resumo.subtotal)}</span>
        </div>
        <div className={styles.linha}>
          <span>Desconto</span>
            <span className={styles.desconto}>- {formatarNumeroParaMoedaBr(resumo.desconto)}</span>
        </div>
        {resumo.multa > 0 && (
          <div className={styles.linha}>
            <span>Multa</span>
              <span className={styles.multa}>+ {formatarNumeroParaMoedaBr(resumo.multa)}</span>
          </div>
        )}
        <div className={styles.total}>
          <span>Total</span>
            <span>{formatarNumeroParaMoedaBr(resumo.total)}</span>
        </div>
      </div>
    </section>
  );
}
