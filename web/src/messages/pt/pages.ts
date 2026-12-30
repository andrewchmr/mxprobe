// The text pages in Brazilian Portuguese. The rules are in ../en/pages.ts.
import type { ProseText } from '@/lib/prose';
import type { Pages } from '../en/pages';
import { facts } from '../facts';

const { n, usd, usd2, FREE, PACK, PRICE, PER_1000 } = facts('pt');

const about: ProseText = {
  title: 'Sobre o MX Probe',
  lead: 'O que é, por que existe e o que não faz.',
  description:
    'O que é o MX Probe, por que ele existe, como funciona a cobrança e o que uma API de verificação de e-mail não consegue dizer.',
  sections: [
    {
      heading: 'O que é',
      body: [
        'O MX Probe é uma API de verificação de e-mail. Você envia um endereço e recebe uma instrução: `send`, `hold` ou `kill`, com o motivo em uma frase. Por trás dela há duas etapas: uma verificação do domínio no DNS e uma pergunta ao servidor de e-mail do domínio sobre a caixa de e-mail. Ele é vendido em pacotes pré-pagos: um crédito é um endereço verificado, os créditos nunca expiram e não há assinatura.',
        'Ele é feito para dois públicos: desenvolvedores que querem uma resposta clara e não uma pontuação, e agentes de IA, que podem obter uma chave com uma chamada, usar um [servidor MCP](/docs/mcp) e ler o [documento OpenAPI](https://mxprobe.dev/openapi.json). O motor e a ferramenta de linha de comando são open source no [GitHub](https://github.com/andrewchmr/mxprobe), com a licença MIT.',
      ],
    },
    {
      heading: 'Por que existe',
      body: [
        'Um agente de prospecção do autor enviou alguns milhares de cold emails, e centenas deles deram bounce, alguns dias depois. Uma parte desses endereços estava em domínios que não podem receber nenhum e-mail: uma verificação de um segundo descobre isso. O resto eram caixas de e-mail que não existiam mais.',
        'O verificador, executado depois sobre a mesma lista, teria evitado cerca de metade dos bounces, e aprovou todos os endereços em que a mensagem foi entregue. Esta é a regra do produto: um `kill` exige prova. Se o servidor de e-mail recusa a sonda, pede para tentar mais tarde ou aceita todos os endereços, a resposta é `hold` e o motivo, não um palpite.',
      ],
    },
    {
      heading: 'Como funciona a cobrança',
      body: [
        `As primeiras ${FREE} verificações são grátis, sem cartão. Depois você compra pacotes: ${PACK} verificações por ${PRICE}. Todos os pacotes entram no mesmo saldo, que todas as chaves da conta usam. Um endereço com erro de sintaxe não custa nada, um endereço repetido em uma chamada conta uma vez, e uma verificação cujo servidor de e-mail estava inacessível é reembolsada. O saldo para em zero: a API responde 402 com um link para comprar mais, e nunca há fatura por uso excedente.`,
        'Todos os preços e regras estão na [página de preços](/pricing).',
      ],
    },
    {
      heading: 'O que não é',
      body: [
        'Não é um limpador de listas com upload de arquivo: você o chama a partir de código, de um shell ou de um agente. Ele não encontra endereços. Ele não sinaliza spam traps nem pessoas que marcam e-mails como spam. Ele não consegue dizer se uma caixa de e-mail específica existe em um domínio catch-all, porque um domínio assim aceita todos os endereços; nenhum serviço consegue saber isso só pelo servidor de e-mail.',
        'Ele também não diz se você pode escrever para uma pessoa. Uma caixa de e-mail que existe não é uma permissão.',
      ],
    },
  ],
};

