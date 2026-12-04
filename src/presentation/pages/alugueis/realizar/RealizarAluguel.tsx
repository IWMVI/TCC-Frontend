import {criarAluguelUseCase} from '@presentation/dependencies/alugueis';
import {trajeRepository as trajeRepositorio} from '@presentation/dependencies/trajes';
import {Botao, Card} from '@/presentation/components';
import {DetalhesAluguel} from '@/presentation/pages/alugueis/realizar/components/DetalhesAluguel';
import {SelecionadorCliente} from '@/presentation/pages/alugueis/realizar/components/SelecionadorCliente';
import {SelecionadorTraje} from '@/presentation/pages/alugueis/realizar/components/SelecionadorTraje';
import styles from '@/presentation/pages/alugueis/realizar/RealizarAluguel.module.css';
import {
  converterMoedaBrParaNumero,
  formatarMoedaBrPartindoDeDigitos,
  formatarNumeroParaMoedaBr,
} from '@/presentation/utils/formatacoes';
import {AluguelItemRequest, AluguelRequest, ClienteResponse, TipoOcasiao, Traje} from '@domain/entidades';
import {usePeriodosOcupadosTrajes} from '@/presentation/pages/alugueis/hooks/usePeriodosOcupadosTrajes';
import {
  dataDevolucaoComConflitoReserva,
  dataDevolucaoIndisponivel,
  periodosConflitam,
} from '@/presentation/pages/alugueis/utils/validacaoDatasAluguel';
import {useCallback, useEffect, useState} from 'react';
import {Alert} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';

interface ItemSelecionado {
  trajeId: number;
  traje: Traje;
}

