import {listarClientesUseCase} from '@presentation/dependencies/clientes';
import {useCallback, useEffect, useRef, useState} from 'react';
import {CheckCircle2, Search, UserSearch} from 'lucide-react';
import {ClienteResponse} from '@domain/entidades';
import {CriarCliente} from '@/presentation/pages/clientes/criar';
import {Botao} from '@/presentation/components';
import {ModalFormulario} from '@/presentation/components/feedback/ModalFormulario/ModalFormulario';
import {mascararCpfCnpj} from '@/presentation/utils/formatacoes';
import styles from '@/presentation/pages/alugueis/realizar/components/SelecionadorCliente.module.css';

interface Props {
  clienteSelecionado: ClienteResponse | null;
  onClienteChange: (cliente: ClienteResponse | null) => void;
    erro?: boolean;
}

export function SelecionadorCliente({
  clienteSelecionado,
  onClienteChange,
                                        erro = false,
}: Readonly<Props>) {
  const [termoBuscaCPF, setTermoBuscaCPF] = useState('');
  const [termoBuscaNome, setTermoBuscaNome] = useState('');
  const [clientes, setClientes] = useState<ClienteResponse[]>([]);
  const [estaCarregando, setEstaCarregando] = useState(false);
  const [buscaSemResultados, setBuscaSemResultados] = useState(false);
  const [modalCadastroAberto, setModalCadastroAberto] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const carregarClientes = useCallback(async (busca?: string) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setEstaCarregando(true);
    setBuscaSemResultados(false);
    const termoAtual = busca?.trim() ?? '';

    try {
      const resultado = await listarClientesUseCase.executar(busca, 0, 50);
      const lista = resultado.content || [];
      setClientes(lista);
      setBuscaSemResultados(termoAtual.length > 0 && lista.length === 0);
    } catch {
      setClientes([]);
      setBuscaSemResultados(false);
    } finally {
      setEstaCarregando(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (clienteSelecionado) {
        return;
      }

      if (termoBuscaCPF || termoBuscaNome) {
        carregarClientes(termoBuscaCPF || termoBuscaNome);
      } else {
        setClientes([]);
        setBuscaSemResultados(false);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [termoBuscaCPF, termoBuscaNome, clienteSelecionado, carregarClientes]);

  function selecionarCliente(cliente: ClienteResponse) {
    onClienteChange(cliente);
    setTermoBuscaCPF('');
    setTermoBuscaNome('');
    setClientes([]);
    setBuscaSemResultados(false);
  }

  function limparClienteSelecionado() {
    onClienteChange(null);
    setTermoBuscaCPF('');
    setTermoBuscaNome('');
    setClientes([]);
    setBuscaSemResultados(false);
  }

  function handleCadastroSucesso(cliente: ClienteResponse) {
    setModalCadastroAberto(false);
    selecionarCliente(cliente);
  }

  const exibeResultados = !clienteSelecionado && (termoBuscaCPF || termoBuscaNome);
  let conteudoResultados: JSX.Element | null = null;

  if (estaCarregando) {
    conteudoResultados = <p className={styles.mensagem}>Carregando...</p>;
  } else if (clientes.length === 0) {
    conteudoResultados = (
      <div className={styles.semResultados}>
        <p className={styles.mensagem}>Nenhum cliente encontrado</p>
        {buscaSemResultados && (
            <Botao tipo="primario" onClick={() => setModalCadastroAberto(true)}>
            Cadastrar cliente
            </Botao>
        )}
      </div>
    );
  } else {
      conteudoResultados = (
          <ul className={styles.listaResultados} aria-label="Clientes encontrados">
              {clientes.map((cliente) => (
                  <li key={cliente.id} className={styles.itemResultado}>
                      <div className={styles.dadosResultado}>
                          <span className={styles.nomeResultado}>{cliente.nome}</span>
                          <span className={styles.documentoResultado}>{mascararCpfCnpj(cliente.cpfCnpj)}</span>
                      </div>
                      <Botao tipo="secundario" className={styles.botaoSelecionar}
                             onClick={() => selecionarCliente(cliente)}>
                          Selecionar
                      </Botao>
                  </li>
              ))}
          </ul>
      );
  }

  return (
    <div className={styles.selecionadorCliente}>
      {!clienteSelecionado && (
        <div className={styles.buscas}>
          <div className={styles.campoBusca}>
              <label htmlFor="cpf-busca">CPF/CNPJ</label>
            <div className={styles.inputComIcone}>
              <input
                id="cpf-busca"
                type="text"
                placeholder="Pesquisar por CPF ou CNPJ..."
                value={mascararCpfCnpj(termoBuscaCPF)}
                onChange={(e) => setTermoBuscaCPF(e.target.value.replace(/\D/g, '').slice(0, 14))}
                className={styles.input}
              />
              <Search size={18} className={styles.icone} />
            </div>
          </div>

          <div className={styles.campoBusca}>
            <label htmlFor="nome-busca">Nome</label>
            <div className={styles.inputComIcone}>
              <input
                id="nome-busca"
                type="text"
                placeholder="Pesquisar por nome..."
                value={termoBuscaNome}
                onChange={(e) => setTermoBuscaNome(e.target.value)}
                className={styles.input}
              />
              <Search size={18} className={styles.icone} />
            </div>
          </div>
        </div>
      )}

      {clienteSelecionado && (
        <div className={styles.clienteSelecionado}>
            <div className={styles.clienteTopo}>
                <span className={styles.clienteRotulo}><CheckCircle2 size={14}/> Cliente selecionado</span>
                <Botao tipo="secundario" className={styles.botaoTrocar} onClick={limparClienteSelecionado}>
                    Trocar
                </Botao>
            </div>
            <h3 className={styles.nomeCliente}>{clienteSelecionado.nome}</h3>
            <div className={styles.dadosCliente}>
                <span><b>CPF/CNPJ</b> {mascararCpfCnpj(clienteSelecionado.cpfCnpj)}</span>
                {clienteSelecionado.email && (
                    <span className={styles.emailCliente}
                          title={clienteSelecionado.email}><b>E-mail</b> {clienteSelecionado.email}</span>
                )}
          </div>
        </div>
      )}

      {exibeResultados && (
        <div className={styles.resultados}>
          <h3>Resultados da Busca</h3>
          {conteudoResultados}
        </div>
      )}

        {!clienteSelecionado && !exibeResultados && (
            <div className={styles.estadoVazio}>
                <UserSearch size={28} strokeWidth={1.5} aria-hidden="true"/>
                <span>Use os campos acima para localizar o cliente</span>
            </div>
        )}

        {erro && !clienteSelecionado &&
            <p className={styles.erro} role="alert">Selecione um cliente para continuar.</p>}

      <ModalFormulario
        titulo="Cadastrar Cliente"
        estaAberto={modalCadastroAberto}
        aoFechar={() => setModalCadastroAberto(false)}
      >
        <CriarCliente
          modoModal
          onCadastroSucesso={handleCadastroSucesso}
          onCancelar={() => setModalCadastroAberto(false)}
        />
      </ModalFormulario>
    </div>
  );
}