const contact: ProseText = {
  title: 'Contato',
  lead: 'Um endereço para tudo: hello@mxprobe.dev. Quem lê é uma pessoa.',
  description:
    'Como falar com o MX Probe: hello@mxprobe.dev para dúvidas, reembolsos, limites e relatos de segurança, e um formulário para feedback.',
  sections: [
    {
      heading: 'E-mail',
      body: [
        'Escreva para [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Sua mensagem chega a uma pessoa, não a uma fila. Dúvidas antes da compra, reembolsos, um veredito errado, um limite de taxa maior e faturas vão todos para o mesmo lugar.',
        'Se um veredito parece errado, inclua a resposta completa da API para aquele endereço e o horário. O campo `reason` diz o que o servidor de e-mail respondeu. Os endereços são excluídos do nosso log após 24 horas, então escreva no mesmo dia, se puder.',
      ],
    },
    {
      heading: 'Antes de escrever',
      body: [
        'Se a API responde com erros, olhe primeiro a [página de status](/status) ou leia [api.mxprobe.dev/status](https://api.mxprobe.dev/status) para ver os mesmos números em JSON.',
        'Preços, créditos, endpoints e limites estão na [documentação](/docs), e em um único arquivo em [llms-full.txt](https://mxprobe.dev/llms-full.txt), se você quiser dar tudo a um agente.',
      ],
    },
    {
      heading: 'Reembolsos',
      body: [
        'Créditos não usados de um pacote comprado nos últimos 14 dias são reembolsados mediante pedido. Envie o pedido para hello@mxprobe.dev a partir do endereço da conta.',
      ],
    },
    {
      heading: 'Segurança',
      body: [
        'Relate uma vulnerabilidade para hello@mxprobe.dev. A política legível por máquina está em [security.txt](https://mxprobe.dev/.well-known/security.txt). Não faça testes de carga na API de produção; pergunte antes.',
      ],
    },
  ],
};

const pricing: ProseText = {
  title: `Preços: ${PRICE} por ${PACK} verificações`,
  lead: `Pacotes pré-pagos. Um crédito é um endereço verificado. As primeiras ${FREE} verificações são grátis, e os créditos nunca expiram.`,
  description: `Preços do MX Probe: ${FREE} verificações grátis, depois ${PRICE} por ${PACK} verificações de e-mail (${PER_1000} por ${n(1000)}). Um único pagamento, sem assinatura, e os créditos nunca expiram.`,
  sections: [
    {
      heading: 'Pacotes',
      body: [
        `Um pacote tem ${PACK} verificações por ${PRICE}. O preço de cada verificação é o mesmo em qualquer quantidade, então não há motivo para comprar mais do que você precisa. Um pagamento tem de 1 a 100 pacotes. Todos os pacotes entram no mesmo saldo, que todas as chaves da conta usam. Não há assinatura nem limite mensal.`,
      ],
    },
    {
      heading: 'Quanto custa cada item',
      body: [
        'Você paga por verificação, não por requisição. Uma chamada com 100 endereços custa 100 créditos.',
      ],
      table: {
        head: ['Item', 'Créditos'],
        rows: [
          ['Endereço com sintaxe válida: `send`, `hold` ou `kill`', '1'],
          ['Endereço com erro de sintaxe', '0'],
          ['O mesmo endereço de novo em uma chamada', '0'],
          [
            'Endereço cujo servidor de e-mail estava inacessível',
            '1, reembolsado na mesma resposta',
          ],
          ['Requisição com falha (qualquer status diferente de 200)', '0'],
          ['Verificação de DNS na sua própria máquina, com a CLI ou o servidor MCP local', '0'],
        ],
      },
    },
    {
      heading: 'O que é grátis',
      body: [
        `Suas primeiras ${FREE} verificações: uma vez por endereço IP em 30 dias e uma vez por domínio de empresa, sem cartão.`,
        'A verificação de DNS na [ferramenta de linha de comando](/docs/cli) e no [servidor MCP local](/docs/mcp). Ela roda na sua máquina, não precisa de chave e encontra os domínios que não podem receber e-mail. Com `--hosted`, só os endereços que passam por ela usam créditos.',
      ],
    },
    {
      heading: 'Limites de taxa',
      body: [
        `Cada conta tem 60 verificações por minuto. Uma chamada aceita até 100 endereços. Acima do limite, a API responde 429 com um header \`Retry-After\` e não cobra nada. Nessa velocidade, ${PACK} verificações levam um pouco menos de 3 horas. Escreva para [hello@mxprobe.dev](mailto:hello@mxprobe.dev) se precisar de mais.`,
      ],
    },
    {
      heading: 'Exemplos',
      body: [
        `Um formulário de cadastro com ${n(3000)} endereços novos por mês: um pacote de ${PRICE} dura mais de 3 meses.`,
        `Um agente de prospecção que verifica 500 endereços por dia útil, 22 dias por mês: ${n(11_000)} créditos, ou ${usd2(9.9)} por mês.`,
        `Uma lista antiga com ${n(50_000)} contatos: 5 pacotes, ${usd(45)}, uma vez.`,
        'A [calculadora de custo](/email-verification-cost-calculator) mostra o preço para a sua própria quantidade em seis serviços.',
      ],
    },
    {
      heading: 'Pagamento e reembolsos',
      body: [
        'Compre um pacote no [painel](/dashboard/billing), com `npx mxprobe buy` ou com o link de pagamento que a API fornece. O pagamento com cartão é feito pela Stripe, e os créditos entram assim que a Stripe confirma o pagamento, normalmente em segundos. Os preços são em dólares americanos.',
        'Um agente não pode pagar. Com saldo zero, a API responde 402 com um link de pagamento, e o agente o mostra ao operador dele.',
        'Créditos não usados de um pacote comprado nos últimos 14 dias são reembolsados mediante pedido para [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Créditos usados não são reembolsados. Os [termos](/terms) trazem as regras completas.',
      ],
    },
  ],
};

