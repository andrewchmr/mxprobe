// The use case pages in Brazilian Portuguese. The rules are in ../en/use-cases.ts.
import type { UseCaseSlug, UseCaseText } from '@/lib/use-cases';
import { facts } from '../facts';

const { n, usd, PACK, PRICE } = facts('pt');
const DEAL = `${PRICE} por ${PACK} verificações`;

export const useCases: Record<UseCaseSlug, UseCaseText> = {
  'ai-agents': {
    title: 'Verificação de e-mail para agentes de IA',
    short:
      'Dê a um agente uma ferramenta que diz send, hold ou kill antes de ele escrever para um endereço.',
    lead: 'Um agente que envia e-mails precisa de uma instrução clara, não de uma pontuação. Uma chamada de ferramenta retorna send, hold ou kill, com o motivo.',
    description:
      'Dê a um agente de IA uma ferramenta de verificação de e-mail: um servidor MCP, uma chave pela API e uma resposta para cada endereço: send, hold ou kill.',
    sections: [
      {
        heading: 'O problema',
        body: [
          'Agentes encontram endereços em páginas da web, montam endereços a partir de um nome e um domínio ou os tiram de um arquivo antigo. Muitos deles não existem. Os bounces chegam depois, quando o agente já passou para outra tarefa, e prejudicam a reputação do seu domínio.',
        ],
      },
      {
        heading: 'Como funciona',
        body: [
          'Conecte o servidor MCP hospedado. Você faz login e autoriza a conexão no navegador, e o agente passa a ter quatro ferramentas: `verify_email`, `verify_batch`, `balance` e `buy_credits`.',
          '```text\nclaude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp\n```',
          'Depois dê uma regra ao agente: antes de cada envio, verifique o endereço. `send` significa pode enviar. `hold` significa pergunte a mim ou use outro canal. `kill` significa nunca escreva para ele. O [guia para agentes](/docs/agents) tem o texto para colar.',
        ],
      },
      {
        heading: 'A chave e o pagamento',
        body: [
          'A conexão usa os créditos da sua conta, e você pode encerrá-la no painel a qualquer momento. Um agente sem navegador pode obter uma chave sozinho: `POST /v1/signup` com o seu endereço retorna uma chave, e a chave também chega a você por e-mail. O agente não pode pagar. Quando os créditos acabam, a resposta traz um link de pagamento, e o agente o mostra a você.',
          `Uma verificação da caixa de e-mail custa 1 crédito, ${DEAL}. O mesmo servidor também [roda na sua máquina](/docs/mcp) com \`npx mxprobe mcp\`. Ali a verificação de DNS é gratuita, não precisa de chave e encontra os domínios que não podem receber e-mail.`,
        ],
      },
    ],
  },
  'cold-outreach': {
    title: 'Menos bounces na prospecção por e-mail',
    short:
      'Verifique cada endereço antes da primeira mensagem, para que os bounces não prejudiquem o seu domínio.',
    lead: 'Os provedores de e-mail observam quantas das suas mensagens dão bounce. Verifique cada endereço antes da primeira mensagem e remova os que não podem receber e-mail.',
    description: `Verifique os endereços do seu cold email antes de enviar. O MX Probe encontra domínios sem servidor de e-mail e caixas de e-mail que não existem, por ${PRICE} a cada ${PACK} verificações.`,
    sections: [
      {
        heading: 'O problema',
        body: [
          'Esta é a tarefa para a qual o MX Probe foi feito. Um agente de prospecção do autor enviou alguns milhares de cold emails, e centenas deram bounce, alguns dias depois. O verificador, executado depois sobre a mesma lista, teria evitado cerca de metade dos bounces, e aprovou todos os endereços em que a mensagem foi entregue.',
          'A outra metade é o limite honesto: alguns servidores aceitam todos os endereços e enviam o bounce depois. Para esses, você recebe `hold`.',
        ],
      },
      {
        heading: 'Como funciona',
        body: [
          'Envie até 100 endereços em uma chamada a `POST /v1/verify`. Coloque os endereços `send` na sequência e descarte os endereços `kill`.',
          'Trate `hold` com cuidado: envie em grupos pequenos, observe os bounces e pare se eles aparecerem. O campo `checks.catch_all` diz se o domínio aceita todos os endereços, e `reason` diz o que o servidor respondeu.',
        ],
      },
      {
        heading: 'Quanto custa',
        body: [
          `Um crédito por endereço: ${DEAL}. Uma sequência com ${n(2000)} contatos novos por mês usa um pacote em cinco meses. Os créditos nunca expiram.`,
          'Uma verificação não diz se você pode escrever para uma pessoa. Isso depende da lei do país e de como você obteve o endereço.',
        ],
      },
    ],
  },
  'signup-forms': {
    title: 'Verifique endereços no cadastro',
    short: 'Detecte um erro de digitação no domínio enquanto a pessoa ainda está na página.',
    lead: 'Uma pessoa que digita o endereço errado nunca recebe o seu e-mail de confirmação. Verifique o endereço quando ela envia o formulário, enquanto ainda pode corrigi-lo.',
    description:
      'Verifique endereços de e-mail em um formulário de cadastro: detecte domínios errados e caixas de e-mail inexistentes antes de criar a conta. Uma chamada a partir do seu servidor.',
    sections: [
      {
        heading: 'Como funciona',
        body: [
          'Chame `POST /v1/verify` com um endereço a partir do seu servidor quando o formulário chegar. Nunca faça a chamada a partir do navegador: a chave ficaria visível para todo mundo.',
          'Com `kill`, mostre o campo de novo com uma mensagem curta, por exemplo “Este endereço não pode receber e-mail. Ele está correto?”. Com `send` e `hold`, continue.',
        ],
      },
      {
        heading: 'Regras para não barrar pessoas reais',
        body: [
          'Não recuse um `hold`. Muitos domínios de empresas aceitam todos os endereços, e alguns servidores pedem que um remetente desconhecido volte mais tarde. Pode haver uma pessoa real por trás de cada um deles.',
          'Defina um limite de tempo para a chamada e aceite o endereço se a resposta demorar ou se a API falhar. Um formulário não deve depender de outro serviço.',
          'Mantenha o seu e-mail de confirmação. A verificação diz que a caixa de e-mail existe; ela não diz que a caixa pertence à pessoa.',
        ],
      },
      {
        heading: 'Custo e limites',
        body: [
          `Um crédito por endereço: ${DEAL}. Um endereço com erro de sintaxe é gratuito. Uma conta tem 60 verificações por minuto, com até 100 de uma vez. Escreva para nós se o seu formulário recebe mais.`,
        ],
      },
    ],
  },
  'list-cleaning': {
    title: 'Limpe uma lista de e-mails antiga',
    short: 'Encontre os endereços mortos em uma lista antiga antes de usá-la de novo.',
    lead: 'Pessoas mudam de emprego e empresas fecham. Verifique uma lista antiga uma vez antes de enviar para ela e remova o que está morto.',
    description: `Limpe uma lista de e-mails antiga pela linha de comando ou pela API: remova domínios mortos de graça e depois verifique as caixas de e-mail por ${PRICE} a cada ${PACK}.`,
    sections: [
      {
        heading: 'Como funciona',
        body: [
          'Comece pela etapa gratuita. A ferramenta de linha de comando verifica cada domínio no DNS na sua máquina, sem chave, e encontra os domínios que não podem receber e-mail.',
          '```text\nnpx mxprobe check --file list.txt\n```',
          'Depois verifique as caixas de e-mail que restam: envie grupos de 100 endereços para `POST /v1/verify`. A [página sobre lotes](/docs/batch) tem um loop que você pode copiar. Para uma lista de até 100 endereços, `--hosted` faz as duas etapas em um comando, e os domínios mortos não usam créditos.',
        ],
      },
      {
        heading: 'Quanto tempo leva',
        body: [
          `Uma conta tem 60 verificações por minuto. ${n(1000)} endereços levam cerca de 17 minutos, ${n(10_000)} um pouco menos de 3 horas, e ${n(100_000)} cerca de 28 horas. Quando receber uma resposta 429, aguarde o tempo em \`retry_after_seconds\` e envie o mesmo grupo de novo: uma chamada recusada não custa nada.`,
          'Não há upload de arquivo. Se você tem um único arquivo muito grande e quer o resultado em uma hora, [outro serviço](/best-email-verification-api) é uma escolha melhor.',
        ],
      },
      {
        heading: 'Quanto custa',
        body: [
          `Uma lista com ${n(50_000)} endereços são 5 pacotes: ${usd(45)}, uma vez. O mesmo endereço duas vezes em uma chamada conta uma vez. Uma verificação cujo servidor estava inacessível é reembolsada.`,
        ],
      },
    ],
  },
  'crm-data': {
    title: 'Mantenha corretos os endereços do seu CRM',
    short: 'Verifique os contatos periodicamente e marque as pessoas que saíram da empresa.',
    lead: 'Um contato que estava correto no ano passado pode estar morto hoje. Verifique uma parte do seu CRM por semana e marque o que mudou.',
    description:
      'Verifique os contatos do CRM periodicamente com uma API de verificação de e-mail e marque as caixas de e-mail que não existem mais.',
    sections: [
      {
        heading: 'Como funciona',
        body: [
          'Execute um script toda semana. Pegue os contatos que você não verificou nos últimos 6 meses, envie-os em grupos de 100 para `POST /v1/verify` e salve `action`, `reason` e a data no contato.',
          'Quando um contato muda de `send` para `kill`, a pessoa provavelmente saiu da empresa. Isso é um sinal para o responsável pela conta, não só para a ferramenta de e-mail.',
        ],
      },
      {
        heading: 'O que armazenar',
        body: [
          'Armazene a `action` e a data. Não exclua um contato por causa de um `kill`: a pessoa ainda existe, só a caixa de e-mail não. Verifique um `hold` de novo depois de alguns dias, porque um servidor que pediu para esperar pode dar uma resposta mais tarde.',
        ],
      },
      {
        heading: 'Quanto custa',
        body: [
          `${n(20_000)} contatos, verificados duas vezes por ano, são ${n(40_000)} verificações: 4 pacotes, ${usd(36)} por ano. ${DEAL}, e os créditos nunca expiram.`,
        ],
      },
    ],
  },
  'lead-generation': {
    title: 'Confirme endereços que você deduziu',
    short: 'Você sabe o nome e a empresa. Descubra qual formato do endereço existe.',
    lead: 'Você sabe o nome e o domínio, mas não o formato do endereço. Verifique os formatos comuns e use o que o servidor de e-mail aceita.',
    description:
      'Verifique endereços de e-mail corporativos deduzidos: envie os formatos de nome mais comuns em uma chamada e fique com o endereço que o servidor de e-mail aceita.',
    sections: [
      {
        heading: 'Como funciona',
        body: [
          'Monte os formatos comuns: `anna.smith@`, `asmith@`, `anna@` e assim por diante. Envie todos em uma chamada. Se um é `send` e os outros são `kill`, você tem o endereço.',
          'Se todos são `hold` e `checks.catch_all` é `true`, o domínio aceita todos os endereços, e nenhuma verificação consegue dizer qual formato está correto. Não envie para todos eles. Use outro canal.',
        ],
      },
      {
        heading: 'Quanto custa',
        body: [
          `Cada formato é uma verificação. 6 formatos para ${n(1000)} pessoas são ${n(6000)} créditos: menos de um pacote, ${DEAL}. Se o domínio não tem servidor de e-mail, a verificação de DNS gratuita da ferramenta de linha de comando descobre isso antes de você usar um crédito.`,
        ],
      },
      {
        heading: 'Regras',
        body: [
          'O endereço de uma pessoa é um dado pessoal em muitos países, mesmo quando você o deduziu. Tenha um motivo para usá-lo, diga à pessoa onde você o obteve e pare quando ela pedir.',
        ],
      },
    ],
  },
  newsletters: {
    title: 'Verifique a lista da newsletter antes de um grande envio',
    short:
      'Remova os endereços mortos antes de um grande envio e pague por menos contatos na sua ferramenta de e-mail.',
    lead: 'A maioria das ferramentas de e-mail cobra por contato e observa a sua taxa de bounce. Remova os endereços mortos antes de um grande envio.',
    description:
      'Verifique os assinantes da newsletter antes de um grande envio: remova caixas de e-mail mortas, proteja a taxa de bounce e pague por menos contatos.',
    sections: [
      {
        heading: 'Como funciona',
        body: [
          'Exporte os assinantes que não abriram nenhuma mensagem por alguns meses. É entre eles que uma caixa de e-mail morta é provável. Verifique-os em grupos de 100 e remova os endereços `kill` da lista.',
          'Mantenha os endereços `hold` se a pessoa confirmou o endereço quando se inscreveu. Um endereço confirmado em um domínio catch-all é um endereço real.',
        ],
      },
      {
        heading: 'Antes de importar para uma nova ferramenta',
        body: [
          'Uma nova ferramenta de e-mail observa de perto os seus primeiros envios. Verifique a lista antes da importação, para que o primeiro envio tenha poucos bounces.',
        ],
      },
      {
        heading: 'Quanto custa',
        body: [
          `${DEAL}. Uma lista de ${n(25_000)} precisa de 3 pacotes, ${usd(27)}, e sobram ${n(5000)} verificações.`,
        ],
      },
    ],
  },
  'import-checks': {
    title: 'Verifique os arquivos que seus clientes importam',
    short:
      'Seus clientes importam contatos para o seu produto. Mostre a eles primeiro as linhas com problema.',
    lead: 'Seus clientes importam contatos para o seu produto, e é o seu domínio que envia os e-mails. Mostre a eles as linhas com problema antes que a importação termine.',
    description:
      'Verifique contatos importados dentro do seu próprio produto: chame a API de verificação de e-mail para cada arquivo e mostre as linhas que não podem receber e-mail.',
    sections: [
      {
        heading: 'Como funciona',
        body: [
          'Quando um cliente faz upload de um arquivo, envie os endereços em grupos de 100 para `POST /v1/verify` a partir de um job em segundo plano. Mostre as linhas `kill` com o `reason`, que é uma frase que uma pessoa consegue ler.',
          'A verificação de DNS gratuita também é uma biblioteca: `mxprobe-core` roda no seu próprio processo Node, sem chave, e encontra domínios mortos antes de você usar um crédito.',
        ],
      },
      {
        heading: 'Uma chave para cada parte do seu produto',
        body: [
          'Uma conta tem até 10 chaves, e todas usam o mesmo saldo. Crie uma chave para produção e outra para testes, e revogue uma sem parar a outra. A [página de uso](/dashboard/usage) mostra as verificações de cada dia.',
        ],
      },
      {
        heading: 'Limites',
        body: [
          'O limite de 60 verificações por minuto é da conta, não de uma chave. Se os seus clientes importam arquivos grandes, coloque as chamadas em uma fila e use `retry_after_seconds`. Escreva para nós se precisar de mais.',
        ],
      },
    ],
  },
};
