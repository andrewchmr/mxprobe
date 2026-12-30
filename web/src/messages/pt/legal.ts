// The terms and the privacy policy in Brazilian Portuguese. Same clauses, same order as ../en/legal.ts.
import type { LegalText } from '@/lib/prose';
import type { Legal } from '../en/legal';

const terms: LegalText = {
  title: 'Termos de serviço',
  description: 'Os termos de uso da API e do site do MX Probe.',
  intro:
    'Última atualização em {date}. Escritos em linguagem simples de propósito. Se alguma passagem não estiver clara, escreva para hello@mxprobe.dev.',
  sections: [
    {
      heading: '1. O que é o serviço',
      blocks: [
        'O MX Probe (“o serviço”, “nós”) é uma API HTTP que verifica se um endereço de e-mail pode receber e-mail. Ele lê os registros DNS do domínio e pergunta ao servidor de e-mail do domínio sobre a caixa de e-mail. Ele nunca envia uma mensagem para o endereço. O serviço é operado pelo vendedor indicado no seu recibo. A ferramenta de linha de comando, o servidor MCP local e o motor são open source sob a licença MIT, e essa licença se aplica a eles.',
      ],
    },
    {
      heading: '2. Sua conta e suas chaves',
      blocks: [
        [
          'Você faz login com um endereço de e-mail ou com uma conta do Google. Você é responsável por toda requisição feita com uma chave da sua conta, também quando um agente ou um app conectado a faz.',
          'Mantenha as chaves em sigilo. Revogue uma chave no painel assim que achar que ela vazou; você pode criar uma nova imediatamente.',
          'Se você permitir que um app se conecte à sua conta, ele recebe a própria chave e usa os seus créditos. Você pode revogar essa chave no painel a qualquer momento.',
          'Uma pessoa ou uma empresa por conta. Não crie mais contas para obter mais verificações grátis.',
        ],
      ],
    },
    {
      heading: '3. Créditos e pagamento',
      blocks: [
        [
          'Os créditos são pré-pagos. Um crédito é um endereço verificado. Um endereço com erro de sintaxe não custa nada, um endereço repetido em uma chamada conta uma vez, uma verificação cujo servidor de e-mail estava inacessível é reembolsada, e uma requisição com falha não custa nada. A tabela atual está na [página de créditos](/docs/credits).',
          'Os créditos não expiram. O saldo nunca fica abaixo de zero.',
          'O pagamento é feito com cartão, por meio da Stripe. Os preços são em dólares americanos.',
          'Reembolsos: créditos não usados de um pacote comprado nos últimos 14 dias são reembolsados mediante pedido. Créditos usados não são reembolsados. Se o serviço for encerrado, os créditos pagos não usados são reembolsados proporcionalmente.',
        ],
      ],
    },
    {
      heading: '4. Uso aceitável',
      blocks: [
        'Você pode verificar endereços que tem um motivo lícito para usar. Você não pode:',
        [
          'Usar o serviço para encontrar ou coletar endereços de pessoas ao acaso, nem para preparar spam, fraude ou assédio.',
          'Revender o acesso bruto à API, nem operar um serviço cuja função principal seja espelhar a API. O uso da API dentro do seu próprio produto é permitido.',
          'Tentar burlar os limites de taxa, nem interferir no serviço ou nos servidores de e-mail aos quais ele pergunta.',
          'Usar o serviço onde isso seja ilegal para você.',
        ],
        'Podemos suspender uma chave ou uma conta que viole estas regras, com reembolso dos créditos pagos não usados, salvo se a violação tiver sido intencional.',
      ],
    },
    {
      heading: '5. Os resultados',
      blocks: [
        'Um resultado diz o que o servidor de e-mail respondeu naquele momento. Ele não é uma promessa de que uma mensagem chega, e não é uma permissão para escrever para a pessoa. Você decide o que faz com um resultado e é responsável pelos endereços que envia à API, incluindo os direitos das pessoas a quem eles pertencem.',
      ],
    },
    {
      heading: '6. Disponibilidade e alterações',
      blocks: [
        [
          'O estado atual está na [página de status](/status). Não há garantia de disponibilidade, a menos que você tenha um contrato assinado.',
          'Endpoints e preços podem mudar. Aumentos de preço e endpoints removidos são anunciados por e-mail com pelo menos 30 dias de antecedência. Os créditos já comprados mantêm o seu valor em créditos.',
          'Podemos encerrar o serviço com aviso prévio de 60 dias e reembolso proporcional dos créditos pagos não usados.',
        ],
      ],
    },
    {
      heading: '7. Responsabilidade',
      blocks: [
        'O serviço é fornecido no estado em que se encontra. Na medida permitida por lei, não somos responsáveis por danos indiretos, lucros cessantes ou perda de dados, e a nossa responsabilidade total por qualquer reclamação está limitada ao valor que você nos pagou nos 12 meses anteriores à reclamação. Nada aqui limita a responsabilidade por dolo, culpa grave ou nos casos em que a lei não permita limitação.',
      ],
    },
    {
      heading: '8. Disposições gerais',
      blocks: [
        [
          'Privacidade: consulte a [política de privacidade](/privacy).',
          'Estes termos são regidos pela lei do país do vendedor indicado no seu recibo, sendo competentes os tribunais desse país, salvo se a legislação de defesa do consumidor do seu país dispuser de outra forma.',
          'Se alterarmos estes termos, a data no topo muda e os clientes com créditos pagos recebem um e-mail. O uso continuado após 14 dias significa que você aceita a alteração.',
        ],
      ],
    },
  ],
};

