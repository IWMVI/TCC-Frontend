import {Navigate, Route, Routes} from 'react-router-dom';
import {Layout} from '@/presentation/components/layout/Layout';
import {Dashboard} from '@/presentation/pages/dashboard';
import {Clientes} from '@/presentation/pages/clientes/Clientes';
import {ListarClientes} from '@/presentation/pages/clientes/listar';
import {CriarCliente} from '@/presentation/pages/clientes/criar';
import {EditarCliente} from '@/presentation/pages/clientes/editar';
import {Trajes} from '@/presentation/pages/trajes/Trajes';
import {ListarTrajes} from '@/presentation/pages/trajes/listar';
import {CriarTraje} from '@/presentation/pages/trajes/criar';
import {EditarTraje} from '@/presentation/pages/trajes/editar';
import {Alugueis} from '@/presentation/pages/alugueis/Alugueis';
import {RealizarAluguel} from '@/presentation/pages/alugueis/realizar';
import {ListarAluguel} from '@/presentation/pages/alugueis/listar';
import {EditarAluguel} from '@/presentation/pages/alugueis/editar';
import {ProvedorClientes, ProvedorFornecedores, ProvedorTrajes} from '@/presentation/contexts';
import {ErrorBoundary} from '@/presentation/components/feedback/ErrorBoundary';
import {GestaoUsuarios} from '@/presentation/pages/gestao/usuarios';
import {GestaoConfiguracoes} from '@/presentation/pages/gestao/configuracoes';
import {Fornecedores} from '@/presentation/pages/fornecedores/Fornecedores';
import {ListarFornecedores} from '@/presentation/pages/fornecedores/listar';
import {CriarFornecedor} from '@/presentation/pages/fornecedores/criar';
import {EditarFornecedor} from '@/presentation/pages/fornecedores/editar';
import {FinanceiroVisaoGeral} from '@/presentation/pages/financeiro/visaoGeral';
import {FinanceiroContasPagar} from '@/presentation/pages/financeiro/contasPagar';
import {FinanceiroContasReceber} from '@/presentation/pages/financeiro/contasReceber';
import {FinanceiroFluxoCaixa} from '@/presentation/pages/financeiro/fluxoCaixa';

function App() {
  return (
    <ErrorBoundary>
      <ProvedorClientes>
        <ProvedorTrajes>
            <ProvedorFornecedores>
                <Routes>
                    <Route path="/" element={<Layout/>}>
                        <Route index element={<Navigate to="/dashboard" replace/>}/>
                        <Route path="dashboard" element={<Dashboard/>}/>
                        <Route path="clientes" element={<Clientes/>}/>
                        <Route path="clientes/listar" element={<ListarClientes/>}/>
                        <Route path="clientes/novo" element={<CriarCliente/>}/>
                        <Route path="clientes/:id/editar" element={<EditarCliente/>}/>
                        <Route path="trajes" element={<Trajes/>}/>
                        <Route path="trajes/listar" element={<ListarTrajes/>}/>
                        <Route path="trajes/novo" element={<CriarTraje/>}/>
                        <Route path="trajes/:id/editar" element={<EditarTraje/>}/>
                        <Route path="alugueis" element={<Alugueis/>}/>
                        <Route path="alugueis/novo" element={<RealizarAluguel/>}/>
                        <Route path="alugueis/listar" element={<ListarAluguel/>}/>
                        <Route path="alugueis/:id/editar" element={<EditarAluguel/>}/>
                        <Route path="fornecedores" element={<Fornecedores/>}/>
                        <Route path="fornecedores/listar" element={<ListarFornecedores/>}/>
                        <Route path="fornecedores/novo" element={<CriarFornecedor/>}/>
                        <Route path="fornecedores/:id/editar" element={<EditarFornecedor/>}/>
                        <Route path="financeiro/visao-geral" element={<FinanceiroVisaoGeral/>}/>
                        <Route path="financeiro/contas-pagar" element={<FinanceiroContasPagar/>}/>
                        <Route path="financeiro/contas-receber" element={<FinanceiroContasReceber/>}/>
                        <Route path="financeiro/fluxo-caixa" element={<FinanceiroFluxoCaixa/>}/>
                        <Route path="gestao/usuarios" element={<GestaoUsuarios/>}/>
                        <Route path="gestao/configuracoes" element={<GestaoConfiguracoes/>}/>
                    </Route>
                </Routes>
            </ProvedorFornecedores>
        </ProvedorTrajes>
      </ProvedorClientes>
    </ErrorBoundary>
  );
}

export default App;
