import {
    trajeRepository,
    trajeImagemRepository,
    TRAJE_CONSTANTS,
} from '@presentation/dependencies/trajes';
import {FormularioTraje} from '@/presentation/pages/trajes/components';
import {TrajeRequest, TrajeResponse} from '@domain/entidades';
import {converterDataUrlParaArquivo} from '@/presentation/utils/imagem';
import {useEffect, useState} from 'react';
import {Alert} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';

interface CriarTrajeProps {
  modoModal?: boolean;
  onCadastroSucesso?: (traje: TrajeResponse) => void;
  onCancelar?: () => void;
}

export function CriarTraje({
  modoModal = false,
  onCadastroSucesso,
  onCancelar,
}: Readonly<CriarTrajeProps>) {
  const navigate = useNavigate();
  const [estaEnviando, setEstaEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
    const [alertaSucesso, setAlertaSucesso] = useState(false);

    useEffect(() => {
        if (erro) {
            const timer = setTimeout(() => setErro(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [erro]);

  function voltarParaInicial() {
      setAlertaSucesso(false);
    if (modoModal && onCancelar) {
      onCancelar();
      return;
    }

    navigate(TRAJE_CONSTANTS.ROUTES.LISTA);
  }

    async function handleSubmit(dados: TrajeRequest): Promise<number | undefined> {
    setErro(null);
    setEstaEnviando(true);
    try {
      const temImagemNova = dados.imagemUrl?.startsWith('data:') ?? false;
      const dadosSemImagem = {
        ...dados,
          imagemUrl: temImagemNova ? '' : dados.imagemUrl || '',
      };

        const criado = await trajeRepository.criar(dadosSemImagem);

      if (temImagemNova && dados.imagemUrl) {
          const file = converterDataUrlParaArquivo(dados.imagemUrl);
          await trajeImagemRepository.atualizarImagem(criado.id, file);
      }

      if (modoModal) {
        onCadastroSucesso?.(criado);
        return criado.id;
      }

        setAlertaSucesso(true);
        setTimeout(() => voltarParaInicial(), 2500);
      return criado.id;
    } catch {
        setErro('Não foi possível criar o traje. Verifique os dados e tente novamente.');
        setAlertaSucesso(false);
    } finally {
      setEstaEnviando(false);
    }
  }

  return (
    <>
        {alertaSucesso && (
            <Alert
                variant="success"
                onClose={voltarParaInicial}
                dismissible
                style={{position: 'fixed', top: '1rem', right: '1rem', zIndex: 9999, minWidth: '300px'}}
            >
                <Alert.Heading>Traje criado!</Alert.Heading>
                <p>Redirecionando para a lista de trajes...</p>
            </Alert>
        )}

        {erro && !alertaSucesso && (
            <Alert
                variant="danger"
                onClose={() => setErro(null)}
                dismissible
                style={{position: 'fixed', top: '1rem', right: '1rem', zIndex: 9999, minWidth: '300px'}}
            >
                <Alert.Heading>Falha ao criar traje</Alert.Heading>
                <p>{erro}</p>
            </Alert>
        )}

      <FormularioTraje
        titulo="Cadastrar Novo Traje"
        estaEnviando={estaEnviando}
        erro={null}
        onSubmit={handleSubmit}
        modoModal={modoModal}
        onCancel={onCancelar}
      />
    </>
  );
}
