import {fornecedorRepositorio} from '@presentation/dependencies/fornecedores';
import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {FormularioFornecedor} from '@/presentation/pages/fornecedores/components/FormularioFornecedor';
import {useFornecedores} from '@/presentation/contexts';
import {AtualizarFornecedorUseCase, BuscarFornecedorPorIdUseCase} from '@application/fornecedores';
import {FornecedorRequest, FornecedorResponse} from '@domain/entidades';

const buscarFornecedorPorIdUseCase = new BuscarFornecedorPorIdUseCase(fornecedorRepositorio);
const atualizarFornecedorUseCase = new AtualizarFornecedorUseCase(fornecedorRepositorio);

export function EditarFornecedor() {
    const navigate = useNavigate();
    const {id} = useParams<{ id: string }>();
    const {dispatch} = useFornecedores();
    const [fornecedor, setFornecedor] = useState<FornecedorResponse | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [estaEnviando, setEstaEnviando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        buscarFornecedorPorIdUseCase
            .executar(Number(id))
            .then(setFornecedor)
            .catch(() => setErro('Fornecedor não encontrado.'))
            .finally(() => setCarregando(false));
    }, [id]);

    async function handleSalvar(dados: FornecedorRequest) {
        if (!id) return;
        setEstaEnviando(true);
        setErro(null);
        try {
            const atualizado = await atualizarFornecedorUseCase.executar(Number(id), dados);
            dispatch({tipo: 'ATUALIZAR_FORNECEDOR', payload: atualizado});
            navigate('/fornecedores/listar');
        } catch {
            setErro('Não foi possível salvar as alterações. Tente novamente.');
        } finally {
            setEstaEnviando(false);
        }
    }

    if (carregando) {
        return <p>Carregando...</p>;
    }

    if (!fornecedor) {
        return <p>{erro ?? 'Fornecedor não encontrado.'}</p>;
    }

    return (
        <FormularioFornecedor
            titulo="Editar Fornecedor"
            valoresIniciais={fornecedor}
            estaEnviando={estaEnviando}
            erroEnvio={erro}
            textoBotaoSalvar="Salvar Alterações"
            onSalvar={handleSalvar}
            onCancelar={() => navigate('/fornecedores/listar')}
        />
    );
}
