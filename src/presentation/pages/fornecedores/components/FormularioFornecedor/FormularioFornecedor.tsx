import {useState} from 'react';
import {Botao} from '@/presentation/components/base/Botao';
import {Card} from '@/presentation/components/layout/Card';
import {CampoFormulario} from '@/presentation/components/form/CampoFormulario';
import {FornecedorRequest, ROTULOS_TIPO_FORNECIMENTO, TipoFornecimento} from '@domain/entidades';
import {mascararCpfCnpj, mascararTelefone} from '@/presentation/utils/formatacoes';
import styles from '@/presentation/pages/fornecedores/components/FormularioFornecedor/FormularioFornecedor.module.css';

interface Erros {
    nome?: string;
    cpfCnpj?: string;
    email?: string;
    telefone?: string;
    endereco?: string;
}

interface FormularioFornecedorProps {
    titulo: string;
    valoresIniciais?: FornecedorRequest;
    estaEnviando: boolean;
    erroEnvio?: string | null;
    textoBotaoSalvar: string;
    onSalvar: (dados: FornecedorRequest) => void;
    onCancelar: () => void;
}

const VALORES_PADRAO: FornecedorRequest = {
    nome: '',
    cpfCnpj: '',
    email: '',
    telefone: '',
    endereco: '',
    tipoFornecimento: TipoFornecimento.TECIDOS,
};

export function FormularioFornecedor({
                                         titulo,
                                         valoresIniciais,
                                         estaEnviando,
                                         erroEnvio,
                                         textoBotaoSalvar,
                                         onSalvar,
                                         onCancelar,
                                     }: Readonly<FormularioFornecedorProps>) {
    const [dados, setDados] = useState<FornecedorRequest>(valoresIniciais ?? VALORES_PADRAO);
    const [erros, setErros] = useState<Erros>({});

    function atualizarCampo<K extends keyof FornecedorRequest>(
        campo: K,
        valor: FornecedorRequest[K]
    ) {
        setDados((atual) => ({...atual, [campo]: valor}));
        setErros((atual) => ({...atual, [campo]: undefined}));
    }

    function validar(): boolean {
        const novosErros: Erros = {};
        if (!dados.nome.trim()) novosErros.nome = 'Informe o nome ou razão social';
        if (!dados.cpfCnpj.trim()) novosErros.cpfCnpj = 'Informe o CPF ou CNPJ';
        if (!dados.email.trim()) novosErros.email = 'Informe o e-mail';
        if (!dados.telefone.trim()) novosErros.telefone = 'Informe o telefone';
        if (!dados.endereco.trim()) novosErros.endereco = 'Informe o endereço';
        setErros(novosErros);
        return Object.keys(novosErros).length === 0;
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (validar()) {
            onSalvar(dados);
        }
    }

    return (
        <form className={styles.formulario} onSubmit={handleSubmit}>
            <h1 className={styles.titulo}>{titulo}</h1>

            {erroEnvio && <div className={styles.erroEnvio}>{erroEnvio}</div>}

            <Card>
                <div className={styles.grade}>
                    <CampoFormulario
                        label="Nome / Razão Social"
                        nome="nome"
                        valor={dados.nome}
                        onChange={(valor) => atualizarCampo('nome', valor)}
                        erro={erros.nome}
                        obrigatorio
                    />
                    <CampoFormulario
                        label="CPF/CNPJ"
                        nome="cpfCnpj"
                        valor={dados.cpfCnpj}
                        onChange={(valor) => atualizarCampo('cpfCnpj', mascararCpfCnpj(valor))}
                        erro={erros.cpfCnpj}
                        obrigatorio
                        maxLength={18}
                    />
                    <CampoFormulario
                        label="E-mail"
                        nome="email"
                        tipo="email"
                        valor={dados.email}
                        onChange={(valor) => atualizarCampo('email', valor)}
                        erro={erros.email}
                        obrigatorio
                    />
                    <CampoFormulario
                        label="Telefone"
                        nome="telefone"
                        tipo="tel"
                        valor={dados.telefone}
                        onChange={(valor) => atualizarCampo('telefone', mascararTelefone(valor))}
                        erro={erros.telefone}
                        obrigatorio
                        maxLength={15}
                    />
                    <CampoFormulario
                        label="Endereço"
                        nome="endereco"
                        valor={dados.endereco}
                        onChange={(valor) => atualizarCampo('endereco', valor)}
                        erro={erros.endereco}
                        obrigatorio
                    />
                    <div className={styles.campoSelect}>
                        <label htmlFor="tipoFornecimento">Tipo de Fornecimento</label>
                        <select
                            id="tipoFornecimento"
                            value={dados.tipoFornecimento}
                            onChange={(e) =>
                                atualizarCampo('tipoFornecimento', e.target.value as TipoFornecimento)
                            }
                        >
                            {Object.values(TipoFornecimento).map((tipo) => (
                                <option key={tipo} value={tipo}>
                                    {ROTULOS_TIPO_FORNECIMENTO[tipo]}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </Card>

            <div className={styles.rodape}>
                <Botao tipoHtml="submit" tipo="primario" disabled={estaEnviando}>
                    {estaEnviando ? 'Salvando...' : textoBotaoSalvar}
                </Botao>
                <Botao tipo="secundario" onClick={onCancelar} disabled={estaEnviando}>
                    Cancelar
                </Botao>
            </div>
        </form>
    );
}
