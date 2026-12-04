import {clienteRepository} from '@presentation/dependencies/clientes';
import {Modal, Paginacao, Tabela} from '@/presentation/components';
import {ModalFormulario} from '@/presentation/components/feedback/ModalFormulario';
import {useClientes} from '@/presentation/contexts/ContextoClientes';
import styles from '@/presentation/pages/clientes/components/ModalClientesExcluidos/ModalClientesExcluidos.module.css';
import {mascararCelular, mascararCpfCnpj} from '@/presentation/utils/formatacoes';
import {TAMANHO_PAGINA_PADRAO} from '@domain/constants/comuns/paginacao';
import {ClienteResponse} from '@domain/entidades';
import {RotateCcw} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {Alert} from 'react-bootstrap';

interface ModalClientesExcluidosProps {
    estaAberto: boolean;
    aoFechar: () => void;
}

export function ModalClientesExcluidos({
                                           estaAberto,
                                           aoFechar,
                                       }: Readonly<ModalClientesExcluidosProps>) {
    const {adicionarCliente} = useClientes();
    const [clientes, setClientes] = useState<ClienteResponse[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);
    const [modalConfirmacaoAberto, setModalConfirmacaoAberto] = useState(false);
    const [clienteParaRecuperar, setClienteParaRecuperar] = useState<ClienteResponse | null>(null);
    const [estaRecuperando, setEstaRecuperando] = useState(false);
    const [paginaAtual, setPaginaAtual] = useState(0);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [totalRegistros, setTotalRegistros] = useState(0);

    useEffect(() => {
        if (erro) {
            const timer = setTimeout(() => setErro(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [erro]);

    const carregarExcluidos = useCallback(async (pagina?: number) => {
        setCarregando(true);
        setErro(null);
        try {
            const resultado = await clienteRepository.listarExcluidos(pagina ?? 0, TAMANHO_PAGINA_PADRAO);

            setClientes(resultado.content);
            setTotalPaginas(Math.max(resultado.totalPages, 1));
            setTotalRegistros(resultado.totalElements);
            setPaginaAtual(resultado.number);
        } catch {
            setErro('Erro ao carregar clientes excluídos');
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        if (estaAberto) {
            void carregarExcluidos();
        }
    }, [estaAberto, carregarExcluidos]);

    function abrirConfirmacao(cliente: ClienteResponse) {
        setClienteParaRecuperar(cliente);
        setModalConfirmacaoAberto(true);
    }

    function fecharConfirmacao() {
        setModalConfirmacaoAberto(false);
        setClienteParaRecuperar(null);
    }

    async function confirmarRecuperacao() {
        if (!clienteParaRecuperar) return;

        setEstaRecuperando(true);
        try {
            const clienteRecuperado = await clienteRepository.recuperarCliente(clienteParaRecuperar.id);
            setClientes((prev) => prev.filter((c) => c.id !== clienteRecuperado.id));
            setTotalRegistros((prev) => Math.max(prev - 1, 0));
            fecharConfirmacao();
            adicionarCliente(clienteRecuperado);
        } catch {
            fecharConfirmacao();
            setErro('Não foi possível recuperar o cliente. Tente novamente mais tarde.');
        } finally {
            setEstaRecuperando(false);
        }
    }

    const colunas = [
        {chave: 'id' as keyof ClienteResponse, titulo: 'ID', width: '60px'},
        {chave: 'nome' as keyof ClienteResponse, titulo: 'Nome', tipo: 'texto' as const},
        {
            chave: 'cpfCnpj' as keyof ClienteResponse,
            titulo: 'CPF/CNPJ',
            render: (cliente: ClienteResponse) => mascararCpfCnpj(cliente.cpfCnpj),
        },
        {
            chave: 'celular' as keyof ClienteResponse,
            titulo: 'Celular',
            render: (cliente: ClienteResponse) => mascararCelular(cliente.celular),
        },
        {
            chave: 'acoes' as keyof ClienteResponse,
            titulo: 'Ações',
            width: '90px',
            render: (cliente: ClienteResponse) => (
                <button
                    type="button"
                    className={styles.botaoRecuperar}
                    onClick={() => abrirConfirmacao(cliente)}
                    title="Recuperar cliente"
                >
                    <RotateCcw size={16} strokeWidth={1.75}/>
                </button>
            ),
        },
    ];

    return (
        <ModalFormulario titulo="Clientes Excluídos" estaAberto={estaAberto} aoFechar={aoFechar}>
            <div className={styles.conteudo}>
                <p className={styles.descricao}>Recupere clientes removidos do sistema.</p>

                {erro && (
                    <Alert variant="danger" onClose={() => setErro(null)} dismissible>
                        <p className={styles.mensagemErro}>{erro}</p>
                    </Alert>
                )}

                <div className={styles.tabelaWrapper}>
                    <Tabela
                        colunas={colunas}
                        dados={clientes}
                        estaCarregando={carregando}
                        linhasPorPagina={TAMANHO_PAGINA_PADRAO}
                        preencherLinhas={false}
                    />
                </div>

                <Paginacao
                    paginaAtual={paginaAtual}
                    totalPaginas={totalPaginas}
                    totalRegistros={totalRegistros}
                    tamanhoPagina={TAMANHO_PAGINA_PADRAO}
                    onPageChange={carregarExcluidos}
                />
            </div>

            <Modal
                estaAberto={modalConfirmacaoAberto}
                titulo="Recuperar Cliente"
                mensagem={`Deseja recuperar o cliente ${clienteParaRecuperar?.nome}? Ele voltará a aparecer na lista de clientes ativos.`}
                aoCancelar={fecharConfirmacao}
                aoConfirmar={confirmarRecuperacao}
                textoBotaoConfirmar={estaRecuperando ? 'Recuperando...' : 'Recuperar'}
                textoBotaoCancelar="Cancelar"
                tipoBotaoConfirmar="primario"
            />
        </ModalFormulario>
    );
}
