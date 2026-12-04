import {fornecedorRepositorio} from '@presentation/dependencies/fornecedores';
import {
    Botao,
    Card,
    MenuFiltrosLateral,
    Modal,
    Paginacao,
    PainelFiltro,
    PainelFiltroAcoes,
    PainelFiltroCampo,
    PainelFiltroControles,
    PainelFiltroInput,
    Tabela,
} from '@/presentation/components';
import {useFornecedores} from '@/presentation/contexts';
import paginaListagemStyles from '@/presentation/styles/PaginaListagem.module.css';
import styles from '@/presentation/pages/fornecedores/listar/ListarFornecedores.module.css';
import {mascararCpfCnpj, mascararTelefone} from '@/presentation/utils/formatacoes';
import {DeletarFornecedorUseCase, ListarFornecedoresUseCase} from '@application/fornecedores';
import {TAMANHO_PAGINA_PADRAO} from '@domain/constants/comuns/paginacao';
import {FornecedorResponse, ROTULOS_TIPO_FORNECIMENTO} from '@domain/entidades';
import {Edit2, Filter, MoreVertical, Trash2} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {Alert, Dropdown} from 'react-bootstrap';
import {Link} from 'react-router-dom';

const listarFornecedoresUseCase = new ListarFornecedoresUseCase(fornecedorRepositorio);
const deletarFornecedorUseCase = new DeletarFornecedorUseCase(fornecedorRepositorio);

