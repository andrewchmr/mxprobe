// The words of the account pages in Brazilian Portuguese. The rules are in ../en/account.ts.
import type { AccountTexts } from '../en/account';
import { facts } from '../facts';

const { FREE } = facts('pt');

export const account: AccountTexts = {
  common: {
    loading: 'Carregando',
    copied: 'Copiado',
    copyFailed: 'Não foi possível copiar. Selecione o texto.',
    copyWhat: 'Copiar: {what}',
    copiedWhat: 'Copiado: {what}',
    cancel: 'Cancelar',
    neverUsed: 'Nunca',
    neverExpires: 'Nunca',
    noScript:
      'Esta página precisa de JavaScript. A ferramenta de linha de comando faz o mesmo: `npx mxprobe --help`',
  },

  errors: {
    network: 'A API não respondeu. Confira sua conexão e a página de status e tente novamente.',
    invalid_email: 'Este endereço de e-mail não é válido.',
    disposable_domain: 'Use um endereço que você vai manter: o código é enviado para ele.',
    undeliverable_email: 'Este endereço não pode receber e-mail.',
    rate_limited: 'Muitas requisições. Aguarde um minuto e tente novamente.',
    too_many_signups: 'Muitas contas novas a partir da sua rede hoje. Tente novamente amanhã.',
    mail_failed:
      'Não foi possível enviar o código por e-mail. Tente novamente em alguns minutos ou escreva para hello@mxprobe.dev.',
    invalid_login_code:
      'Este código não está correto ou não é mais válido. Um código funciona uma vez, por 10 minutos e 5 tentativas.',
    invalid_google_login: 'Este login com o Google não é válido ou já terminou. Comece de novo.',
    google_failed:
      'O login com o Google não funcionou. Tente novamente ou use um código por e-mail.',
    google_denied: 'O login com o Google foi cancelado.',
    google_unverified:
      'O Google não confirmou que este endereço é seu. Entre com um código por e-mail.',
    google_expired: 'O login com o Google demorou demais. Comece de novo.',
    invalid_session: 'Sua sessão terminou. Entre novamente.',
    key_revoked: 'Esta chave foi revogada. Crie uma nova no painel.',
    too_many_keys: 'Esta conta tem 10 chaves, e esse é o limite. Revogue uma primeiro.',
    unknown_key: 'Esta conta não tem essa chave.',
    unconfirmed_key:
      'Uma chave de API foi criada para o seu endereço antes de você entrar. Mantenha ou revogue essa chave primeiro.',
    payments_not_configured:
      'Os pagamentos estão desativados no momento. Escreva para hello@mxprobe.dev.',
    unknown: 'Algo não funcionou. Tente novamente ou escreva para hello@mxprobe.dev.',
  },

  login: {
    title: 'Entrar no MX Probe',
    google: 'Continuar com o Google',
    googleBusy: 'Abrindo o Google…',
    googleBack: 'Entrando…',
    or: 'ou',
    email: 'E-mail',
    emailPlaceholder: 'voce@empresa.com',
    send: 'Enviar um código por e-mail',
    sending: 'Enviando…',
    agree: `Sem senha. Um endereço novo recebe uma conta com ${FREE} verificações grátis, e não é preciso cartão. Ao continuar, você concorda com os [termos](/terms) e a [política de privacidade](/privacy).`,
    connecting: 'Entre para conectar o app à sua conta.',
    sent: 'Enviamos um código para {email}. Digite-o aqui, neste navegador.',
    code: 'Código de oito dígitos',
    codeTitle: 'Os oito dígitos do e-mail',
    signIn: 'Entrar',
    checking: 'Verificando…',
    otherEmail: 'Usar outro e-mail',
    newCode: 'Enviar um novo código',
    newCodeWait: 'Novo código disponível em um minuto',
  },

  consent: {
    title: 'Conectar {app}',
    asks: 'O app pede para verificar endereços de e-mail com a conta {email}.',
    sentToSite: 'O acesso é enviado para {to}. Continue só se você conhece este endereço.',
    sentToComputer:
      'O acesso é enviado para um programa neste computador, em {to}. Continue só se foi você que iniciou esta conexão.',
    sentToApp:
      'O acesso é enviado para o app neste dispositivo que abre endereços {to}. Não conseguimos verificar qual app é esse. Continue só se foi você que iniciou esta conexão.',
    points: [
      'Ele pode verificar endereços, ver seu saldo e criar um link de pagamento. Ele não pode pagar.',
      'Cada verificação usa 1 crédito da sua conta. Você tem {credits} créditos.',
      'Ele recebe a própria chave de API. Ela aparece em [Chaves de API]({href}) com o nome do app, e você pode revogá-la a qualquer momento.',
    ],
    allow: 'Permitir acesso',
    cancel: 'Cancelar',
    otherAccount: 'Usar outra conta',
    opening: 'Voltando para o app…',
    done: 'Se o app não abrir, você pode fechar esta aba.',
    reading: 'Lendo a solicitação…',
    noRequestTitle: 'Nenhum app está pedindo acesso',
    noRequest:
      'Inicie a conexão no seu cliente MCP. Ele abre esta página com uma solicitação. Uma solicitação vale por 15 minutos.',
    unknownTitle: 'Este app não está registrado',
    unknown:
      'Não conhecemos o app deste link. Nada foi autorizado. Remova a conexão no seu cliente MCP e adicione-a de novo.',
    addressTitle: 'Este endereço de retorno não está registrado',
    address:
      'O app quer a resposta em um endereço que ele não registrou. Nada foi autorizado. Remova a conexão no seu cliente MCP e adicione-a de novo.',
    invalidTitle: 'A solicitação do app não está correta',
    invalid: '{app} enviou uma solicitação que não podemos aceitar. Nada foi autorizado.',
    goBack: 'Voltar para {to}',
    fullTitle: 'Esta conta tem 10 chaves',
    full: 'Esse é o limite. Revogue uma e inicie a conexão de novo.',
    manageKeys: 'Abrir as chaves de API',
    failedTitle: 'Não funcionou',
    howItWorks: 'Como funciona a conexão',
  },

  paid: {
    title: 'Pagamento recebido',
    text: 'Os créditos entram na sua conta assim que a Stripe confirma o pagamento, normalmente em alguns segundos. Um recibo está a caminho por e-mail.',
    checkTitle: 'Confira',
    check:
      'Abra o [painel](/dashboard/billing), execute `npx mxprobe balance` ou chame `GET /v1/balance`. Um agente que está esperando os créditos pode continuar imediatamente com a mesma chave.',
    late: 'Se o saldo não mudar em cinco minutos, responda ao recibo ou escreva para [hello@mxprobe.dev](mailto:hello@mxprobe.dev) com o horário do pagamento.',
  },

  nav: {
    home: 'Início',
    usage: 'Uso',
    keys: 'Chaves de API',
    mcp: 'MCP',
    billing: 'Faturamento',
    docs: 'Documentação',
  },
  menu: {
    label: 'Menu da conta',
    account: 'Conta',
    theme: 'Tema',
    light: 'Claro',
    dark: 'Escuro',
    system: 'Sistema',
    language: 'Idioma',
    signOut: 'Sair',
  },
  unconfirmed:
    'Uma chave de API foi criada para o seu endereço antes de você entrar aqui. [Mantenha ou revogue essa chave](/dashboard/keys) antes de comprar créditos.',

  home: {
    balance: 'Saldo',
    credits: 'créditos',
    rateLimit: 'Limite de taxa',
    perMinute: 'verificações por minuto',
    last30: 'Últimos 30 dias',
    requests: 'requisições, {credits} créditos',
    firstTitle: 'Faça sua primeira requisição',
    noKey: 'Você ainda não tem uma chave de API. Crie uma e execute isto.',
    haveKeys: 'Coloque uma das suas chaves de API neste comando. Chaves ativas: {n}.',
    command: 'o comando curl',
    createKey: 'Criar uma chave',
    manageKeys: 'Gerenciar chaves',
    quickstart: 'Início rápido',
    creditsTitle: 'Créditos',
    creditsText:
      'Um crédito é um endereço verificado. Uma verificação cujo servidor de e-mail estava inacessível é reembolsada. Os créditos nunca expiram.',
    linkUsage: 'Requisições e créditos por dia',
    linkBilling: 'Comprar créditos, pagamentos e histórico de créditos',
    linkStatus: 'Status público da API e da sonda',
  },

  usage: {
    title: 'Uso',
    note: 'Últimos {n} dias, UTC',
    requests: 'Requisições',
    credits: 'Créditos',
    unitRequests: 'requisições',
    unitCredits: 'créditos',
    perDay: '{unit} por dia',
    byAction: 'Por ação',
    noChecks: 'Nenhuma verificação neste período.',
    days: 'Dias',
    daysText:
      'Os endereços que você verificou não estão aqui: eles são excluídos após 24 horas. Só as contagens ficam.',
    noRequests:
      'Nenhuma requisição neste período. O início rápido na documentação mostra a primeira.',
    day: 'Dia',
    checks: 'Verificações',
  },

  keys: {
    title: 'Chaves de API',
    create: 'Criar chave',
    newTitle: 'Sua nova chave',
    newText: 'Copie-a agora. Ela é exibida uma única vez, e guardamos apenas um hash.',
    key: 'chave',
    done: 'Concluído',
    createTitle: 'Criar chave de API',
    createText: 'Envie-a como `Authorization: Bearer`. Todas as chaves usam os mesmos créditos.',
    name: 'Nome',
    namePlaceholder: 'Por exemplo, laptop ou prod',
    revoked: 'Chave revogada',
    kept: 'Chave mantida',
    yoursTitle: 'Esta chave é sua?',
    yoursText:
      'A chave {prefix} foi criada em {date} com um cadastro pela API, antes de este endereço ser confirmado. Se foi você ou seu agente que a criou, mantenha-a. Se não, outra pessoa usou seu endereço: revogue a chave. Você pode comprar créditos depois de decidir.',
    keep: 'Manter a chave',
    revokeThe: 'Revogar a chave',
    emptyTitle: 'Nenhuma chave de API ainda',
    emptyText: 'Crie uma para começar a enviar requisições ou conecte um app na página MCP.',
    status: 'Status',
    secret: 'Chave secreta',
    created: 'Criada em',
    lastUsed: 'Último uso',
    unnamed: 'Sem nome',
    waits: 'Aguarda você',
    active: 'Ativa',
    actionsFor: 'Ações para {name}',
    revoke: 'Revogar chave',
    revokeTitle: 'Revogar esta chave?',
    revokeText:
      'Todo programa que usa {name} para imediatamente. Não é possível desfazer isto. Seus créditos ficam.',
    foot: 'Um app que você conecta via MCP tem a própria chave aqui, com o nome do app. Para conectar o Claude, o ChatGPT, o Cursor ou outro cliente, veja [MCP](/dashboard/mcp). Você pode ter {max} chaves, por exemplo uma para cada agente.',
  },

  billing: {
    title: 'Faturamento',
    credits: 'créditos',
    buyTitle: 'Comprar créditos',
    buyText:
      '{checks} verificações por {price}, um único pagamento, sem assinatura. Os créditos nunca expiram, e todos os pacotes entram no mesmo saldo. Pagamento com cartão pela Stripe.',
    one: '1 pacote',
    many: '{n} pacotes',
    amount: '{n} créditos',
    buy: 'Comprar',
    opening: 'Abrindo…',
    off: 'Os pagamentos estão desativados no momento. Escreva para hello@mxprobe.dev.',
    payments: 'Pagamentos',
    paymentsText:
      'Uma confirmação é enviada para {email} após cada pagamento. Dúvidas e reembolsos: hello@mxprobe.dev.',
    noPayments: 'Nenhum pagamento ainda.',
    date: 'Data',
    amountHead: 'Valor',
    creditsHead: 'Créditos',
    status: 'Status',
    paid: 'Pago',
    history: 'Histórico de créditos',
    historyText:
      'O que foi adicionado ao saldo. O que as verificações usaram está na página de uso.',
    nothing: 'Nada ainda.',
    kind: 'Tipo',
    reference: 'Referência',
    expires: 'Expira em',
    kinds: {
      signup: { label: 'Grátis', reference: 'Verificações grátis de uma conta nova' },
      purchase: { label: 'Compra', reference: 'Pagamento com cartão' },
      refund: { label: 'Reembolso', reference: 'O servidor de e-mail estava inacessível' },
      manual: { label: 'Ajuste', reference: 'Alterado pelo MX Probe' },
    },
  },

  mcp: {
    title: 'MCP',
    note: 'Dê verificação de e-mail ao seu agente em uma linha',
    tabs: 'Configuração por cliente',
    thenTell: 'Depois diga ao agente',
    firstPromptLabel: 'Primeiro prompt',
    firstPrompt:
      'Verifique hello@example.com com o MX Probe. Diga a ação, o motivo e quantos créditos restam. Antes de enviar e-mails para uma lista, verifique cada endereço e pule os que têm a ação kill.',
    setup: {
      'claude-code': {
        label: 'Claude Code',
        blurb:
          'Uma linha, e sem chave nela. Depois digite /mcp no Claude Code e escolha mxprobe: seu navegador abre, e você autoriza a conexão ali.',
        commands: [
          'Adicionar o servidor',
          'Ou como um plugin que roda na sua máquina, no Claude Code',
        ],
      },
      connectors: {
        label: 'Claude.ai / Claude Desktop',
        blurb:
          'Em Configurações, abra Conectores e adicione um conector personalizado com este endereço. O Claude faz o seu login e pede que você autorize a conexão. Não há nada para colar.',
        commands: ['Endereço do servidor'],
      },
      chatgpt: {
        label: 'ChatGPT',
        blurb:
          'Na web, com um plano pago: ative o modo de desenvolvedor em Configurações e adicione este endereço como servidor MCP personalizado com OAuth. O ChatGPT faz o seu login. Não há nada para colar.',
        commands: ['Endereço do servidor'],
      },
      config: {
        label: 'Cursor / arquivo de configuração',
        blurb:
          'Adicione isto à configuração MCP do cliente, por exemplo ~/.cursor/mcp.json. O cliente abre seu navegador, e você autoriza a conexão.',
        commands: [
          'Configuração MCP',
          'Se o seu cliente não consegue fazer login, envie uma chave',
        ],
      },
      codex: {
        label: 'Codex',
        blurb: 'Duas linhas em um terminal. A segunda abre seu navegador.',
        commands: [
          'Adicionar o servidor e fazer login',
          'Ou com uma chave, em ~/.codex/config.toml',
        ],
      },
      local: {
        label: 'Na sua máquina',
        blurb:
          'As mesmas ferramentas também rodam na sua máquina. Ali a verificação de DNS é gratuita e não precisa de chave; com uma chave, elas também perguntam ao servidor de e-mail. É preciso ter o Node 20 ou mais recente.',
        commands: [
          'Servidor MCP local, por exemplo no Claude Code',
          'Verificação de DNS gratuita de uma lista na linha de comando, sem chave',
          'Verificação da caixa de e-mail na linha de comando, com a sua chave',
        ],
      },
    },
    afterKey:
      'Onde um bloco mostrar {key}, coloque [uma chave de API](/dashboard/keys). Crie uma chave para cada agente, para poder revogar só uma. Um app que faz login recebe a própria chave.',
    afterDocs:
      'O servidor hospedado é api.mxprobe.dev/mcp, com os mesmos créditos e limites da API. A [documentação do MCP](/docs/mcp) lista cada ferramenta, e [llms.txt](/llms.txt) tem a API em uma página para um agente.',
  },
};
