import {useState} from 'react';
import {Search, Shirt, X} from 'lucide-react';
import { PeriodoAlugado, Traje } from '@domain/entidades';
import { CriarTraje } from '@/presentation/pages/trajes/criar';
import { Botao } from '@/presentation/components';
import { ModalFormulario } from '@/presentation/components/feedback/ModalFormulario/ModalFormulario';
import styles from '@/presentation/pages/alugueis/realizar/components/SelecionadorTraje.module.css';
import { formatarNumeroParaMoedaBr } from '@/presentation/utils/formatacoes';
import {useBuscaTrajesComPeriodos} from '@/presentation/pages/alugueis/hooks/useBuscaTrajesComPeriodos';
import {BotaoDisponibilidade} from './DisponibilidadeTraje';
interface ItemSelecionado {
  trajeId: number;
  traje: Traje;
}

interface Props {
  itensSelecionados: ItemSelecionado[];
  onAdicionarTraje: (traje: Traje) => void;
  onRemoverTraje: (index: number) => void;
  erro?: boolean;
}

// ─── Componente principal ─────────────────────────────────────────────────────

export function SelecionadorTraje({
  itensSelecionados,
  onAdicionarTraje,
  onRemoverTraje,
  erro = false,
}: Readonly<Props>) {
  const {
    termoBusca,
    setTermoBusca,
    trajes,
    estaCarregando,
    buscaSemResultados,
    periodosMap,
    periodosMapCarregando,
    limparResultados,
    buscarPeriodosDoTraje,
  } = useBuscaTrajesComPeriodos();

  const [trajeSelecionado, setTrajeSelecionado] = useState<Traje | null>(null);
  const [periodosAlugados, setPeriodosAlugados] = useState<PeriodoAlugado[]>([]);
  const [estaBuscandoPeriodos, setEstaBuscandoPeriodos] = useState(false);
  const [modalCadastroAberto, setModalCadastroAberto] = useState(false);

  async function handleSelecionarTraje(traje: Traje) {
    setTrajeSelecionado(traje);
    if (traje.id && periodosMap[traje.id] !== undefined) {
      setPeriodosAlugados(periodosMap[traje.id]);
      return;
    }
    if (!traje.id) return;
    setEstaBuscandoPeriodos(true);
    try {
      const periodos = await buscarPeriodosDoTraje(traje.id);
      setPeriodosAlugados(periodos);
    } catch {
      setPeriodosAlugados([]);
    } finally {
      setEstaBuscandoPeriodos(false);
    }
  }

  function handleAdicionarTraje() {
    if (!trajeSelecionado) return;
    onAdicionarTraje(trajeSelecionado);
    setTrajeSelecionado(null);
    setPeriodosAlugados([]);
  }

  function handleCancelarSelecao() {
    setTrajeSelecionado(null);
    setPeriodosAlugados([]);
  }

  function handleCadastroSucesso(traje: Traje) {
    setModalCadastroAberto(false);
    setTrajeSelecionado(null);
    setPeriodosAlugados([]);
    setTermoBusca('');
    limparResultados();
    onAdicionarTraje(traje);
  }

  const exibeResultados = termoBusca && !trajeSelecionado;

  return (
    <div className={styles.selecionadorTraje}>
      {/* ── Busca ── */}
      <div className={styles.busca}>
        <label htmlFor="busca-traje">Pesquisar Traje</label>
        <div className={styles.inputComIcone}>
          <input
            id="busca-traje"
            type="text"
            placeholder="Digite o nome do traje..."
            value={termoBusca}
            onChange={(e) => setTermoBusca(e.target.value)}
            className={styles.input}
          />
          <Search size={18} className={styles.icone} />
        </div>
      </div>

      {/* ── Painel de confirmação ── */}
      {trajeSelecionado && (
        <div className={styles.trajeTemporario}>
          <div className={styles.trajeTemporarioTopo}>
            <div className={styles.cardFoto}>
              {trajeSelecionado.imagem || trajeSelecionado.imagemUrl ? (
                <img
                  src={trajeSelecionado.imagem ?? trajeSelecionado.imagemUrl}
                  alt={trajeSelecionado.nome}
                  className={styles.cardFotoImg}
                />
              ) : (
                <div className={styles.cardFotoPlaceholder} aria-hidden="true">
                  <Shirt size={22} strokeWidth={1.5} />
                </div>
              )}
            </div>
            <div className={styles.infoTraje}>
              <h4>{trajeSelecionado.nome}</h4>
              <p>
                Tipo: {trajeSelecionado.tipo} · Tamanho: {trajeSelecionado.tamanho}
              </p>
            </div>
            <BotaoDisponibilidade periodos={periodosAlugados} carregando={estaBuscandoPeriodos} />
          </div>
          <div className={styles.acoes}>
            <Botao tipo="primario" onClick={handleAdicionarTraje}>
              Adicionar
            </Botao>
            <Botao tipo="secundario" onClick={handleCancelarSelecao}>
              Cancelar
            </Botao>
          </div>
        </div>
      )}

      {/* ── Resultados ── */}
      {exibeResultados && (
        <div className={styles.resultados}>
          <h3>Resultados da Busca</h3>
          {estaCarregando ? (
            <p className={styles.mensagem}>Carregando...</p>
          ) : trajes.length === 0 ? (
            <div className={styles.semResultados}>
              <p className={styles.mensagem}>Nenhum traje encontrado</p>
              {buscaSemResultados && (
                <Botao tipo="primario" onClick={() => setModalCadastroAberto(true)}>
                  Cadastrar traje
                </Botao>
              )}
            </div>
          ) : (
            <ul className={styles.cardLista}>
              {trajes.map((traje) => {
                const id = traje.id!;
                const periodos = periodosMap[id] ?? [];
                const carregandoPeriodo = periodosMapCarregando[id] ?? false;

                return (
                  <li key={id} className={styles.card}>
                    <div className={styles.cardTopo}>
                      <div className={styles.cardFoto}>
                        {traje.imagem || traje.imagemUrl ? (
                          <img
                            src={traje.imagem ?? traje.imagemUrl}
                            alt={traje.nome}
                            className={styles.cardFotoImg}
                          />
                        ) : (
                          <div className={styles.cardFotoPlaceholder} aria-hidden="true">
                            <Shirt size={22} strokeWidth={1.5} />
                          </div>
                        )}
                      </div>
                      <div className={styles.cardInfo}>
                        <span className={styles.cardNome}>{traje.nome}</span>
                        <span className={styles.cardMeta}>
                          {traje.tipo} · {traje.tamanho} · {traje.cor}
                        </span>
                        {traje.preco != null && (
                            <span className={styles.cardPreco}>
                            {formatarNumeroParaMoedaBr(traje.preco)}
                          </span>
                        )}
                      </div>
                      <div className={styles.cardAcoes}>
                        <BotaoDisponibilidade periodos={periodos} carregando={carregandoPeriodo} />
                        <Botao tipo="secundario" onClick={() => handleSelecionarTraje(traje)}>
                          Selecionar
                        </Botao>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* ── Trajes adicionados ── */}
      <div className={styles.itensSelecionados}>
        <h3>Trajes Selecionados ({itensSelecionados.length})</h3>
        {erro && itensSelecionados.length === 0 && (
            <p className={styles.erro} role="alert">
              Adicione pelo menos um traje para continuar.
            </p>
        )}
        {itensSelecionados.length === 0 ? (
          <div className={styles.estadoVazio}>
            <Shirt size={22} strokeWidth={1.5} aria-hidden="true" />
            <span>Nenhum traje selecionado</span>
          </div>
        ) : (
          <div className={styles.lista}>
            {itensSelecionados.map((item, index) => (
              <div key={item.trajeId} className={styles.itemLista}>
                <div className={styles.cardFoto}>
                  {item.traje.imagem || item.traje.imagemUrl ? (
                    <img
                      src={item.traje.imagem ?? item.traje.imagemUrl}
                      alt={item.traje.nome}
                      className={styles.cardFotoImg}
                    />
                  ) : (
                    <div className={styles.cardFotoPlaceholder} aria-hidden="true">
                      <Shirt size={22} strokeWidth={1.5} />
                    </div>
                  )}
                </div>
                <div className={styles.infoItem}>
                  <p className={styles.nomeTraje}>{item.traje.nome}</p>
                  <p className={styles.detalhes}>
                    <span>
                      {item.traje.tipo} · {item.traje.tamanho}
                    </span>
                    <span>{formatarNumeroParaMoedaBr(item.traje.preco ?? 0)}</span>
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.botaoRemover}
                  onClick={() => onRemoverTraje(index)}
                  title="Remover traje"
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <ModalFormulario
        titulo="Cadastrar Traje"
        estaAberto={modalCadastroAberto}
        aoFechar={() => setModalCadastroAberto(false)}
      >
        <CriarTraje
          modoModal
          onCadastroSucesso={handleCadastroSucesso}
          onCancelar={() => setModalCadastroAberto(false)}
        />
      </ModalFormulario>
    </div>
  );
}