export function RealizarAluguel() {
  const navigate = useNavigate();
  const [clienteSelecionado, setClienteSelecionado] = useState<ClienteResponse | null>(null);
  const [itensSelecionados, setItensSelecionados] = useState<ItemSelecionado[]>([]);
  const [dataRetirada, setDataRetirada] = useState('');
  const [dataDevolucao, setDataDevolucao] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [ocasiao, setOcasiao] = useState<TipoOcasiao | ''>('');
  const [valorDesconto, setValorDesconto] = useState('0,00');

  const [estaEnviando, setEstaEnviando] = useState(false);
  const [alertaSucesso, setAlertaSucesso] = useState(false);
  const [alertaErro, setAlertaErro] = useState<string | null>(null);
    const [tentouEnviar, setTentouEnviar] = useState(false);

  useEffect(() => {
    if (alertaErro && !alertaSucesso) {
      const timer = setTimeout(() => setAlertaErro(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [alertaErro, alertaSucesso]);

  const calcularSubtotal = useCallback(() => {
    return itensSelecionados.reduce((total, item) => total + (item.traje.preco || 0), 0);
  }, [itensSelecionados]);

  const descontoNumerico = converterMoedaBrParaNumero(valorDesconto);
  const trajeIds = itensSelecionados.map((item) => item.trajeId);
  const { periodosOcupados, estaCarregando: carregandoPeriodos } = usePeriodosOcupadosTrajes({
    trajeIds,
    trajeRepository: trajeRepositorio,
  });

  function voltarParaInicial() {
    setAlertaSucesso(false);
    navigate('/alugueis');
  }

	function adicionarTraje(traje: Traje) {
		if (!traje.id) {
			return;
		}
		
		const trajeId = traje.id;
		
		setItensSelecionados((estadoAtual) => {
			if (estadoAtual.some((item) => item.trajeId === trajeId)) {
				return estadoAtual;
			}
			
			return [
				...estadoAtual,
				{
					trajeId,
					traje,
				},
			];
		});
  }

  function removerTraje(index: number) {
	  setItensSelecionados((estadoAtual) => estadoAtual.filter((_, i) => i !== index));
  }

  function handleDataRetiradaChange(novaData: string) {
    setDataRetirada(novaData);
    if (
      dataDevolucao &&
      (dataDevolucao <= novaData ||
        dataDevolucaoIndisponivel(novaData, dataDevolucao, periodosOcupados))
    ) {
      setDataDevolucao('');
    }
  }

  function handleDataDevolucaoChange(novaData: string) {
    if (dataRetirada && novaData <= dataRetirada) {
      return;
    }
    if (dataRetirada && dataDevolucaoComConflitoReserva(dataRetirada, novaData, periodosOcupados)) {
      return;
    }
    setDataDevolucao(novaData);
  }

  function handleValorDescontoChange(valor: string) {
    const descontoFormatado = formatarMoedaBrPartindoDeDigitos(valor);
    const descontoDigitado = converterMoedaBrParaNumero(descontoFormatado);
    const subtotalAtual = calcularSubtotal();
    const descontoFinal = Math.min(descontoDigitado, subtotalAtual);
    setValorDesconto(formatarNumeroParaMoedaBr(descontoFinal));
  }

  async function handleRealizarAluguel() {
      setTentouEnviar(true);
    setAlertaErro(null);

    if (!clienteSelecionado) {
      setAlertaErro('Selecione um cliente');
      return;
    }

    if (itensSelecionados.length === 0) {
      setAlertaErro('Adicione pelo menos um traje');
      return;
    }

    if (!dataRetirada || !dataDevolucao) {
      setAlertaErro('Preencha data de retirada e devolucao');
      return;
    }

    if (!ocasiao) {
      setAlertaErro('Selecione a ocasiao');
      return;
    }

    if (dataDevolucao <= dataRetirada) {
      setAlertaErro('A data de devolução deve ser posterior à data de retirada');
      return;
    }

    if (periodosConflitam(dataRetirada, dataDevolucao, periodosOcupados)) {
      setAlertaErro('Um ou mais trajes já estão reservados no período selecionado');
      return;
    }

    if (descontoNumerico > calcularSubtotal()) {
      setAlertaErro('O desconto nao pode ser maior que o valor total dos itens');
      return;
    }

    try {
      setEstaEnviando(true);

      const itens: AluguelItemRequest[] = itensSelecionados.map((item) => ({
        trajeId: item.trajeId,
      }));

      const dados: AluguelRequest = {
        clienteId: clienteSelecionado.id,
        dataRetirada,
        dataDevolucao,
        observacoes: observacoes.trim() || undefined,
        ocasiao,
        valorDesconto: descontoNumerico,
        itens,
      };

      await criarAluguelUseCase.executar(dados);
      setAlertaSucesso(true);
      setTimeout(() => voltarParaInicial(), 2500);
    } catch (erro) {
      const mensagem =
        erro instanceof Error && erro.message
          ? erro.message
          : 'Não foi possível realizar o aluguel. Verifique os dados e tente novamente.';
      setAlertaErro(mensagem);
    } finally {
      setEstaEnviando(false);
    }
  }

  return (
    <div className={styles.realizarAluguel}>
      {alertaSucesso && (
        <Alert
          variant="success"
          onClose={voltarParaInicial}
          dismissible
          style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 9999, minWidth: '300px' }}
        >
          <Alert.Heading>Aluguel realizado!</Alert.Heading>
          <p>Redirecionando para a lista de aluguéis...</p>
        </Alert>
      )}

      {alertaErro && !alertaSucesso && (
        <Alert
          variant="warning"
          onClose={() => setAlertaErro(null)}
          dismissible
          style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 9999, minWidth: '300px' }}
        >
          <Alert.Heading>Atenção</Alert.Heading>
          <p>{alertaErro}</p>
        </Alert>
      )}

      <header className={styles.header}>
        <div className={styles.titulo}>
          <h1>Realizar Aluguel</h1>
          <p>Selecione um cliente e trajes para registrar um novo aluguel</p>
        </div>
      </header>

      <main className={styles.container}>
        <div className={styles.selecoes}>
          <div className={styles.secaoCliente}>
              <Card>
                  <div className={styles.etapaCabecalho}>
                      <span className={styles.numeroEtapa} aria-hidden="true">1</span>
                      <h2>Cliente</h2>
                  </div>
              <SelecionadorCliente
                clienteSelecionado={clienteSelecionado}
                onClienteChange={setClienteSelecionado}
                erro={!clienteSelecionado && tentouEnviar}
              />
            </Card>
          </div>

          <div className={styles.secaoTraje}>
              <Card className={styles.cardTrajes}>
                  <div className={styles.etapaCabecalho}>
                      <span className={styles.numeroEtapa} aria-hidden="true">2</span>
                      <h2>Trajes</h2>
                  </div>
              <SelecionadorTraje
                itensSelecionados={itensSelecionados}
                onAdicionarTraje={adicionarTraje}
                onRemoverTraje={removerTraje}
                erro={itensSelecionados.length === 0 && tentouEnviar}
              />
            </Card>
          </div>
        </div>

          <Card className={styles.detalhes}>
              <div className={styles.etapaCabecalho}>
                  <span className={styles.numeroEtapa} aria-hidden="true">3</span>
                  <h2>Detalhes do Aluguel</h2>
              </div>
          <DetalhesAluguel
            dataRetirada={dataRetirada}
            dataDevolucao={dataDevolucao}
            observacoes={observacoes}
            ocasiao={ocasiao}
            valorDesconto={valorDesconto}
            subtotal={calcularSubtotal()}
            periodosOcupados={periodosOcupados}
            carregandoPeriodos={carregandoPeriodos}
            errosAtivos={tentouEnviar}
            onDataRetiradaChange={handleDataRetiradaChange}
            onDataDevolucaoChange={handleDataDevolucaoChange}
            onObservacoesChange={setObservacoes}
            onOcasiaoChange={setOcasiao}
            onValorDescontoChange={handleValorDescontoChange}
          />
        </Card>
      </main>

        <div className={styles.acoes}>
            <Botao tipo="primario" onClick={handleRealizarAluguel} disabled={estaEnviando}>
                {estaEnviando ? 'Processando...' : 'Realizar Aluguel'}
            </Botao>
            <Botao tipo="secundario" onClick={() => navigate('/alugueis')} disabled={estaEnviando}>
                Cancelar
            </Botao>
        </div>
    </div>
  );
}
