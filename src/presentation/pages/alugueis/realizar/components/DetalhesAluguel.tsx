import {PeriodoAlugado, TipoOcasiao} from '@domain/entidades';
import {Calendario} from '@/presentation/components';
import {ResumoFinanceiroAluguel} from '@/presentation/pages/alugueis/components/ResumoFinanceiroAluguel';
import {obterAliasTipoOcasiao} from '@/presentation/pages/alugueis/utils/ocasiao';
import {calcularResumoFinanceiroDeItens} from '@/presentation/pages/alugueis/utils/resumoFinanceiro';
import {converterMoedaBrParaNumero} from '@/presentation/utils/formatacoes';
import {
  dataDevolucaoComConflitoReserva,
  dataRetiradaIndisponivel,
  diaSeguinte,
} from '@/presentation/pages/alugueis/utils/validacaoDatasAluguel';
import styles from '@/presentation/pages/alugueis/realizar/components/DetalhesAluguel.module.css';

interface Props {
  dataRetirada: string;
  dataDevolucao: string;
  observacoes: string;
  ocasiao: TipoOcasiao | '';
  valorDesconto: string;
  subtotal: number;
  valorMulta?: number;
  periodosOcupados?: PeriodoAlugado[];
  carregandoPeriodos?: boolean;
    errosAtivos?: boolean;
  onDataRetiradaChange: (data: string) => void;
  onDataDevolucaoChange: (data: string) => void;
  onObservacoesChange: (valor: string) => void;
  onOcasiaoChange: (ocasiao: TipoOcasiao) => void;
  onValorDescontoChange: (valor: string) => void;
}

export function DetalhesAluguel({
  dataRetirada,
  dataDevolucao,
  observacoes,
  ocasiao,
  valorDesconto,
  subtotal,
  valorMulta = 0,
  periodosOcupados = [],
  carregandoPeriodos = false,
                                    errosAtivos = false,
  onDataRetiradaChange,
  onDataDevolucaoChange,
  onObservacoesChange,
  onOcasiaoChange,
  onValorDescontoChange,
}: Readonly<Props>) {
  const descontoNumerico = converterMoedaBrParaNumero(valorDesconto);
  const resumo = calcularResumoFinanceiroDeItens(subtotal, descontoNumerico, valorMulta);
  const minDataDevolucao = dataRetirada ? diaSeguinte(dataRetirada) : undefined;
  const possuiTrajesComReservas = periodosOcupados.length > 0;

  return (
    <div className={styles.detalhesAluguel}>
      <div className={styles.conteudo}>
        <div className={styles.campos}>
          {possuiTrajesComReservas && (
            <p className={styles.avisoReservas} role="status">
              Datas em vermelho no calendário já estão reservadas para um ou mais trajes
              selecionados.
            </p>
          )}
          {carregandoPeriodos && (
            <p className={styles.avisoReservas} role="status">
              Carregando disponibilidade dos trajes…
            </p>
          )}

          <div className={styles.linhacampos}>
            <Calendario
              id="data-retirada"
              label="Data de Retirada"
              value={dataRetirada}
              onChange={onDataRetiradaChange}
              required
              textoAjuda={errosAtivos && !dataRetirada ? 'Informe a data de retirada.' : undefined}
              verificarDataReservada={(data) => dataRetiradaIndisponivel(data, periodosOcupados)}
              verificarDataDesabilitada={(data) => dataRetiradaIndisponivel(data, periodosOcupados)}
            />

            <Calendario
              id="data-devolucao"
              label="Data de Devolução"
              value={dataDevolucao}
              onChange={onDataDevolucaoChange}
              required
              min={minDataDevolucao}
              disabled={!dataRetirada}
              textoAjuda={
                  !dataRetirada
                      ? errosAtivos
                          ? 'Informe a retirada primeiro para escolher a devolução.'
                          : 'Escolha a data de retirada primeiro.'
                      : errosAtivos && !dataDevolucao
                          ? 'Informe a data de devolução.'
                          : undefined
              }
              verificarDataReservada={(data) => {
                if (!dataRetirada || data <= dataRetirada) {
                  return false;
                }
                  return dataDevolucaoComConflitoReserva(dataRetirada, data, periodosOcupados);
              }}
              verificarDataDesabilitada={(data) => {
                if (!dataRetirada || data <= dataRetirada) {
                  return false;
                }
                  return dataDevolucaoComConflitoReserva(dataRetirada, data, periodosOcupados);
              }}
            />

            <div className={styles.campo}>
              <label htmlFor="ocasiao">Ocasião</label>
              <select
                id="ocasiao"
                value={ocasiao}
                onChange={(e) => onOcasiaoChange(e.target.value as TipoOcasiao)}
                className={styles.input}
              >
                <option value="">Selecione</option>
                {Object.values(TipoOcasiao).map((tipo) => (
                  <option key={tipo} value={tipo}>
                    {obterAliasTipoOcasiao(tipo)}
                  </option>
                ))}
              </select>
                {errosAtivos && !ocasiao && (
                    <small className={styles.erro} role="alert">
                        Selecione a ocasião.
                    </small>
                )}
            </div>

            <div className={styles.campo}>
              <label htmlFor="valor-desconto">Valor Desconto (R$)</label>
              <input
                id="valor-desconto"
                type="text"
                inputMode="numeric"
                placeholder="0,00"
                value={valorDesconto}
                onChange={(e) => onValorDescontoChange(e.target.value)}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.campo}>
            <label htmlFor="observacoes">Observações</label>
            <textarea
              id="observacoes"
              value={observacoes}
              onChange={(e) => onObservacoesChange(e.target.value)}
              maxLength={200}
              className={styles.textarea}
              placeholder="Observações do aluguel"
            />
          </div>
        </div>

        <ResumoFinanceiroAluguel resumo={resumo} titulo="" />
      </div>
    </div>
  );
}
