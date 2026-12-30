// Japanese texts of ../en/compare.ts, which has the rules for the facts.
import type { CompareText } from '@/lib/compare';
import { facts } from '../facts';

const { n, usd, FREE, PRICE, PACK } = facts('ja');

export const compare: CompareText = {
  services: {
    zerobounce: {
      bestFor: 'スパムトラップの識別と到達率のツール',
      expire:
        '最後の購入から 2 年（2026 年 6 月 1 日より後に登録した顧客、[規約](https://www.zerobounce.net/terms-of-use)）',
      free: '月 100 回、会社ドメインが必要',
      catchAll: '独立したステータス。追加の手順で一部を解決できる',
      notSure: '`unknown` は課金なし',
      mcp: '[あり（ホスト型）](https://www.zerobounce.net/mcp)',
      key: 'ダッシュボードで作成',
      limits: `[10 秒間に ${n(80_000)} リクエスト](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)`,
      batch: '一括呼び出しで 100 件。ファイルはファイル API で',
      retention: '30 日以内',
      strengths: [
        '既知のスパムトラップと、迷惑メールとして報告する人を、それぞれ独立したステータスで示します。MX Probe にはこの機能がありません。',
        '受信トレイへの到達テスト、メールのウォームアップ、ブロックリストと DMARC の監視など、配信に関するツールがあります。',
        'ダッシュボードでファイルをアップロードできます。',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch-all`、`unknown`', '`hold`'],
        ['`spamtrap`、`abuse`、`do_not_mail`', '対応なし：MX Probe はこれらを判別しません'],
      ],
      priceNote:
        'ZeroBounce の料金ページには、クレジットに有効期限はないとも書かれています。新しい顧客向けのルールは規約にあるため、表では規約に従っています。',
    },
    hunter: {
      bestFor: 'アドレスの検索とチェックを 1 か所で行うこと',
      expire: '12 か月（[Data Platform](https://hunter.io/data-platform)）',
      free: '月 50 クレジット、最大 100 回の検証',
      catchAll: '独立したステータス `accept_all`',
      notSure: '`unknown` は課金なし',
      mcp: '[あり（ホスト型）](https://hunter.io/api-documentation/v2)',
      key: 'ダッシュボードで作成。既存のキーがあれば API で追加できる',
      limits: '[毎秒 10 回、毎分 300 回](https://hunter.io/api-documentation/v2)',
      batch: `1 回の呼び出しで 1 件。一括ツールでは最大 ${n(100_000)} 件`,
      retention:
        '有料の一括処理の結果は 15 か月。ほかのデータには別のルール（[プライバシーポリシー](https://hunter.io/privacy-policy)）',
      strengths: [
        'アドレスのチェックだけでなく検索もでき、そのアドレスが見つかった公開ページも示します。',
        'メールシーケンス、CRM との連携、ブラウザ拡張機能、Google スプレッドシートのアドオンがあります。',
        'ファイルをアップロードできる一括ツールがあります。',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`accept_all`、`unknown`', '`hold`'],
        [
          '`webmail`',
          '`send`、`hold`、`kill` のいずれか：MX Probe はこれらのサーバーにも問い合わせます',
        ],
        ['`disposable`', '対応なし：MX Probe のチェックでは区別しません'],
      ],
      priceNote:
        'Hunter の価格は、検証クレジットだけの Data Platform プランのものです。12 か月分を一括で支払い、解約するまで自動更新されます。Hunter によると、従量課金のプランはありません。',
      summary:
        'アドレスのチェックだけでなく検索もでき、そのアドレスが見つかった公開ページも示します。メールシーケンス、CRM との連携、ブラウザ拡張機能、Google スプレッドシートのアドオンがあります。ファイルをアップロードできる一括ツールもあります。',
    },
    millionverifier: {
      bestFor: '大きなファイルを低価格で処理すること',
      expire: 'なし',
      free: '100 回、1 回限り',
      catchAll: '独立したステータス。クレジットはデフォルトで返還',
      notSure: '`unknown` はデフォルトで返還',
      mcp: '確認できず',
      key: 'ダッシュボードで作成',
      limits:
        '[毎秒 160 リクエスト](https://help.millionverifier.com/email-verification-api/real-time-api)',
      batch: '最大 100 万件のアドレスを含むファイル',
      retention: 'アップロードしたファイルは 30 日間',
      strengths: [
        `約 ${n(330_000)} 件を超えるアドレスをチェックする場合は、MillionVerifier のほうが安くなります。${n(500_000)} 回なら MillionVerifier は ${usd(299)}、MX Probe は ${usd(450)}、100 万回なら MillionVerifier は ${usd(449)}、MX Probe は ${usd(900)} です。`,
        'キャッチオールと不明の結果のクレジットをデフォルトで返還します。MX Probe は `hold` に課金し、返還するのは接続できなかったサーバーの場合だけです。',
        '最大 100 万件のアドレスを含むファイルをアップロードでき、API もはるかに高速です。',
        '40 以上の連携機能があり、Mailchimp、HubSpot、ActiveCampaign の新しい連絡先を毎日チェックできます。',
      ],
      map: [
        ['`ok`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch_all`、`unknown`、`error`', '`hold`'],
        ['`disposable`', '対応なし：MX Probe のチェックでは区別しません'],
      ],
      priceNote:
        'リストの多くがキャッチオールのドメインにある場合、クレジットが返還されるため、MillionVerifier の実際の価格は表より低くなります。',
      summary: `約 ${n(330_000)} 件を超えるアドレスをチェックする場合は、MX Probe より安くなります。100 万回なら MillionVerifier は ${usd(449)}、MX Probe は ${usd(900)} です。キャッチオールと不明の結果のクレジットをデフォルトで返還します。最大 100 万件のアドレスを含むファイルをアップロードできます。40 以上の連携機能があり、Mailchimp、HubSpot、ActiveCampaign の新しい連絡先を毎日チェックできます。`,
    },
    emailable: {
      bestFor: '多くの連携機能を使うチーム',
      expire: 'なし',
      free: '250 回、1 回限り',
      catchAll: '`risky` に含まれ、`accept_all` フィールドで示す',
      notSure: '`unknown` は返還',
      mcp: '確認できず。CLI とコーディングエージェント用のスキルはある',
      key: 'ダッシュボードで作成',
      limits: '[毎秒 25 リクエスト](https://emailable.com/docs/api/rate-limits/)',
      batch: `API の一括処理で ${n(50_000)} 件`,
      retention: '30 日以内。さらに短く設定できる',
      strengths: [
        '受信トレイへの到達レポートとブロックリストの監視があります。',
        'ダッシュボードでファイルをアップロードでき、多くの連携機能があります。',
        '最初の無料チェックが 250 回と、より多くなっています。',
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`、`unknown`', '`hold`'],
      ],
      priceNote: `Emailable の料金ページは現地通貨で表示されます。${n(10_000)} 回と ${n(100_000)} 回のドル価格は、同社の[比較ページ](https://emailable.com/compare/bouncer/)によるものです。`,
      summary:
        '受信トレイへの到達レポートとブロックリストの監視があります。ダッシュボードでファイルをアップロードでき、多くの連携機能があります。最初の無料チェックが 250 回と、より多くなっています。',
    },
    bouncer: {
      bestFor: 'EU 内でのデータ処理とリスクスコア',
      expire: 'なし',
      free: '100 回、1 回限り',
      catchAll: '`risky` に含まれ、`domain.acceptAll` フィールドで示す',
      notSure: '`unknown` は課金なし',
      mcp: '[あり（ホスト型）](https://www.usebouncer.com/email-verification-mcp-server/)',
      key: 'ダッシュボードで作成',
      limits: `[毎分 ${n(1000)} リクエスト](https://docs.usebouncer.com/api-reference/real-time/verify-email)`,
      batch: `一括処理で ${n(100_000)} 件`,
      retention: '最長 60 日、その後匿名化',
      strengths: [
        '有害性（toxicity）チェックで、漏えいに含まれていたアドレス、多くのリストに載っているアドレス、スパムトラップの可能性があるアドレスにスコアを付けます。',
        'データの処理と保存を EU 内で行います（[DPA](https://www.usebouncer.com/dpa/)）。',
        `小さなパックを購入できます：${n(1000)} 回で ${usd(8)}。`,
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`、`unknown`', '`hold`'],
      ],
      priceNote: 'Bouncer は、到達率のツールを検証クレジットとは別に販売しています。',
      summary: `有害性（toxicity）チェックで、漏えいに含まれていたアドレス、多くのリストに載っているアドレス、スパムトラップの可能性があるアドレスにスコアを付けます。データの処理と保存を EU 内で行います（[DPA](https://www.usebouncer.com/dpa/)）。小さなパックを購入できます：${n(1000)} 回で ${usd(8)}。`,
    },
  },

  words: {
    checks: '{n} 回のチェック',
    sizeFor: '{n} 回で {price}',
    never: 'なし',
    mcpOurs: 'あり（ホスト型、およびお使いのマシン）',
    notSureOurs: '`hold` は 1 クレジット。接続できなかったサーバーの分は返還',
    catchAllOurs: '`hold`、1 クレジット',
    service: 'サービス',
    bestFor: '適した用途',
    expire: 'クレジットの有効期限',
    mcp: 'MCP サーバー',
    catchAll: 'キャッチオールのドメイン',
    notSure: '確実な答えがない場合',
    bestForOurs: 'エージェントと、小さく明快な組み込み',
    moreAbout: '詳しくは [MX Probe と {name} の比較]({href})をご覧ください。',
  },

  versus: {
    short: 'vs {name}',
    title: 'MX Probe と {name} の比較',
    lead: '2 つのメールアドレス検証 API を並べて比較します。{name} に関する情報は、{date}に同社のページで確認したものです。MX Probe は当社が開発しているため、重要な点はご自身でもご確認ください。',
    description: `MX Probe と {name} を比較：${n(10_000)} 回と ${n(100_000)} 回のチェックの価格、クレジットの有効期限、キャッチオールと不明の結果、レート制限、MCP、そして {name} が優れている点。`,
    same: {
      heading: '共通点',
      body: 'どちらも構文、ドメイン、メールボックスをチェックし、メッセージを送信せずにメールサーバーに問い合わせます。どちらにも、キーを使う HTTP API と、利用状況と残高を表示するダッシュボードがあります。キャッチオールのドメインに個々のメールボックスが存在するかどうかは、メールサーバーの応答だけでは、どちらも断定できません。',
    },
    different: {
      heading: '相違点',
      answer: ['答え', '`send`、`hold`、`kill` のいずれかと、理由を示す 1 文'],
      catchAll: ['キャッチオールのドメイン', '`hold`（`catch_all: true` 付き）'],
      notSure: '確実な答えがない場合',
      key: ['API キー', 'ダッシュボードで作成、または `POST /v1/signup` を 1 回呼び出す'],
      mcp: [
        'MCP サーバー',
        '[あり（ホスト型）](/docs/mcp)。`npx mxprobe mcp` でお使いのマシンでも動作',
      ],
      limits: ['速度の制限', '1 アカウントにつき毎分 60 回のチェック'],
      batch: ['1 回の呼び出しの件数', '100 件。ファイルのアップロードはなし'],
      retention: ['チェックしたアドレスの保存期間', '24 時間'],
      freeCheck: ['キー不要の無料ドメインチェック', 'あり（オープンソースの CLI）', '確認できず'],
    },
    prices: {
      heading: '価格',
      smallest: '最小の購入単位',
      free: ['無料', `${FREE} 回、1 回限り`],
      expire: 'クレジットの有効期限',
      after:
        'ご自身の件数での料金は、[料金シミュレーター](/email-verification-cost-calculator)で確認できます。',
    },
    better: '{name} のほうが適している場合',
    moving: {
      heading: '乗り換え',
      body: 'API の呼び出しは 1 つだけです。`{"emails": [...]}` と `Authorization: Bearer <key>` を付けて `POST /v1/verify` を呼び出します。各アドレスの結果には `action`、`verdict`、`reason`、`checks` が入ります。{name} の結果は、MX Probe では次のように対応します。',
      after: `新しいアカウントにはすべて、カード登録なしで ${FREE} 回の無料チェックが付きます。乗り換える前に、同じアドレスを両方のサービスでチェックして答えを比べるには十分です。最初のリクエストは[クイックスタート](/docs)にあります。`,
    },
  },

  best: {
    title: 'おすすめのメールアドレス検証 API 比較【2026 年】',
    lead: '6 つのサービスを、価格、不確実な結果の扱い、制限、MCP で比較しました。MX Probe は当社が開発しています。ここで最初に挙げているのは、エージェントやコードから低価格でチェックするという 1 つの用途に向いているためです。情報は {date}に確認したものです。',
    description: `2026 年のおすすめメールアドレス検証 API：MX Probe、MillionVerifier、Bouncer、Emailable、Hunter、ZeroBounce を、${n(10_000)} 回と ${n(100_000)} 回の価格、クレジットの有効期限、キャッチオールの結果、MCP で比較します。`,
    list: {
      heading: '一覧',
      after:
        '価格は、その回数を 1 回で購入する場合の定価で、米ドル建て、割引なしです。Hunter の価格は、自動更新される 12 か月のプランのものです。',
    },
    choose: {
      heading: '選び方',
      body: [
        'コードやエージェントから、アドレスを 1 件ずつチェックしますか？その場合は、アップロード画面よりも、明確な答え、小さな最小購入単位、MCP サーバーが重要です。ホスト型の MCP サーバーがあるのは、MX Probe、Bouncer、Hunter、ZeroBounce です。',
        `大きなファイルを 1 つクリーニングするだけですか？それなら、アップロードできるサービスを選んでください。MillionVerifier は最大 100 万件のアドレスを含むファイルに対応し、キャッチオールと不明の結果のクレジットを返還します。約 ${n(340_000)} 回からは、6 つの中で価格も最も安くなります。MX Probe にはアップロードがなく、毎分 60 回のチェックでは ${n(100_000)} 件のリストに 1 日強かかります。`,
        'スパムトラップや、迷惑メールとして報告する人が心配ですか？ZeroBounce にはそのためのステータスがあり、Bouncer にはスコアがあります。すべてを見つけられるサービスはありません。',
        'まだアドレスが手元にありませんか？Hunter なら、検索とチェックを 1 か所で行えます。',
      ],
    },
    uncertain: {
      heading: '答えが確実でない場合の料金',
      body: [
        'どのリストにも、確実な答えが得られないアドレスがあります。ドメインがすべてを受け入れるか、サーバーがプローブに応じない場合です。定価だけでなく、このルールも比較してください。',
      ],
    },
    limits: {
      heading: 'どのサービスにもできないこと',
      body: [
        'API は、送信者と同じ質問をメールサーバーにします。どのアドレスにも「はい」と答えるサーバー、知らないコンピューターとの通信を拒否するサーバー、後で試すよう求めるサーバーがあります。こうした場合、正直な答えは「わからない」です。サービスがその答えを何と呼び、いくら課金するかを確認してください。',
        'また、メールボックスが存在することは、そこにメールを送る許可ではありません。相手の国のルールを確認してください。',
      ],
    },
  },

  alternatives: {
    title: 'ZeroBounce の代替サービス【2026 年】',
    lead: 'ZeroBounce の代わりに使える 5 つのサービスと、ZeroBounce を使い続けるべき場合を紹介します。MX Probe は 5 つのうちの 1 つで、当社が開発しています。情報は {date}に確認したものです。',
    description: `2026 年の ZeroBounce の代替サービス 5 つ：MX Probe、MillionVerifier、Bouncer、Emailable、Hunter。${n(10_000)} 回と ${n(100_000)} 回のチェックの価格、クレジットの有効期限、ZeroBounce のほうが適している場合を比較します。`,
    prices: {
      heading: '価格',
      body: `ZeroBounce の価格は、${n(10_000)} 回のチェックで {p10}、${n(100_000)} 回で {p100} です。${n(10_000)} 回では 5 つの代替サービスすべてが、${n(100_000)} 回では 5 つのうち 4 つが、これより安くなります。`,
    },
    ours: `1 回の呼び出しで \`send\`、\`hold\`、\`kill\` のいずれかが理由付きで返るため、エージェントがスコアを解釈する必要はありません。${PACK} 回のチェックで ${PRICE} と、この回数では 6 つの中で最も安い定価で、クレジットに有効期限はありません。ファイルのアップロードとスパムトラップの識別はなく、毎分 60 回のチェックという制限があります。`,
    stay: {
      heading: 'ZeroBounce を使い続けるべき場合',
      body: 'スパムトラップや迷惑メール報告者のステータス、受信トレイのテスト、ウォームアップを使っているなら、ZeroBounce を使い続けてください。これらは、より安いチェッカーでは置き換えられない部分です。[MX Probe と ZeroBounce の比較](/vs/zerobounce)のページに、詳しい表と、ステータスの対応があります。',
    },
  },
};
