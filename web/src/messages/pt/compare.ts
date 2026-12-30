// The comparison pages in Brazilian Portuguese. The rules are in ../en/compare.ts.
import type { CompareText } from '@/lib/compare';
import { facts } from '../facts';

const { n, usd, FREE, PRICE, PACK } = facts('pt');

export const compare: CompareText = {
  services: {
    zerobounce: {
      bestFor: 'sinalização de spam traps e ferramentas de entregabilidade',
      expire:
        '2 anos após a última compra, para clientes que se cadastraram depois de 1º de junho de 2026 ([termos](https://www.zerobounce.net/terms-of-use))',
      free: '100 por mês, com um domínio de empresa',
      catchAll: 'um status separado; uma etapa extra pode resolver uma parte deles',
      notSure: '`unknown` não é cobrado',
      mcp: '[sim, hospedado](https://www.zerobounce.net/mcp)',
      key: 'no painel',
      limits: `[${n(80_000)} requisições em 10 segundos](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)`,
      batch: '100 endereços em uma chamada em lote; arquivos com a API de arquivos',
      retention: 'no máximo 30 dias',
      strengths: [
        'Ela tem status próprios para spam traps conhecidas e para pessoas que marcam e-mails como spam. O MX Probe não tem.',
        'Ela tem ferramentas em torno da entrega: testes de posicionamento na caixa de entrada, aquecimento de e-mail (warmup) e monitoramento de blocklists e de DMARC.',
        'Você pode fazer upload de um arquivo no painel.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch-all`, `unknown`', '`hold`'],
        ['`spamtrap`, `abuse`, `do_not_mail`', 'sem equivalente: o MX Probe não conhece esses'],
      ],
      priceNote:
        'A página de preços da ZeroBounce também diz que os créditos nunca expiram. A regra para clientes novos está nos termos, então a tabela usa os termos.',
    },
    hunter: {
      bestFor: 'encontrar endereços e verificá-los em um só lugar',
      expire: '12 meses ([Data Platform](https://hunter.io/data-platform))',
      free: '50 créditos por mês, até 100 verificações',
      catchAll: 'um status separado, `accept_all`',
      notSure: '`unknown` não é cobrado',
      mcp: '[sim, hospedado](https://hunter.io/api-documentation/v2)',
      key: 'no painel; mais chaves pela API com uma chave que você já tem',
      limits: '[10 por segundo, 300 por minuto](https://hunter.io/api-documentation/v2)',
      batch: `1 endereço por chamada; até ${n(100_000)} na ferramenta em massa`,
      retention:
        '15 meses para resultados em massa pagos; outras regras para outros dados ([política de privacidade](https://hunter.io/privacy-policy))',
      strengths: [
        'Ela encontra endereços, não só os verifica, e mostra as páginas públicas onde viu um endereço.',
        'Ela tem sequências de e-mail, integrações com CRMs, uma extensão de navegador e um complemento para o Google Sheets.',
        'Ela tem uma ferramenta em massa com upload.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`accept_all`, `unknown`', '`hold`'],
        ['`webmail`', '`send`, `hold` ou `kill`: o MX Probe também pergunta a esses servidores'],
        ['`disposable`', 'sem equivalente: o MX Probe não os sinaliza em uma verificação'],
      ],
      priceNote:
        'Os preços da Hunter são de um plano Data Platform só com créditos de verificação. Ele é pago uma vez por 12 meses e se renova até você cancelar; a Hunter diz que não tem um plano de pagamento conforme o uso.',
      summary:
        'Ela encontra endereços, não só os verifica, e mostra as páginas públicas onde viu um endereço. Ela tem sequências de e-mail, integrações com CRMs, uma extensão de navegador e um complemento para o Google Sheets. Ela tem uma ferramenta em massa com upload.',
    },
    millionverifier: {
      bestFor: 'arquivos grandes a um preço baixo',
      expire: 'nunca',
      free: '100, uma vez',
      catchAll: 'um status separado; o crédito é devolvido por padrão',
      notSure: '`unknown` é devolvido por padrão',
      mcp: 'não encontrado',
      key: 'no painel',
      limits:
        '[160 requisições por segundo](https://help.millionverifier.com/email-verification-api/real-time-api)',
      batch: 'arquivos com até 1 milhão de endereços',
      retention: '30 dias para arquivos enviados',
      strengths: [
        `Se você verifica mais de cerca de ${n(330_000)} endereços, ela custa menos: ${n(500_000)} verificações custam ${usd(299)} lá e ${usd(450)} aqui, e 1 milhão custa ${usd(449)} lá e ${usd(900)} aqui.`,
        'Ela devolve por padrão o crédito de resultados catch-all e desconhecidos. O MX Probe cobra um `hold` e só o reembolsa quando o servidor estava inacessível.',
        'Você pode fazer upload de um arquivo com até 1 milhão de endereços, e a API é muito mais rápida.',
        'Ela tem mais de 40 integrações e uma verificação diária dos contatos novos no Mailchimp, no HubSpot e no ActiveCampaign.',
      ],
      map: [
        ['`ok`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch_all`, `unknown`, `error`', '`hold`'],
        ['`disposable`', 'sem equivalente: o MX Probe não os sinaliza em uma verificação'],
      ],
      priceNote:
        'Se uma grande parte da sua lista está em domínios catch-all, os créditos devolvidos tornam o preço real da MillionVerifier menor do que na tabela.',
      summary: `Se você verifica mais de cerca de ${n(330_000)} endereços, ela custa menos do que o MX Probe: 1 milhão de verificações custa ${usd(449)} lá e ${usd(900)} aqui. Ela devolve por padrão o crédito de resultados catch-all e desconhecidos. Você pode fazer upload de um arquivo com até 1 milhão de endereços. Ela tem mais de 40 integrações e uma verificação diária dos contatos novos no Mailchimp, no HubSpot e no ActiveCampaign.`,
    },
    emailable: {
      bestFor: 'equipes com muitas integrações',
      expire: 'nunca',
      free: '250, uma vez',
      catchAll: 'em `risky`, com o campo `accept_all`',
      notSure: '`unknown` é devolvido',
      mcp: 'não encontrado; ela tem uma CLI e uma skill para agentes de programação',
      key: 'no painel',
      limits: '[25 requisições por segundo](https://emailable.com/docs/api/rate-limits/)',
      batch: `${n(50_000)} endereços em um lote da API`,
      retention: 'no máximo 30 dias; você pode definir um prazo menor',
      strengths: [
        'Ela tem relatórios de posicionamento na caixa de entrada e monitoramento de blocklists.',
        'Você pode fazer upload de um arquivo no painel, e ela tem muitas integrações.',
        'Ela dá mais verificações grátis no início: 250.',
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote: `A página de preços da Emailable mostra a moeda local. Os preços em dólares para ${n(10_000)} e ${n(100_000)} são da [página de comparação dela](https://emailable.com/compare/bouncer/).`,
      summary:
        'Ela tem relatórios de posicionamento na caixa de entrada e monitoramento de blocklists. Você pode fazer upload de um arquivo no painel, e ela tem muitas integrações. Ela dá mais verificações grátis no início: 250.',
    },
    bouncer: {
      bestFor: 'dados na UE e pontuações de risco',
      expire: 'nunca',
      free: '100, uma vez',
      catchAll: 'em `risky`, com o campo `domain.acceptAll`',
      notSure: '`unknown` não é cobrado',
      mcp: '[sim, hospedado](https://www.usebouncer.com/email-verification-mcp-server/)',
      key: 'no painel',
      limits: `[${n(1000)} requisições por minuto](https://docs.usebouncer.com/api-reference/real-time/verify-email)`,
      batch: `${n(100_000)} endereços em um lote`,
      retention: 'até 60 dias, depois anonimizados',
      strengths: [
        'A verificação de toxicidade dela dá uma pontuação a endereços que apareceram em um vazamento, que estão em muitas listas ou que podem ser spam traps.',
        'Ela processa e armazena os dados na UE ([DPA](https://www.usebouncer.com/dpa/)).',
        `Você pode comprar um pacote pequeno: ${n(1000)} por ${usd(8)}.`,
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote:
        'A Bouncer vende as ferramentas de entregabilidade separadamente dos créditos de verificação.',
      summary: `A verificação de toxicidade dela dá uma pontuação a endereços que apareceram em um vazamento, que estão em muitas listas ou que podem ser spam traps. Ela processa e armazena os dados na UE ([DPA](https://www.usebouncer.com/dpa/)). Você pode comprar um pacote pequeno: ${n(1000)} por ${usd(8)}.`,
    },
  },

  words: {
    checks: '{n} verificações',
    sizeFor: '{n} por {price}',
    never: 'nunca',
    mcpOurs: 'sim, hospedado e na sua máquina',
    notSureOurs: 'um `hold` custa 1 crédito; com um servidor inacessível, ele é reembolsado',
    catchAllOurs: '`hold`, 1 crédito',
    service: 'Serviço',
    bestFor: 'Ideal para',
    expire: 'Expiração dos créditos',
    mcp: 'Servidor MCP',
    catchAll: 'Domínio catch-all',
    notSure: 'Sem resposta certa',
    bestForOurs: 'agentes e integrações pequenas e claras',
    moreAbout: 'Mais: [MX Probe vs {name}]({href}).',
  },

  versus: {
    short: 'vs {name}',
    title: 'MX Probe vs {name}',
    lead: 'Duas APIs de verificação de e-mail lado a lado. Os dados sobre {name} vêm das páginas do próprio serviço, lidas em {date}. Nós fazemos o MX Probe, então confira o que importa para você.',
    description: `Comparação entre MX Probe e {name}: preço de ${n(10_000)} e ${n(100_000)} verificações, expiração dos créditos, resultados catch-all e desconhecidos, limites de taxa, MCP e o que {name} faz melhor.`,
    same: {
      heading: 'O que é igual',
      body: 'Os dois verificam a sintaxe, o domínio e a caixa de e-mail, e os dois perguntam ao servidor de e-mail sem enviar uma mensagem. Os dois têm uma API HTTP com chave e um painel com o uso e o saldo. Nenhum dos dois consegue dizer com certeza se uma caixa de e-mail específica existe em um domínio catch-all só pela resposta do servidor de e-mail.',
    },
    different: {
      heading: 'O que é diferente',
      answer: ['Resposta', '`send`, `hold` ou `kill`, e o motivo em uma frase'],
      catchAll: ['Domínio catch-all', '`hold`, com `catch_all: true`'],
      notSure: 'Sem resposta certa',
      key: ['Chave de API', 'no painel, ou uma chamada a `POST /v1/signup`'],
      mcp: ['Servidor MCP', '[sim, hospedado](/docs/mcp), e na sua máquina com `npx mxprobe mcp`'],
      limits: ['Limite de velocidade', '60 verificações por minuto por conta'],
      batch: ['Tamanho de uma chamada', '100 endereços; sem upload de arquivo'],
      retention: ['Os endereços verificados são mantidos por', '24 horas'],
      freeCheck: [
        'Verificação gratuita do domínio, sem chave',
        'sim, com a CLI open source',
        'não encontrado',
      ],
    },
    prices: {
      heading: 'Preços',
      smallest: 'Menor compra',
      free: ['Grátis', `${FREE}, uma vez`],
      expire: 'Expiração dos créditos',
      after:
        'A [calculadora de custo](/email-verification-cost-calculator) mostra o preço para a sua própria quantidade.',
    },
    better: 'Quando {name} é a melhor escolha',
    moving: {
      heading: 'Como migrar',
      body: 'A API tem uma chamada: `POST /v1/verify` com `{"emails": [...]}` e `Authorization: Bearer <key>`. O resultado de cada endereço tem `action`, `verdict`, `reason` e `checks`. Veja a que correspondem aqui os resultados de {name}:',
      after: `Toda conta nova tem ${FREE} verificações grátis, sem cartão. Isso basta para passar os mesmos endereços pelos dois serviços e comparar as respostas antes de migrar. O [início rápido](/docs) tem a primeira requisição.`,
    },
  },

  best: {
    title: 'As melhores APIs de verificação de e-mail em 2026',
    lead: 'Seis serviços, comparados em preço, resultados incertos, limites e MCP. Nós fazemos o MX Probe, e ele é o primeiro aqui para uma tarefa: verificações a partir de um agente ou de código a um preço baixo. Os dados foram lidos em {date}.',
    description: `As melhores APIs de verificação de e-mail em 2026: MX Probe, MillionVerifier, Bouncer, Emailable, Hunter e ZeroBounce comparados em preço por ${n(10_000)} e ${n(100_000)} verificações, expiração dos créditos, resultados catch-all e MCP.`,
    list: {
      heading: 'A lista resumida',
      after:
        'Os preços são os preços de tabela de uma única compra desse tamanho, em dólares americanos, sem descontos. O preço da Hunter é de um plano de 12 meses que se renova.',
    },
    choose: {
      heading: 'Como escolher',
      body: [
        'Você verifica endereços um por vez, a partir de código ou de um agente? Então uma resposta clara, um mínimo baixo e um servidor MCP importam mais do que uma página de upload. O MX Probe, a Bouncer, a Hunter e a ZeroBounce têm um servidor MCP hospedado.',
        `Você limpa um único arquivo grande e nada mais? Escolha um serviço com upload. A MillionVerifier aceita um arquivo de até 1 milhão de endereços e devolve o crédito de resultados catch-all e desconhecidos. A partir de cerca de ${n(340_000)} verificações, ela também tem o menor preço dos seis. O MX Probe não tem upload, e a 60 verificações por minuto uma lista de ${n(100_000)} leva um pouco mais de um dia.`,
        'Você se preocupa com spam traps e com pessoas que marcam e-mails como spam? A ZeroBounce tem um status para elas, e a Bouncer tem uma pontuação. Nenhum serviço encontra todas.',
        'Você ainda não tem os endereços? A Hunter os encontra e verifica em um só lugar.',
      ],
    },
    uncertain: {
      heading: 'O que você paga quando a resposta não é certa',
      body: [
        'Toda lista tem endereços sem resposta certa: o domínio aceita tudo, ou o servidor não fala com a sonda. Compare esta regra, não só o preço de tabela.',
      ],
    },
    limits: {
      heading: 'O que nenhum serviço consegue fazer',
      body: [
        'Uma API faz ao servidor de e-mail a mesma pergunta que um remetente faz. Alguns servidores respondem sim para todos os endereços, alguns se recusam a falar com um computador desconhecido, e alguns pedem para tentar mais tarde. Nesses casos, uma resposta honesta é “não há certeza”. Veja como um serviço chama essa resposta e quanto ela custa.',
        'Uma caixa de e-mail que existe também não é uma permissão para escrever para ela. Confira as regras do país da pessoa.',
      ],
    },
  },

  alternatives: {
    title: 'Alternativas à ZeroBounce em 2026',
    lead: 'Cinco serviços que podem fazer o trabalho da ZeroBounce, e quando ficar com ela. Nós fazemos o MX Probe, um dos cinco. Os dados foram lidos em {date}.',
    description: `Cinco alternativas à ZeroBounce em 2026: MX Probe, MillionVerifier, Bouncer, Emailable e Hunter, com preços de ${n(10_000)} e ${n(100_000)} verificações, expiração dos créditos e quando a ZeroBounce é a melhor escolha.`,
    prices: {
      heading: 'Os preços',
      body: `A ZeroBounce custa {p10} por ${n(10_000)} verificações e {p100} por ${n(100_000)}. Todas as cinco alternativas custam menos em ${n(10_000)} verificações, e quatro das cinco custam menos em ${n(100_000)}.`,
    },
    ours: `Uma chamada retorna \`send\`, \`hold\` ou \`kill\` com o motivo, então um agente não precisa interpretar uma pontuação. ${PACK} verificações custam ${PRICE}, o menor preço de tabela dos seis nesse tamanho, e os créditos nunca expiram. Ele não tem upload de arquivo nem sinalização de spam traps, e o limite dele é de 60 verificações por minuto.`,
    stay: {
      heading: 'Quando ficar com a ZeroBounce',
      body: 'Fique se você usa os status de spam trap e de abuso, os testes de caixa de entrada ou o warmup dela. Essas são as partes que um verificador mais barato não substitui. A página [MX Probe vs ZeroBounce](/vs/zerobounce) tem a tabela completa e mostra a que os status correspondem aqui.',
    },
  },
};