const privacy: LegalText = {
  title: 'Política de privacidade',
  description:
    'O que o MX Probe armazena sobre você e sobre os endereços que você verifica, por quê e por quanto tempo.',
  intro:
    'Última atualização em {date}. O controlador é o vendedor indicado no seu recibo; contato: hello@mxprobe.dev.',
  sections: [
    {
      heading: 'O que armazenamos',
      blocks: [
        {
          head: ['Dados', 'Por quê', 'Por quanto tempo'],
          rows: [
            [
              'Os endereços que você verifica e os resultados deles',
              'Depuração e dúvidas sobre um resultado',
              '24 horas, depois excluídos',
            ],
            [
              'Seu endereço de e-mail',
              'Códigos de login, sua chave, avisos sobre seus créditos e sobre o serviço',
              'Enquanto a conta existir',
            ],
            [
              'O endereço IP que criou a conta',
              'As verificações grátis são dadas uma vez por endereço IP em 30 dias',
              'Enquanto a conta existir',
            ],
            [
              'Chaves de API como hash, com os primeiros caracteres e o nome; para um app conectado, o nome do app',
              'Autenticação e a lista no painel',
              'Enquanto a conta existir',
            ],
            [
              'Apps que se registram no servidor MCP: o nome e os endereços de retorno que o app informa',
              'Para conectar o app e mostrar a você o nome dele',
              '90 dias se ninguém autorizar o app; mais tempo se alguém autorizar',
            ],
            [
              'Verificações de cada dia: o número de requisições e de resultados, sem os endereços',
              'A página de uso',
              'Enquanto a conta existir',
            ],
            [
              'Créditos: verificações grátis, compras, reembolsos, com a referência da Stripe e o valor',
              'Seu saldo e o histórico dele, comprovante de compra',
              'Enquanto a conta existir, e por mais tempo quando a legislação contábil exigir',
            ],
            [
              'Códigos de login como hash, com o endereço e o endereço IP que fizeram o pedido',
              'Login, proteção contra abuso',
              '24 horas',
            ],
            [
              'Um login com o Google: seu endereço de e-mail, até o login ser concluído',
              'Login',
              'No máximo 20 minutos',
            ],
            [
              'Sessões: um hash do token de sessão e o endereço IP',
              'Para manter você conectado',
              'Até você sair, no máximo 30 dias',
            ],
            [
              'Feedback que você envia: a mensagem, seu endereço se você o informar, o endereço IP',
              'Para ler e responder',
              'Até você pedir a exclusão',
            ],
            [
              'Logs do servidor com endereço IP, user agent e caminho da requisição',
              'Segurança e depuração',
              '30 dias',
            ],
          ],
        },
        'Não vendemos dados e não usamos os endereços que você verifica para nada além da verificação. Os logs do servidor não contêm o corpo de uma requisição, portanto não contêm nenhum endereço verificado e nenhuma chave.',
      ],
    },
    {
      heading: 'Os endereços que você verifica',
      blocks: [
        'Atuamos como operador desses endereços, segundo as suas instruções. Para verificar um endereço, o nosso servidor pergunta ao servidor de e-mail do domínio dele, então esse servidor de e-mail vê o endereço. Nenhuma outra empresa o recebe. O servidor MCP hospedado funciona da mesma forma que a API. A verificação gratuita da ferramenta de linha de comando e do servidor MCP local roda na sua própria máquina e não envia nenhum endereço para nós.',
      ],
    },
    {
      heading: 'Login com o Google',
      blocks: [
        'Se você escolher “Continuar com o Google”, o Google nos informa o seu endereço de e-mail e que ele está confirmado. Não pedimos mais nada: nem nome, nem contatos, nem acesso ao seu e-mail. Usamos o endereço apenas para fazer o seu login na conta com esse endereço, e não guardamos nenhum token do Google. O Google fica sabendo que você entrou no MX Probe. Você sempre pode entrar com um código por e-mail em vez do Google.',
      ],
    },
    {
      heading: 'Quem processa dados para nós',
      blocks: [
        [
          '**OVH**: o servidor da API, o banco de dados e este site.',
          '**Stripe**: pagamentos. Os dados do seu cartão vão apenas para a Stripe; nós nunca os vemos.',
          '**Resend**: códigos de login, sua chave e confirmações por e-mail.',
          '**Sequenzy**: o e-mail que avisa que seus créditos estão baixos.',
          '**Telegram**: avisos a quem opera o serviço sobre uma compra, créditos baixos ou feedback. Um aviso pode conter o seu endereço de e-mail e o texto do seu feedback, nunca um endereço que você verificou.',
          '**Umami**, no nosso próprio servidor: análise de páginas sem cookies. Ele registra a página, a página de origem, o país, o navegador e o tamanho da tela, além de ações no site, como uma etapa do login ou o início de um pagamento. Uma ação é registrada apenas com códigos fixos, nunca com a chave, o seu endereço de e-mail ou um texto que você digitou.',
        ],
      ],
    },
    {
      heading: 'Base legal',
      blocks: [
        'Contrato, para tudo o que é necessário para manter a sua conta e cobrar de você. Interesse legítimo, para logs de segurança, detecção de abuso e análise sem cookies. Obrigação legal, para registros contábeis. Este site não define cookies. O seu navegador guarda a sessão no armazenamento local até você sair, e também o idioma que você escolhe.',
      ],
    },
    {
      heading: 'Seus direitos',
      blocks: [
        'Você pode ver suas chaves, seu uso e seus créditos no painel a qualquer momento. Escreva para hello@mxprobe.dev para exportar ou excluir a sua conta. A exclusão remove o endereço de e-mail e as chaves e mantém apenas o que a legislação contábil exige. Se você está na UE/EEE ou no Reino Unido, também pode apresentar uma reclamação à sua autoridade de proteção de dados.',
        'Se alguém verificou o seu endereço com este serviço, o registro desaparece após 24 horas. Você pode escrever para nós se não quiser que o seu endereço seja verificado.',
      ],
    },
    {
      heading: 'Alterações',
      blocks: [
        'A data no topo muda a cada edição. Os clientes com créditos pagos recebem um e-mail em caso de alterações relevantes. As regras do serviço estão nos [termos](/terms).',
      ],
    },
  ],
};

export const legal: Legal = {
  translation:
    'Esta é uma tradução para facilitar a leitura; somente a [versão em inglês]({href}) é vinculante.',
  terms,
  privacy,
};
