import {
  enderecoCepRepository,
  medidasClienteRepository as medidaApi,
} from '@presentation/dependencies/clientes';
import {useCallback, useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Botao} from '@/presentation/components/base/Botao';
import {
  ClienteRequest,
  ClienteResponse,
  construirPayloadMedidaFeminina,
  construirPayloadMedidaMasculina,
  determinarMedidasParaSalvar,
  SiglaEstado,
} from '@domain/entidades';
import {
  mascararCelular,
  mascararCep,
  mascararCpfCnpj,
  mascararTelefone,
} from '@/presentation/utils/formatacoes';
import {formatarMedida} from '@/presentation/pages/clientes/components/FormularioCliente/formatacoes';
import {useMedidas} from '@/presentation/pages/clientes/components/FormularioCliente/useMedidas';
import styles from '@/presentation/pages/clientes/components/FormularioCliente/FormularioCliente.module.css';

type Sexo = 'masculino' | 'feminino';
type TipoPessoa = 'fisica' | 'juridica';

const ESTADOS = Object.values(SiglaEstado);

interface Erros {
  cpfCnpj?: string;
  nome?: string;
  email?: string;
  celular?: string;
  cep?: string;
  logradouro?: string;
  numero?: string;
  cidade?: string;
  bairro?: string;
}

interface FormularioClienteProps {
  titulo: string;
  initialData?: Partial<ClienteRequest> & {
    sexo?: 'MASCULINO' | 'FEMININO' | 'NEUTRO';
    medidas?: Record<string, number>;
    medidaId?: number;
  };
  estaEnviando: boolean;
  erro: string | null;
  onSubmit: (dados: ClienteRequest) => Promise<number | ClienteResponse | void>;
  clienteId?: number;
  modoModal?: boolean;
  onCancel?: () => void;
}