const calculator: ProseText = {
  title: 'Calculadora de custo de verificação de e-mail',
  lead: 'Digite o número de endereços e veja quanto custam seis serviços. Os preços foram lidos em {date} na página de cada serviço. Nós fazemos o MX Probe, um dos seis.',
  description: `Quanto custa verificar ${n(1000)}, ${n(10_000)}, ${n(100_000)} ou a sua própria quantidade de endereços de e-mail no MX Probe, MillionVerifier, Bouncer, Emailable, Hunter e ZeroBounce.`,
  sections: [
    {
      heading: 'Como o cálculo é feito',
      body: [
        `Para cada serviço, temos o menor tamanho que você pode comprar, o preço de ${n(10_000)} e o preço de ${n(100_000)}. Para a MillionVerifier e a Emailable, também temos os tamanhos até 1 milhão. A calculadora cobre a sua quantidade com esses tamanhos pelo menor preço. É por isso que ${n(1000)} verificações custam o mesmo que ${n(10_000)} em um serviço cujo menor pacote é de ${n(10_000)}.`,
        `Os outros serviços também vendem tamanhos intermediários. Para algumas quantidades, a tabela diz “até”: o preço real deles pode ser menor. Acima de ${n(100_000)}, a maioria deles dá desconto. Abra a página de preços do serviço antes de decidir.`,
      ],
    },
    {
      heading: 'O que a tabela não mostra',
      body: [
        'Quanto custa um resultado que não é certo. A MillionVerifier devolve por padrão o crédito de resultados catch-all e desconhecidos, e os outros não cobram por `unknown`. O MX Probe cobra um crédito por um `hold` e só o reembolsa quando o servidor estava inacessível.',
        'Verificações grátis por mês: a ZeroBounce e a Hunter oferecem algumas. Para um número pequeno de endereços, elas podem ser suficientes.',
        `O MX Probe não tem o menor preço em todos os tamanhos. A partir de cerca de ${n(340_000)} verificações, a MillionVerifier custa menos: 1 milhão de verificações custa ${usd(449)} lá e ${usd(900)} aqui. Para ${n(1000)} verificações ou menos, a Bouncer tem um pacote de ${usd(8)}.`,
        `O tempo. O MX Probe tem um limite de 60 verificações por minuto: ${n(10_000)} verificações levam um pouco menos de 3 horas.`,
      ],
    },
    {
      heading: 'Compare mais do que o preço',
      body: [
        'A página [as melhores APIs de verificação de e-mail](/best-email-verification-api) compara os seis em limites, status e MCP. Cada serviço também tem a própria página: [ZeroBounce](/vs/zerobounce), [Hunter](/vs/hunter), [MillionVerifier](/vs/millionverifier), [Emailable](/vs/emailable) e [Bouncer](/vs/bouncer).',
      ],
    },
  ],
};

export const pages: Pages = {
  about,
  contact,
  pricing,
  calculator,
  rules: {
    mxprobe: `Pacotes de ${n(10_000)}. Os créditos nunca expiram.`,
    millionverifier: `Menor pacote: ${n(10_000)}. Os créditos nunca expiram.`,
    bouncer: 'Pagamento conforme o uso. Os créditos nunca expiram.',
    emailable: 'Pagamento conforme o uso. Os créditos nunca expiram.',
    hunter: 'Um plano de 12 meses que se renova; os créditos duram 12 meses.',
    zerobounce: `Pagamento conforme o uso. Menor pacote: ${n(2000)}.`,
  },
};
