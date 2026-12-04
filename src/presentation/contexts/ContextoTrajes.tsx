import {
  trajeRepository,
  TRAJE_CONSTANTS,
  trajeImagemRepository,
} from '@presentation/dependencies/trajes';
/* eslint-disable react-refresh/only-export-components */
import {createContext, ReactNode, useCallback, useContext, useRef, useState} from 'react';
import {TrajeRequest, TrajeResponse} from '@domain/entidades';
import {PaginacaoListagem, useEstadoListagemCrud} from './useEstadoListagemCrud';

interface EstadoTrajes {
  trajes: TrajeResponse[];
  trajeSelecionado: TrajeResponse | null;
  estaCarregando: boolean;
  erro: string | null;
  paginaAtual: number;
  totalPaginas: number;
  totalRegistros: number;
  tamanhoPagina: number;
}

interface ContextoTrajesType {
  estado: EstadoTrajes;
  adicionarTraje: (traje: TrajeResponse) => void;
  selecionarTraje: (traje: TrajeResponse | null) => void;
  definirCarregando: (carregando: boolean) => void;
  definirErro: (erro: string | null) => void;
  definirPaginacao: (paginacao: PaginacaoListagem) => void;
  carregarTrajes: (busca?: string, pagina?: number) => Promise<void>;
  atualizarTraje: (traje: TrajeResponse) => Promise<void>;
  removerTraje: (id: number) => Promise<void>;
  atualizarImagem: (trajeId: number, file: File) => Promise<string>;
  removerImagem: (trajeId: number) => Promise<void>;
}

const ContextoTrajes = createContext<ContextoTrajesType | undefined>(undefined);

export function ProvedorTrajes({ children }: { children: ReactNode }) {
  const {
    estado: estadoBase,
    definirItens,
    adicionarItem,
    atualizarItem,
    removerItem,
    definirCarregando,
    definirErro,
    definirPaginacao,
  } = useEstadoListagemCrud<TrajeResponse>(TRAJE_CONSTANTS.TAMANHO_PAGINA_PADRAO);

  const [trajeSelecionado, setTrajeSelecionado] = useState<TrajeResponse | null>(null);
  const requisicaoListagemRef = useRef(0);
  const selecionarTraje = useCallback(
      (traje: TrajeResponse | null) => setTrajeSelecionado(traje),
      []
  );
  const adicionarTraje = adicionarItem;

  const carregarTrajes = useCallback(
    async (busca?: string, pagina?: number): Promise<void> => {
      const requisicao = ++requisicaoListagemRef.current;
      definirCarregando(true);
      definirErro(null);

      try {
        const resultado = await trajeRepository.listar(
          busca,
          pagina ?? 0,
          TRAJE_CONSTANTS.TAMANHO_PAGINA_PADRAO
        );

        if (requisicao !== requisicaoListagemRef.current) return;

        definirItens(resultado.content);
        definirPaginacao({
          totalPaginas: Math.max(resultado.totalPages, 1),
          totalRegistros: resultado.totalElements,
          tamanhoPagina: TRAJE_CONSTANTS.TAMANHO_PAGINA_PADRAO,
          paginaAtual: resultado.number,
        });
      } catch (erro) {
        if (
            requisicao === requisicaoListagemRef.current &&
            erro instanceof Error &&
            erro.name !== 'AbortError'
        ) {
          definirErro('Erro ao carregar trajes');
        }
      } finally {
        if (requisicao === requisicaoListagemRef.current) definirCarregando(false);
      }
    },
      [definirCarregando, definirErro, definirItens, definirPaginacao]
  );

  const atualizarTraje = useCallback(
    async (traje: TrajeResponse): Promise<void> => {
      try {
        const request: TrajeRequest = {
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
          imagemUrl: traje.imagemUrl,
        };
        const atualizado = await trajeRepository.atualizar(traje.id, request);
        atualizarItem(atualizado);
      } catch (erro) {
        definirErro('Erro ao atualizar traje');
        throw erro;
      }
    },
      [atualizarItem, definirErro]
  );

  const removerTraje = useCallback(
    async (id: number): Promise<void> => {
      try {
        await trajeRepository.deletar(id);
        removerItem(id);
      } catch (erro) {
        definirErro('Erro ao remover traje');
        throw erro;
      }
    },
      [removerItem, definirErro]
  );

  const atualizarImagem = useCallback(
    async (trajeId: number, file: File): Promise<string> => {
      try {
        const novaUrl = await trajeImagemRepository.atualizarImagem(trajeId, file);
        const trajeAtualizado = estadoBase.itens.find((t) => t.id === trajeId);
        if (trajeAtualizado) {
          atualizarItem({...trajeAtualizado, imagem: novaUrl, imagemUrl: novaUrl});
        }
        return novaUrl;
      } catch (erro) {
        definirErro('Erro ao atualizar imagem');
        throw erro;
      }
    },
      [estadoBase.itens, atualizarItem, definirErro]
  );

  const removerImagem = useCallback(
    async (trajeId: number): Promise<void> => {
      try {
        await trajeImagemRepository.removerImagem(trajeId);
        const trajeAtualizado = estadoBase.itens.find((t) => t.id === trajeId);
        if (trajeAtualizado) {
          atualizarItem({...trajeAtualizado, imagem: '', imagemUrl: ''});
        }
      } catch (erro) {
        definirErro('Erro ao remover imagem');
        throw erro;
      }
    },
      [estadoBase.itens, atualizarItem, definirErro]
  );

  const estado: EstadoTrajes = {
    trajes: estadoBase.itens,
    trajeSelecionado,
    estaCarregando: estadoBase.estaCarregando,
    erro: estadoBase.erro,
    paginaAtual: estadoBase.paginaAtual,
    totalPaginas: estadoBase.totalPaginas,
    totalRegistros: estadoBase.totalRegistros,
    tamanhoPagina: estadoBase.tamanhoPagina,
  };

  const contextoValue: ContextoTrajesType = {
    estado,
    adicionarTraje,
    selecionarTraje,
    definirCarregando,
    definirErro,
    definirPaginacao,
    carregarTrajes,
    atualizarTraje,
    removerTraje,
    atualizarImagem,
    removerImagem,
  };

  return <ContextoTrajes.Provider value={contextoValue}>{children}</ContextoTrajes.Provider>;
}

export function useTrajes() {
  const contexto = useContext(ContextoTrajes);
  if (contexto === undefined) {
    throw new Error('useTrajes deve ser usado dentro de um ProvedorTrajes');
  }
  return contexto;
}