export function FormularioCliente({
  titulo,
  initialData,
  estaEnviando,
  erro,
  onSubmit,
  clienteId,
  modoModal = false,
  onCancel,
}: Readonly<FormularioClienteProps>) {
  const navigate = useNavigate();

  const [sexo, setSexo] = useState<Sexo>(
    initialData?.sexo === 'MASCULINO'
      ? 'masculino'
      : initialData?.sexo === 'FEMININO'
        ? 'feminino'
        : 'feminino' // NEUTRO ou undefined -> feminino como default
  );
  const [tipoPessoa, setTipoPessoa] = useState<TipoPessoa>(
    initialData?.cpfCnpj && initialData.cpfCnpj.replaceAll(/\D/g, '').length === 14
      ? 'juridica'
      : 'fisica'
  );
  const [nome, setNome] = useState(initialData?.nome ?? '');
  const [cpfCnpj, setCpfCnpj] = useState(initialData?.cpfCnpj ?? '');
  const [email, setEmail] = useState(initialData?.email ?? '');
  const [celular, setCelular] = useState(
    initialData?.celular ? mascararCelular(initialData.celular) : ''
  );
  const [fixo, setFixo] = useState('');
  const [cep, setCep] = useState(initialData?.endereco?.cep ?? '');
  const [logradouro, setLogradouro] = useState(initialData?.endereco?.logradouro ?? '');
  const [numero, setNumero] = useState(initialData?.endereco?.numero ?? '');
  const [bairro, setBairro] = useState(initialData?.endereco?.bairro ?? '');
  const [cidade, setCidade] = useState(initialData?.endereco?.cidade ?? '');
  const [estado, setEstado] = useState<SiglaEstado>(
    (initialData?.endereco?.estado as SiglaEstado) ?? SiglaEstado.SP
  );
  const [complemento, setComplemento] = useState(initialData?.endereco?.complemento ?? '');
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [erroCep, setErroCep] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [tentouSalvar, setTentouSalvar] = useState(false);

  const {medidas, listaMedidas, handleMedidaKeyDown, temMedidas} = useMedidas(
      sexo,
      initialData?.medidas,
      tipoPessoa === 'juridica'
  );

  function validar(): Erros {
    const e: Erros = {};
    if (!cpfCnpj.trim()) e.cpfCnpj = 'CPF/CNPJ obrigatório';
    if (!nome.trim()) e.nome = 'Nome obrigatório';
    if (!email.trim()) e.email = 'E-mail obrigatório';
    if (!celular.trim()) e.celular = 'Celular obrigatório';
    if (!cep.trim()) e.cep = 'CEP obrigatório';
    if (!logradouro.trim()) e.logradouro = 'Endereço obrigatório';
    if (!numero.trim()) e.numero = 'Número obrigatório';
    if (!cidade.trim()) e.cidade = 'Cidade obrigatória';
    if (!bairro.trim()) e.bairro = 'Bairro obrigatório';
    return e;
  }

  const validarFormulario = useCallback(validar, [
    cpfCnpj,
    nome,
    email,
    celular,
    cep,
    logradouro,
    numero,
    cidade,
    bairro,
  ]);

  // Revalida em tempo real após primeira tentativa de salvar
  useEffect(() => {
    if (tentouSalvar) setErros(validarFormulario());
  }, [validarFormulario, tentouSalvar]);

  // Mapeia erro da API para o campo correspondente
  const erroApi = erro ? mapearErroApi(erro) : {};

  function mapearErroApi(msg: string): Erros {
    const m = msg.toLowerCase();
    if (m.includes('email')) return { email: msg };
    if (m.includes('cpf') || m.includes('cnpj')) return { cpfCnpj: msg };
    if (m.includes('celular') || m.includes('telefone')) return { celular: msg };
    if (m.includes('nome')) return { nome: msg };
    if (m.includes('cep')) return { cep: msg };
    return {};
  }

  const errosCombinados: Erros = { ...erroApi, ...erros };

  async function buscarCep() {
    const cepNum = cep.replaceAll(/\D/g, '');
    if (cepNum.length !== 8) return;
    setBuscandoCep(true);
    setErroCep('');
    try {
      const endereco = await enderecoCepRepository.buscarPorCep(cepNum);
      if (!endereco) {
        setErroCep('CEP não encontrado');
      } else {
        setLogradouro(endereco.logradouro);
        setBairro(endereco.bairro);
        setCidade(endereco.cidade);
        setEstado(endereco.estado);
      }
    } catch {
      setErroCep('Erro ao buscar CEP');
    } finally {
      setBuscandoCep(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTentouSalvar(true);
    const novosErros = validarFormulario();
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    const dadosCliente: ClienteRequest = {
      nome,
      cpfCnpj: cpfCnpj.replaceAll(/\D/g, ''),
      email,
      celular: celular.replaceAll(/\D/g, ''),
      sexo: tipoPessoa === 'juridica' ? 'NEUTRO' : sexo === 'masculino' ? 'MASCULINO' : 'FEMININO',
      endereco: {
        cep: cep.replaceAll(/\D/g, ''),
        logradouro,
        numero,
        bairro,
        cidade,
        estado,
        complemento,
      },
    };

    const clienteIdSalvo = await onSubmit(dadosCliente);
    const idSalvo = typeof clienteIdSalvo === 'number' ? clienteIdSalvo : clienteIdSalvo?.id;

    // Salva medidas se clienteId disponível e alguma medida foi preenchida
    const medidaId = initialData?.medidaId;
    const idParaMedidas = idSalvo ?? clienteId;

    if (idParaMedidas && temMedidas) {
      const {salvarFeminina, salvarMasculina} = determinarMedidasParaSalvar(
          tipoPessoa,
          sexo,
          medidas
      );
      try {
        if (salvarFeminina) {
          const payload = construirPayloadMedidaFeminina(idParaMedidas, medidas);
          if (medidaId) {
            await medidaApi.atualizarMedidasFeminina(payload, medidaId);
          } else {
            await medidaApi.criarMedidaFeminina(payload);
          }
        }
        if (salvarMasculina) {
          const payload = construirPayloadMedidaMasculina(idParaMedidas, medidas);
          if (medidaId) {
            await medidaApi.atualizarMedidasMasculina(payload, medidaId);
          } else {
            await medidaApi.criarMedidaMasculina(payload);
          }
        }
      } catch {
        // medidas falham silenciosamente — cliente já foi salvo
      }
    }
  }

  function handleCancelar() {
    if (onCancel) {
      onCancel();
      return;
    }

    navigate('/clientes/listar');
  }

  const mostrarCancelar = !modoModal || Boolean(onCancel);

  function campo(
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    opts?: {
      placeholder?: string;
      maxLength?: number;
      tipo?: string;
      onBlur?: () => void;
      disabled?: boolean;
      obrigatorio?: boolean;
      className?: string;
    }
  ) {
    const erroMsg = errosCombinados[id as keyof Erros];
    return (
      <div className={`${styles.fc__campo} ${opts?.className ?? ''}`}>
        <label className={styles.fc__label} htmlFor={id}>
          {label}
          {opts?.obrigatorio && <span className={styles.fc__obrigatorio}>*</span>}
        </label>
        <input
          id={id}
          name={id}
          type={opts?.tipo ?? 'text'}
          className={`${styles.fc__input} ${tentouSalvar && erroMsg ? styles['fc__input--erro'] : ''}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={opts?.onBlur}
          placeholder={opts?.placeholder}
          maxLength={opts?.maxLength}
          disabled={opts?.disabled}
          autoComplete="off"
        />
        {tentouSalvar && erroMsg && <span className={styles.fc__erro_campo}>{erroMsg}</span>}
      </div>
    );
  }

  return (
    <div className={styles.fc}>
      <h1 className={styles.fc__titulo}>{titulo}</h1>

      <form onSubmit={handleSubmit} className={styles.fc__form} noValidate>
        {/* ── Coluna esquerda ── */}
        <div className={styles.fc__esquerda}>
          <div className={styles.fc__painel}>
            {/* Tipo Pessoa + CPF/CNPJ */}
            <div className={styles['fc__linha-tipo-cpf']}>
              <div className={styles.fc__campo}>
                <label className={styles.fc__label} htmlFor="tipoPessoa">
                  Tipo<span className={styles.fc__obrigatorio}>*</span>
                </label>
                <select
                  id="tipoPessoa"
                  name="tipoPessoa"
                  value={tipoPessoa}
                  className={`${styles.fc__select} ${styles['fc__select--tipo-pessoa']}`}
                  onChange={(e) => setTipoPessoa(e.target.value as TipoPessoa)}
                >
                  <option value="fisica">Pessoa Física</option>
                  <option value="juridica">Pessoa Jurídica</option>
                </select>
              </div>
              {campo(
                'cpfCnpj',
                tipoPessoa === 'fisica' ? 'CPF' : 'CNPJ',
                cpfCnpj,
                (v) => setCpfCnpj(mascararCpfCnpj(v)),
                {
                  placeholder: tipoPessoa === 'fisica' ? '000.000.000-00' : '00.000.000/0000-00',
                  maxLength: tipoPessoa === 'fisica' ? 14 : 18,
                  obrigatorio: true,
                  className: styles['fc__campo--narrow'],
                }
              )}
            </div>

            {/* Nome */}
            {campo('nome', 'Nome', nome, setNome, { obrigatorio: true })}

            {/* Sexo - apenas pessoa física */}
            {tipoPessoa === 'fisica' && (
              <div className={styles.fc__campo}>
                <span className={styles.fc__label}>Sexo</span>
                <div className={styles.fc__radios}>
                  {(['masculino', 'feminino'] as Sexo[]).map((v) => (
                    <label key={v} className={styles.fc__radio}>
                      <input
                        type="radio"
                        name="sexo"
                        value={v}
                        checked={sexo === v}
                        onChange={() => setSexo(v)}
                      />
                      {v === 'masculino' ? 'Masculino' : 'Feminino'}
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.fc__divisor} />

            {/* CEP + Endereço */}
            <div className={styles['fc__linha-cep']}>
              <div className={styles.fc__campo}>
                <label className={styles.fc__label} htmlFor="cep">
                  CEP<span className={styles.fc__obrigatorio}>*</span>
                </label>
                <input
                  id="cep"
                  name="cep"
                  type="text"
                  className={`${styles.fc__input} ${tentouSalvar && errosCombinados.cep ? styles['fc__input--erro'] : ''}`}
                  value={cep}
                  onChange={(e) => {
                    setCep(mascararCep(e.target.value));
                    setErroCep('');
                  }}
                  onBlur={buscarCep}
                  placeholder="00000-000"
                  maxLength={9}
                  disabled={buscandoCep}
                />
                {tentouSalvar && errosCombinados.cep && (
                  <span className={styles.fc__erro_campo}>{errosCombinados.cep}</span>
                )}
                {erroCep && <span className={styles.fc__erro_campo}>{erroCep}</span>}
              </div>
              {campo('logradouro', 'Endereço', logradouro, setLogradouro, { obrigatorio: true })}
            </div>

            <div className={styles['fc__linha-3']}>
              {campo('numero', 'Num.', numero, setNumero, { obrigatorio: true })}
              {campo('cidade', 'Cidade', cidade, setCidade, { obrigatorio: true })}
              {campo('bairro', 'Bairro', bairro, setBairro, { obrigatorio: true })}
            </div>

            <div className={styles['fc__linha-compl']}>
              {campo('complemento', 'Compl.', complemento, setComplemento)}
              <div className={styles.fc__campo}>
                <label className={styles.fc__label} htmlFor="estado">
                  U.F<span className={styles.fc__obrigatorio}>*</span>
                </label>
                <select
                  id="estado"
                  name="estado"
                  value={estado}
                  className={styles.fc__select}
                  onChange={(e) => setEstado(e.target.value as SiglaEstado)}
                >
                  {ESTADOS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fc__divisor} />

            {/* E-mail */}
            {campo('email', 'E-mail', email, setEmail, { tipo: 'email', obrigatorio: true })}

            {/* Telefones */}
            <div className={styles['fc__linha-2']}>
              {campo('celular', 'Celular', celular, (v) => setCelular(mascararCelular(v)), {
                placeholder: '(00) 00000-0000',
                maxLength: 15,
                obrigatorio: true,
              })}
              {campo('fixo', 'Fixo', fixo, (v) => setFixo(mascararTelefone(v)), {
                placeholder: '(00) 0000-0000',
                maxLength: 14,
              })}
            </div>
          </div>
        </div>

        {/* ── Coluna direita: medidas ── */}
        <div className={styles.fc__direita}>
          <div className={styles['fc__medidas-bloco']}>
            <p className={styles['fc__medidas-titulo']}>
              Medidas <span className={styles['fc__medidas-unidade']}>em cm</span>
            </p>
            <div
              className={`${styles.fc__medidas} ${listaMedidas.length <= 6 ? styles['fc__medidas--2col'] : ''}`}
            >
              {listaMedidas.map(({ campo: c, label }, i) => {
                const ativo = (medidas[c] ?? 0) > 0;
                return (
                  <div
                    key={c}
                    className={`${styles['fc__medida-card']} ${listaMedidas.length <= 6 && i === listaMedidas.length - 1 ? styles['fc__medida-card--full'] : ''}`}
                    tabIndex={0}
                    role="spinbutton"
                    aria-label={`${label}: ${formatarMedida(medidas[c] ?? 0)}`}
                    onKeyDown={(e) => handleMedidaKeyDown(c, e)}
                  >
                    <span className={styles['fc__medida-card__label']}>{label}</span>
                    <span
                      className={`${styles['fc__medida-card__valor']} ${ativo ? styles['fc__medida-card__valor--ativo'] : ''}`}
                    >
                      {formatarMedida(medidas[c] ?? 0)}
                    </span>
                    <span className={styles['fc__medida-card__hint']}>Informe a medida</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Rodapé ── */}
        <div className={styles.fc__acoes}>
          {mostrarCancelar && (
            <Botao tipo="secundario" onClick={handleCancelar} disabled={estaEnviando}>
              Cancelar
            </Botao>
          )}
          <Botao tipo="primario" tipoHtml="submit" disabled={estaEnviando}>
            {estaEnviando ? 'Salvando...' : 'Salvar'}
          </Botao>
        </div>
      </form>
    </div>
  );
}
