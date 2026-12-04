import {app, BrowserWindow, ipcMain, Menu, type MenuItemConstructorOptions, Notification, shell} from 'electron';
import {dirname, join} from 'path';
import {fileURLToPath} from 'url';
import log from 'electron-log';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

log.initialize();
log.info('Aplicação TCC iniciada');

app.commandLine.appendSwitch('disable-gpu-cache');

process.on('uncaughtException', (erro) => {
  log.error('Erro não tratado:', erro);
  app.exit(1);
});

process.on('unhandledRejection', (motivo) => {
  log.error('Rejeição não tratada:', motivo);
});

let janelaPrincipal: BrowserWindow | null = null;

const JANELA_LARGURA = 1200;
const JANELA_ALTURA = 800;

const PROTOCOLOS_EXTERNOS_PERMITIDOS = new Set(['http:', 'https:']);

function urlExternaPermitida(url: string): boolean {
    try {
        return PROTOCOLOS_EXTERNOS_PERMITIDOS.has(new URL(url).protocol);
    } catch {
        return false;
    }
}

function abrirLinkExterno(url: string): void {
    if (urlExternaPermitida(url)) {
        shell.openExternal(url);
    } else {
        log.warn(`Bloqueada tentativa de abrir URL externa não permitida: ${url}`);
    }
}

function registrarHandlersIpc(): void {
    ipcMain.on('notificacao', (_event, {mensagem, tipo}: { mensagem: string; tipo: 'sucesso' | 'erro' | 'info' }) => {
        log.info(`Notificação (${tipo}): ${mensagem}`);
        if (Notification.isSupported()) {
            new Notification({title: 'TCC - Sistema de Locação de Trajes', body: mensagem}).show();
        }
    });

    ipcMain.on('abrir-link-externo', (_event, url: string) => {
        abrirLinkExterno(url);
    });

    ipcMain.on('minimizar-janela', () => {
        janelaPrincipal?.minimize();
    });

    ipcMain.on('maximizar-janela', () => {
        if (!janelaPrincipal) return;
        if (janelaPrincipal.isMaximized()) {
            janelaPrincipal.unmaximize();
        } else {
            janelaPrincipal.maximize();
        }
    });

    ipcMain.on('fechar-janela', () => {
        janelaPrincipal?.close();
    });
}

function criarMenu(): void {
    const itemFerramentasDesenvolvedor: MenuItemConstructorOptions[] = app.isPackaged
        ? []
        : [{role: 'toggleDevTools', label: 'Ferramentas do Desenvolvedor'}];

    const menuVisualizar: MenuItemConstructorOptions[] = [
        {role: 'reload', label: 'Recarregar'},
        {role: 'forceReload', label: 'Forçar Recarregamento'},
        ...itemFerramentasDesenvolvedor,
        {type: 'separator'},
        {role: 'resetZoom', label: 'Zoom Padrão'},
        {role: 'zoomIn', label: 'Aumentar Zoom'},
        {role: 'zoomOut', label: 'Diminuir Zoom'},
        {type: 'separator'},
        {role: 'togglefullscreen', label: 'Tela Cheia'},
    ];

  const menu = Menu.buildFromTemplate([
    {
      label: 'Arquivo',
      submenu: [{role: 'quit', label: 'Sair'}],
    },
    {
      label: 'Editar',
      submenu: [
        { role: 'undo', label: 'Desfazer' },
        { role: 'redo', label: 'Refazer' },
        { type: 'separator' },
        { role: 'cut', label: 'Recortar' },
        { role: 'copy', label: 'Copiar' },
        { role: 'paste', label: 'Colar' },
        { role: 'selectAll', label: 'Selecionar Tudo' },
      ],
    },
    {
      label: 'Visualizar',
        submenu: menuVisualizar,
    },
    {
      label: 'Janela',
      submenu: [
        { role: 'minimize', label: 'Minimizar' },
        { role: 'close', label: 'Fechar' },
      ],
    },
    {
      label: 'Ajuda',
      submenu: [
        {
          label: 'Sobre o TCC',
          click: () => {
              abrirLinkExterno('https://github.com/anomalyco/tcc');
          },
        },
      ],
    },
  ]);
  Menu.setApplicationMenu(menu);
}

function criarJanela(): void {
  log.info('Criando janela principal');

  janelaPrincipal = new BrowserWindow({
    width: JANELA_LARGURA,
    height: JANELA_ALTURA,
    minWidth: 800,
    minHeight: 600,
    title: 'TCC - Sistema de Locação de Trajes',
    webPreferences: {
      preload: join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
    show: false,
  });

  janelaPrincipal.once('ready-to-show', () => {
    log.info('Janela pronta para exibir');
    janelaPrincipal?.show();
  });

  janelaPrincipal.on('closed', () => {
    janelaPrincipal = null;
  });

  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

  if (isDev) {
    const urlDev = process.env.VITE_DEV_SERVER_URL || 'http://localhost:5173';
    log.info(`Carregando URL de desenvolvimento: ${urlDev}`);
    janelaPrincipal.loadURL(urlDev);
  } else {
    const caminhoProducao = join(__dirname, '../dist/index.html');
    log.info(`Carregando arquivo de produção: ${caminhoProducao}`);
    janelaPrincipal.loadFile(caminhoProducao);
  }

  janelaPrincipal.webContents.setWindowOpenHandler(({ url }) => {
      abrirLinkExterno(url);
    return { action: 'deny' };
  });

    const origensPermitidas = new Set(
        [isDev ? process.env.VITE_DEV_SERVER_URL || 'http://localhost:5173' : null]
            .filter((v): v is string => Boolean(v))
            .map((url) => new URL(url).origin),
    );

    janelaPrincipal.webContents.on('will-navigate', (event, url) => {
        const destino = new URL(url);
        const navegacaoLocal = destino.protocol === 'file:';
        const navegacaoDevServer = origensPermitidas.has(destino.origin);
        if (!navegacaoLocal && !navegacaoDevServer) {
            event.preventDefault();
            log.warn(`Navegação bloqueada para origem não permitida: ${url}`);
        }
    });

    janelaPrincipal.webContents.session.setPermissionRequestHandler((_webContents, _permission, callback) => {
        callback(false);
    });
}

app.whenReady().then(() => {
  log.info('App está pronto');

    if (process.platform === 'win32') {
        app.setAppUserModelId('br.edu.fateczl.tcc');
    }

    registrarHandlersIpc();
  criarMenu();
  criarJanela();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      criarJanela();
    }
  });
});

app.on('window-all-closed', () => {
  log.info('Todas as janelas foram fechadas');
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  log.info('Aplicação encerrando');
});
