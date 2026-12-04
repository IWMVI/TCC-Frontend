import {AvisoPreview} from '@/presentation/components/feedback';
import {Botao} from '@/presentation/components/base/Botao';
import {CampoFormulario} from '@/presentation/components/form/CampoFormulario';
import {Card} from '@/presentation/components/layout';
import styles from '@/presentation/pages/gestao/configuracoes/GestaoConfiguracoes.module.css';
import {useState} from 'react';

export function GestaoConfiguracoes() {
    const [empresa, setEmpresa] = useState({
        nomeFantasia: 'Ateliê Flor de Linho',
        cnpj: '12.345.678/0001-90',
        telefone: '(11) 98765-4321',
        endereco: 'Rua das Alfaiatarias, 120 — São Paulo/SP',
    });
    const [regras, setRegras] = useState({
        prazoDevolucaoDias: '3',
        multaAtrasoPercentual: '10',
        caucaoMinima: '150,00',
    });
    const [notificacoes, setNotificacoes] = useState({
        emailAtraso: true,
        emailDevolucao: false,
    });

    function alternarNotificacao(chave: keyof typeof notificacoes) {
        setNotificacoes((atual) => ({...atual, [chave]: !atual[chave]}));
    }

    return (
        <div className={styles.pagina}>
            <header className={styles.cabecalho}>
                <h1>Configurações</h1>
                <p>Preferências gerais do sistema</p>
            </header>

            <AvisoPreview
                mensagem="Pré-visualização de layout — estes campos ainda não são persistidos; o backend de configurações do sistema está pendente."/>

            <Card titulo="Dados da empresa">
                <div className={styles.grade}>
                    <CampoFormulario
                        label="Nome fantasia"
                        nome="nomeFantasia"
                        valor={empresa.nomeFantasia}
                        onChange={(valor) => setEmpresa((atual) => ({...atual, nomeFantasia: valor}))}
                    />
                    <CampoFormulario
                        label="CNPJ"
                        nome="cnpj"
                        valor={empresa.cnpj}
                        onChange={(valor) => setEmpresa((atual) => ({...atual, cnpj: valor}))}
                    />
                    <CampoFormulario
                        label="Telefone"
                        nome="telefone"
                        tipo="tel"
                        valor={empresa.telefone}
                        onChange={(valor) => setEmpresa((atual) => ({...atual, telefone: valor}))}
                    />
                    <CampoFormulario
                        label="Endereço"
                        nome="endereco"
                        valor={empresa.endereco}
                        onChange={(valor) => setEmpresa((atual) => ({...atual, endereco: valor}))}
                    />
                </div>
            </Card>

            <Card titulo="Regras de aluguel">
                <div className={styles.grade}>
                    <CampoFormulario
                        label="Prazo padrão de devolução (dias)"
                        nome="prazoDevolucaoDias"
                        tipo="number"
                        valor={regras.prazoDevolucaoDias}
                        onChange={(valor) => setRegras((atual) => ({...atual, prazoDevolucaoDias: valor}))}
                    />
                    <CampoFormulario
                        label="Multa por atraso (%)"
                        nome="multaAtrasoPercentual"
                        tipo="number"
                        valor={regras.multaAtrasoPercentual}
                        onChange={(valor) => setRegras((atual) => ({...atual, multaAtrasoPercentual: valor}))}
                    />
                    <CampoFormulario
                        label="Caução mínima (R$)"
                        nome="caucaoMinima"
                        valor={regras.caucaoMinima}
                        onChange={(valor) => setRegras((atual) => ({...atual, caucaoMinima: valor}))}
                    />
                </div>
            </Card>

            <Card titulo="Notificações">
                <div className={styles.listaNotificacoes}>
                    <label className={styles.notificacaoItem}>
                        <input
                            type="checkbox"
                            checked={notificacoes.emailAtraso}
                            onChange={() => alternarNotificacao('emailAtraso')}
                        />
                        <span>Notificar atraso de devolução por e-mail</span>
                    </label>
                    <label className={styles.notificacaoItem}>
                        <input
                            type="checkbox"
                            checked={notificacoes.emailDevolucao}
                            onChange={() => alternarNotificacao('emailDevolucao')}
                        />
                        <span>Notificar devolução concluída no mesmo dia</span>
                    </label>
                </div>
            </Card>

            <div className={styles.rodape}>
                <Botao disabled>Salvar alterações</Botao>
            </div>
        </div>
    );
}