export function ListarFornecedores() {
    const {estado, dispatch} = useFornecedores();
    const [painelFiltrosAberto, setPainelFiltrosAberto] = useState(false);
    const [filtros, setFiltros] = useState({termo: ''});
    const [termoAplicado, setTermoAplicado] = useState('');
    const [modalAberto, setModalAberto] = useState(false);
    const [fornecedorParaExcluir, setFornecedorParaExcluir] = useState<FornecedorResponse | null>(null);
    const [estaExcluindo, setEstaExcluindo] = useState(false);
    const abortControllerRef = useRef<AbortController | null>(null);
    const [alertaErro, setAlertaErro] = useState<string | null>(null);

    useEffect(() => {
        if (alertaErro) {
            const timer = setTimeout(() => setAlertaErro(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [alertaErro]);

    const carregarFornecedores = useCallback(
        async (busca?: string, pagina?: number) => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
            abortControllerRef.current = new AbortController();

            dispatch({tipo: 'SET_CARREGANDO', payload: true});
            setAlertaErro(null);
            try {
                const resultado = await listarFornecedoresUseCase.executar(busca, pagina ?? 0, TAMANHO_PAGINA_PADRAO);
                dispatch({tipo: 'SET_FORNECEDORES', payload: resultado.content});
                dispatch({
                    tipo: 'SET_PAGINACAO',
                    payload: {
                        totalPaginas: Math.max(resultado.totalPages, 1),
                        totalRegistros: resultado.totalElements,
                        tamanhoPagina: TAMANHO_PAGINA_PADRAO,
                        paginaAtual: resultado.number,
                    },
                });
            } catch {
                setAlertaErro('Erro ao carregar fornecedores');
            } finally {
                dispatch({tipo: 'SET_CARREGANDO', payload: false});
            }
        },
        [dispatch],
    );

    useEffect(() => {
        carregarFornecedores();
    }, [carregarFornecedores]);

    function buscarComFiltros() {
        setTermoAplicado(filtros.termo);
        setPainelFiltrosAberto(false);
        carregarFornecedores(filtros.termo || undefined, 0);
    }

    function limparFiltros() {
        setFiltros({termo: ''});
        setTermoAplicado('');
        setPainelFiltrosAberto(false);
        carregarFornecedores(undefined, 0);
    }

    function abrirModalExclusao(fornecedor: FornecedorResponse) {
        setFornecedorParaExcluir(fornecedor);
        setModalAberto(true);
    }

    function fecharModal() {
        setModalAberto(false);
        setFornecedorParaExcluir(null);
    }

    async function confirmarExclusao() {
        if (!fornecedorParaExcluir) return;
        setEstaExcluindo(true);
        try {
            await deletarFornecedorUseCase.executar(fornecedorParaExcluir.id);
            dispatch({tipo: 'REMOVER_FORNECEDOR', payload: fornecedorParaExcluir.id});
            fecharModal();
            carregarFornecedores(termoAplicado || undefined, estado.paginaAtual);
        } catch {
            fecharModal();
            setAlertaErro('Não foi possível excluir o fornecedor. Tente novamente mais tarde.');
        } finally {
            setEstaExcluindo(false);
        }
    }

    function handlePageChange(pagina: number) {
        carregarFornecedores(termoAplicado || undefined, pagina);
    }

    const colunas = [
        {chave: 'id' as keyof FornecedorResponse, titulo: 'ID', width: '60px'},
        {chave: 'nome' as keyof FornecedorResponse, titulo: 'Nome', tipo: 'texto' as const},
        {
            chave: 'cpfCnpj' as keyof FornecedorResponse,
            titulo: 'CPF/CNPJ',
            render: (fornecedor: FornecedorResponse) => mascararCpfCnpj(fornecedor.cpfCnpj),
        },
        {
            chave: 'tipoFornecimento' as keyof FornecedorResponse,
            titulo: 'Fornecimento',
            render: (fornecedor: FornecedorResponse) => ROTULOS_TIPO_FORNECIMENTO[fornecedor.tipoFornecimento],
        },
        {
            chave: 'telefone' as keyof FornecedorResponse,
            titulo: 'Telefone',
            render: (fornecedor: FornecedorResponse) => mascararTelefone(fornecedor.telefone),
        },
        {
            chave: 'acoes' as keyof FornecedorResponse,
            titulo: 'Ações',
            width: '80px',
            render: (fornecedor: FornecedorResponse) => (
                <div className={styles['listar-fornecedores__acoes']}>
                    <Dropdown align="end">
                        <Dropdown.Toggle
                            variant="light"
                            size="sm"
                            id={`acoes-${fornecedor.id}`}
                            className={styles['acao-toggle']}
                            aria-label="Ações"
                        >
                            <MoreVertical size={16}/>
                        </Dropdown.Toggle>
                        <Dropdown.Menu renderOnMount popperConfig={{strategy: 'fixed'}}>
                            <Dropdown.Item as={Link} to={`/fornecedores/${fornecedor.id}/editar`}>
                                <Edit2 size={14} className={styles['icone-editar']}/>
                                <span className={styles['acao-texto']}>Editar fornecedor</span>
                            </Dropdown.Item>
                            <Dropdown.Item onClick={() => abrirModalExclusao(fornecedor)}>
                                <Trash2 size={14} className={styles['icone-excluir']}/>
                                <span className={styles['acao-texto']}>Excluir fornecedor</span>
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            ),
        },
    ];

    return (
        <div className={paginaListagemStyles['pagina-listagem']} data-pagina-listagem>
            <header className={paginaListagemStyles['pagina-listagem__header']}>
                <div className={paginaListagemStyles['pagina-listagem__titulo']}>
                    <h1>Fornecedores</h1>
                    <p>Gerencie os fornecedores do ateliê</p>
                </div>
                <div className={paginaListagemStyles['pagina-listagem__acoes']}>
                    <Botao tipo="secundario" onClick={() => setPainelFiltrosAberto(true)}>
                        <Filter size={16}/>
                        Filtros
                    </Botao>
                    <Link to="/fornecedores/novo">
                        <Botao>Novo Fornecedor</Botao>
                    </Link>
                </div>
            </header>

            <MenuFiltrosLateral aberto={painelFiltrosAberto} onFechar={() => setPainelFiltrosAberto(false)}>
                <PainelFiltro variante="lateral">
                    <PainelFiltroControles>
                        <PainelFiltroCampo id="filtro-fornecedor-termo" label="Busca">
                            <PainelFiltroInput
                                id="filtro-fornecedor-termo"
                                type="text"
                                value={filtros.termo}
                                placeholder="Nome ou CPF/CNPJ..."
                                onChange={(e) => setFiltros({termo: e.target.value})}
                            />
                        </PainelFiltroCampo>
                    </PainelFiltroControles>
                    <PainelFiltroAcoes onBuscar={buscarComFiltros} onLimpar={limparFiltros}
                                       carregando={estado.estaCarregando}/>
                </PainelFiltro>
            </MenuFiltrosLateral>

            <Card preencheAltura>
                <div className={paginaListagemStyles['pagina-listagem__area-card']}>
                    {alertaErro && (
                        <Alert variant="danger" onClose={() => setAlertaErro(null)} dismissible
                               className={styles['alerta-fixo']}>
                            <Alert.Heading>Erro</Alert.Heading>
                            <p>{alertaErro}</p>
                        </Alert>
                    )}

                    <div className={paginaListagemStyles['pagina-listagem__tabela']}>
                        <Tabela
                            colunas={colunas}
                            dados={estado.fornecedores}
                            estaCarregando={estado.estaCarregando}
                            linhasPorPagina={estado.tamanhoPagina}
                        />
                    </div>

                    <div className={paginaListagemStyles['pagina-listagem__paginacao']}>
                        <Paginacao
                            paginaAtual={estado.paginaAtual}
                            totalPaginas={estado.totalPaginas || 1}
                            totalRegistros={estado.totalRegistros}
                            tamanhoPagina={estado.tamanhoPagina}
                            onPageChange={handlePageChange}
                        />
                    </div>
                </div>
            </Card>

            <Modal
                titulo="Confirmar Exclusão"
                mensagem={`Tem certeza que deseja excluir o fornecedor "${fornecedorParaExcluir?.nome}"? Esta ação não pode ser desfeita.`}
                estaAberto={modalAberto}
                aoConfirmar={confirmarExclusao}
                aoCancelar={fecharModal}
                textoBotaoConfirmar={estaExcluindo ? 'Excluindo...' : 'Excluir'}
                textoBotaoCancelar="Cancelar"
                tipoBotaoConfirmar="perigo"
            />
        </div>
    );
}
