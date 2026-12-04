import {fornecedorRepository} from '@presentation/dependencies/fornecedores';
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {FormularioFornecedor} from '@/presentation/pages/fornecedores/components/FormularioFornecedor';
import {useFornecedores} from '@/presentation/contexts';
import {FornecedorRequest} from '@domain/entidades';
export function CriarFornecedor() {
    const navigate = useNavigate();
    const {adicionarFornecedor} = useFornecedores();
    const [estaEnviando, setEstaEnviando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function handleSalvar(dados: FornecedorRequest) {
        setEstaEnviando(true);
        setErro(null);
        try {
            const novoFornecedor = await fornecedorRepository.criar(dados);
            adicionarFornecedor(novoFornecedor);
            navigate('/fornecedores/listar');
        } catch {
            setErro('Não foi possível cadastrar o fornecedor. Tente novamente.');
        } finally {
            setEstaEnviando(false);
        }
    }

    return (
        <FormularioFornecedor
            titulo="Adicionar Fornecedor"
            estaEnviando={estaEnviando}
            erroEnvio={erro}
            textoBotaoSalvar="Cadastrar"
            onSalvar={handleSalvar}
            onCancelar={() => navigate('/fornecedores')}
        />
    );
}
