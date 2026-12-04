import {
    trajeRepository,
    trajeImagemRepository,
  TRAJE_CONSTANTS,
} from '@presentation/dependencies/trajes';
import {LoadingState} from '@/presentation/components/feedback/LoadingState';
import {FormularioTraje} from '@/presentation/pages/trajes/components';
import {TrajeRequest} from '@domain/entidades';
import {converterDataUrlParaArquivo} from '@/presentation/utils/imagem';
import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';

export function EditarTraje() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [estaEnviando, setEstaEnviando] = useState(false);
  const [estaCarregando, setEstaCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [initialData, setInitialData] = useState<Partial<TrajeRequest>>();

  useEffect(() => {
    async function carregarTraje() {
      if (!id) return;
      try {
          const traje = await trajeRepository.buscarPorId(Number.parseInt(id, 10));
        setInitialData({
          nome: traje.nome,
          descricao: traje.descricao,
          tecido: traje.tecido,
          cor: traje.cor,
          estampa: traje.estampa,
          tipo: traje.tipo,
          valorItem: traje.preco,
          tamanho: traje.tamanho,
          textura: traje.textura,
          status: traje.status,
          genero: traje.genero,
          condicao: traje.condicao,
          imagemUrl: traje.imagem,
        });
      } catch {
        setErro('Traje não encontrado');
      } finally {
        setEstaCarregando(false);
      }
    }

    carregarTraje();
  }, [id]);

    useEffect(() => {
        if (erro) {
            const timer = setTimeout(() => setErro(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [erro]);

  async function handleSubmit(dados: TrajeRequest): Promise<number> {
    if (!id) return 0;

    setErro(null);
    setEstaEnviando(true);
    try {
      const temImagemNova = dados.imagemUrl && dados.imagemUrl.startsWith('data:');
      const dadosSemImagem = {
        ...dados,
          imagemUrl: temImagemNova ? '' : dados.imagemUrl || '',
      };

        await trajeRepository.atualizar(Number.parseInt(id, 10), dadosSemImagem);

      if (temImagemNova && dados.imagemUrl) {
          const file = converterDataUrlParaArquivo(dados.imagemUrl);
          await trajeImagemRepository.atualizarImagem(Number.parseInt(id, 10), file);
      }

      navigate(TRAJE_CONSTANTS.ROUTES.LISTAR);
      return Number.parseInt(id, 10);
    } catch {
        setErro('Não foi possível atualizar o traje. Verifique os dados e tente novamente.');
      return 0;
    } finally {
      setEstaEnviando(false);
    }
  }

  if (estaCarregando) {
    return <LoadingState mensagem="Carregando traje..." />;
  }

  return (
    <FormularioTraje
      titulo="Editar Traje"
      trajeInicial={initialData}
      estaEnviando={estaEnviando}
      erro={erro}
      onSubmit={handleSubmit}
    />
  );
}
