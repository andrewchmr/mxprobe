// The words of the public pages in Brazilian Portuguese. The rules are in ../en/ui.ts.
import type { Ui } from '../en/ui';
import { facts } from '../facts';

const { n, FREE, PACK, PRICE, PER_1000 } = facts('pt');

export const ui: Ui = {
  meta: {
    title: 'MX Probe: verificação de e-mail para agentes',
    description: `API de verificação de e-mail para agentes de IA e desenvolvedores. Uma chamada retorna send, hold ou kill para um endereço, com o motivo. ${FREE} verificações grátis, depois ${PRICE} por ${PACK}. Os créditos nunca expiram.`,
  },
  nav: {
    docs: 'Docs',
    status: 'Status',
    pricing: 'Preços',
    reference: 'Referência da API',
    dashboard: 'Painel',
    getKey: 'Obter chave de API',
  },
  footer: {
    label: 'Site',
    product: 'Produto',
    home: 'Início',
    useCases: 'Casos de uso',
    allUseCases: 'Todos os casos de uso',
    docs: 'Docs',
    compare: 'Comparar',
    best: 'Melhores APIs de verificação 2026',
    alternatives: 'Alternativas à ZeroBounce',
    calculator: 'Calculadora de custo',
    company: 'Empresa',
    about: 'Sobre',
    contact: 'Contato',
    terms: 'Termos',
    privacy: 'Privacidade',
    facts:
      'A sonda nunca envia uma mensagem. Os endereços verificados são excluídos após 24 horas. O motor e a ferramenta de linha de comando são open source (MIT).',
    notice:
      'Feito por [@andrewchmr](https://x.com/andrewchmr). O MX Probe não é afiliado aos provedores de e-mail nem aos serviços com os quais é comparado.',
    operational: 'Todos os serviços estão no ar',
    degraded: 'Alguns serviços estão degradados',
    outage: 'Serviço fora do ar',
  },
  landing: {
    title: 'Verificação de e-mail para agentes.',
    subtitle: 'Send, hold ou kill.',
    lead: `API de verificação de e-mail para agentes de IA e desenvolvedores. Uma chamada diz se um endereço pode receber e-mail, e por quê. ${FREE} verificações são grátis, depois ${PRICE} por ${PACK}. Os créditos nunca expiram. Requisições com falha são gratuitas.`,
    getKey: `Obter uma chave, ${FREE} verificações grátis`,
    readDocs: 'Ler a documentação',
    points: [
      {
        title: 'Uma instrução, não uma pontuação',
        text: 'Cada endereço recebe `send`, `hold` ou `kill` e uma frase com o motivo. Um `kill` exige prova: a sintaxe está errada, não há servidor de e-mail, ou o servidor diz que a caixa de e-mail não existe. Todas as regras estão na [documentação](/docs/verdicts).',
      },
      {
        title: 'Créditos que não punem',
        text: 'Requisição com falha: grátis. Erro de sintaxe: grátis. Endereço repetido em uma chamada: grátis. Servidor de e-mail inacessível: reembolsado. Os créditos nunca expiram, e o saldo para em zero, nunca abaixo.',
      },
      {
        title: 'Feito para agentes',
        text: 'Um [servidor MCP](/docs/mcp) hospedado que você conecta com um endereço, uma chave com uma chamada, um documento OpenAPI, uma [ferramenta de linha de comando](/docs/cli) e um cliente Node. A sonda nunca envia uma mensagem. O motor é [open source](https://github.com/andrewchmr/mxprobe).',
      },
    ],
    request: {
      title: 'Uma requisição, do seu jeito',
      text: 'A mesma verificação a partir de um shell, do Node, da ferramenta de linha de comando ou como uma ferramenta que um agente chama via MCP. A mesma resposta e o mesmo preço em todos os casos.',
      tabs: 'Requisição por cliente',
      cli: 'Linha de comando',
      copy: 'Copiar',
      copied: 'Copiado',
      copyLabel: 'Copiar a requisição',
      response: 'resposta, a mesma em todos os casos',
      keyTitle: `Obter uma chave: ${FREE} verificações grátis, sem cartão`,
    },
    status: {
      title: 'Status',
      text: 'A API e a sonda de caixas de e-mail são verificadas a cada hora. A página tem 90 dias de histórico.',
      more: 'Por verificação, 90 dias',
    },
    pricing: {
      title: 'Preços',
      text: 'Compre um pacote e use no seu ritmo. Todos os pacotes entram no mesmo saldo. Um único pagamento, sem assinatura. Os preços são em dólares americanos.',
      after:
        'Limite de taxa: 60 verificações por minuto, até 100 endereços por chamada. Créditos não usados são reembolsados por 14 dias. [Todos os preços e regras](/pricing).',
    },
    faqTitle: 'Perguntas',
  },
  packs: {
    pack: 'Pacote',
    price: 'Preço',
    checks: 'Verificações',
    per: `Por ${n(1000)} verificações`,
    free: 'Grátis',
    freeNote: 'uma vez, sem cartão',
    one: '1 pacote',
    many: '{n} pacotes',
  },
  faq: [
    {
      q: 'O que é o MX Probe?',
      a: `O MX Probe é uma API de verificação de e-mail para agentes de IA e desenvolvedores. Você envia um endereço e recebe uma instrução: send, hold ou kill, com o motivo. Ele pergunta ao servidor de e-mail do domínio se a caixa de e-mail existe. Ele nunca envia uma mensagem. ${FREE} verificações são grátis, depois ${PRICE} por ${PACK}.`,
    },
    {
      q: 'O que significam send, hold e kill?',
      a: '**send**: o servidor de e-mail aceitou a caixa de e-mail. **hold**: a resposta não é certa, por exemplo um domínio catch-all, um greylisting ou um servidor que recusou a sonda; envie só se você tiver uma alternativa. **kill**: o domínio não tem servidor de e-mail, ou o servidor disse que a caixa de e-mail não existe. Uma recusa da sonda nunca vira um kill.',
    },
    {
      q: 'Quanto custa uma verificação?',
      a: `Um crédito por endereço com sintaxe válida. Um endereço com erro de sintaxe não custa nada, um endereço repetido na mesma chamada conta uma vez, e uma verificação cujo servidor de e-mail estava inacessível é reembolsada. Um pacote tem ${PACK} créditos por ${PRICE}, ou ${PER_1000} por ${n(1000)}.`,
    },
    {
      q: 'Existe assinatura?',
      a: 'Não. Você compra um pacote quando precisa. Os créditos nunca expiram. Com saldo zero, a API responde 402 com um link de pagamento, e nunca há fatura por uso excedente.',
    },
    {
      q: 'Como uso o MX Probe a partir de um agente?',
      a: 'Conecte o servidor MCP hospedado: `claude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp`. Você faz login e autoriza a conexão no navegador; não há chave para copiar. Também funciona no Claude.ai, no ChatGPT, no Cursor e no Codex. As mesmas ferramentas também rodam na sua máquina com `npx mxprobe mcp`, e um agente pode obter a própria chave de API com uma chamada a `POST /v1/signup`.',
    },
    {
      q: 'Um agente pode pagar?',
      a: 'Não. Quando os créditos acabam, o agente recebe um link de pagamento para o operador dele. Uma pessoa abre o link e paga com cartão na Stripe, e os créditos entram na conta.',
    },
    {
      q: 'A verificação envia um e-mail?',
      a: 'Não. A sonda abre uma conexão com o servidor de e-mail, informa o destinatário, lê a resposta e se desconecta antes que qualquer mensagem seja enviada.',
    },
    {
      q: 'O que acontece com os endereços que eu verifico?',
      a: 'Eles ficam em um log por 24 horas para depuração e depois são excluídos. Eles não vão para nenhuma outra empresa: só o servidor de e-mail do endereço vê o endereço.',
    },
    {
      q: 'O que ele não consegue me dizer?',
      a: 'Um domínio catch-all aceita todos os endereços, então nenhuma verificação consegue dizer se uma caixa de e-mail específica existe ali. Alguns servidores de e-mail não respondem a uma sonda. Nesses casos você recebe hold e o motivo, não um palpite.',
    },
    {
      q: 'Posso pedir reembolso?',
      a: 'Sim. Créditos não usados de um pacote comprado nos últimos 14 dias são reembolsados mediante pedido. Escreva para hello@mxprobe.dev.',
    },
  ],
  status: {
    title: 'Status',
    description:
      'Estado atual da API do MX Probe e da sonda de caixas de e-mail, verificado a cada hora, com 90 dias de histórico.',
    reading: 'Carregando o status…',
    states: {
      operational: 'Todos os sistemas estão funcionando',
      degraded: 'Desempenho degradado',
      outage: 'Fora do ar',
      unknown: 'Status desconhecido',
    },
    checkNames: {
      api: { title: 'API', sub: 'A API responde a uma requisição.' },
      smtp_probe: {
        title: 'Sonda de caixas de e-mail',
        sub: 'A sonda pergunta a um servidor de e-mail real e recebe uma resposta definitiva.',
      },
    },
    lastCheckAt: 'Última verificação: {when}.',
    noAnswer: 'A API não respondeu.',
    how: 'O estado vem de uma verificação que roda a cada hora no nosso servidor: ela chama a API e pergunta a um servidor de e-mail do Google sobre uma caixa de e-mail. Os mesmos dados em JSON: [api.mxprobe.dev/status](https://api.mxprobe.dev/status).',
    daily: 'Sucesso diário, últimos {n} dias',
    noData: 'sem dados',
    noNewData: 'sem dados novos',
    successIn: 'de sucesso em {n} dias',
    lastCheck: 'Última verificação',
    lastSuccess: 'Último sucesso',
    never: 'nunca',
    checks: 'Verificações',
    checksText:
      'O resultado mais recente de cada verificação. O histórico de uma verificação começa no dia em que esta página entrou no ar; uma barra cinza é um dia sem dados.',
    check: 'Verificação',
    days90: '90 dias',
    newest: 'Resultado mais recente',
    noCheck: 'Nenhuma verificação foi feita ainda.',
    promise: 'O que prometemos',
    promises: [
      'Os números desta página são o que a verificação viu. Uma verificação que falhou conta como falha.',
      'Uma requisição com falha não custa nada.',
      'Uma verificação cujo servidor de e-mail estava inacessível retorna `hold`, e o crédito é reembolsado na mesma resposta.',
      'Não há garantia de uptime assinada. Se você precisa de uma, escreva para [hello@mxprobe.dev](mailto:hello@mxprobe.dev).',
    ],
    incidents: 'Incidentes',
    noIncidents: 'Nenhum registrado.',
  },
  calculator: {
    addresses: 'Endereços a verificar',
    range: 'De {min} a {max}.',
    sizes: 'Quantidades comuns',
    caption:
      '{n} verificações, em dólares americanos. “Até”: o serviço também vende tamanhos que não temos aqui, então o preço real pode ser menor.',
    service: 'Serviço',
    pay: 'Você paga',
    per: `Por ${n(1000)} usadas`,
    upTo: 'até {price}',
  },
  useCases: {
    title: 'O que você pode fazer com a verificação de e-mail',
    lead: 'Oito tarefas para uma verificação de e-mail, cada uma com as chamadas que usa, quanto custa e os limites a considerar.',
    description:
      'Casos de uso de uma API de verificação de e-mail: agentes de IA, cold email, formulários de cadastro, limpeza de listas, dados de CRM, geração de leads, newsletters e importações, com chamadas e custos.',
    free: `${FREE} verificações grátis, sem cartão.`,
    getKey: 'Obter uma chave grátis',
    readDocs: 'Ler a documentação',
    readMore: 'Saiba mais',
    calls: 'Chamadas usadas',
    reference: 'Referência completa da API',
    more: 'Mais casos de uso',
    all: 'Todos os casos de uso',
    tryTitle: 'Teste com os seus próprios endereços',
    tryText: `${FREE} verificações grátis, sem cartão. Os créditos nunca expiram, e requisições com falha não custam nada.`,
  },
  feedback: {
    title: 'Enviar feedback',
    message: 'Mensagem',
    placeholder: 'O que faria você pagar por isto, ou o que impediu você?',
    email: 'Seu e-mail, se quiser uma resposta',
    send: 'Enviar',
    sending: 'Enviando…',
    done: 'Recebido. Obrigado.',
    failed: 'Não funcionou. Escreva para hello@mxprobe.dev.',
  },
  copy: 'Copiar',
  copied: 'Copiado',
};
