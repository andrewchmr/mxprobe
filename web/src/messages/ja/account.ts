// Japanese texts of ../en/account.ts.
import type { AccountTexts } from '../en/account';
import { facts } from '../facts';

const { FREE } = facts('ja');

export const account: AccountTexts = {
  common: {
    loading: '読み込み中',
    copied: 'コピーしました',
    copyFailed: 'コピーできませんでした。テキストを選択してください。',
    copyWhat: 'コピー：{what}',
    copiedWhat: 'コピーしました：{what}',
    cancel: 'キャンセル',
    neverUsed: '未使用',
    neverExpires: '無期限',
    noScript:
      'このページには JavaScript が必要です。コマンドラインツールでも同じことができます：`npx mxprobe --help`',
  },

  errors: {
    network:
      'API が応答しませんでした。接続とステータスページを確認してから、もう一度お試しください。',
    invalid_email: 'このメールアドレスは有効ではありません。',
    disposable_domain:
      '継続して使うメールアドレスを入力してください。コードはそのアドレスに届きます。',
    undeliverable_email: 'このアドレスではメールを受信できません。',
    rate_limited: 'リクエストが多すぎます。1 分待ってからもう一度お試しください。',
    too_many_signups:
      'お使いのネットワークから本日作成された新しいアカウントが多すぎます。明日もう一度お試しください。',
    mail_failed:
      'コードを送信できませんでした。数分後にもう一度お試しいただくか、hello@mxprobe.dev までご連絡ください。',
    invalid_login_code:
      'コードが正しくないか、すでに無効です。コードは 1 回限り、10 分間、5 回の入力まで有効です。',
    invalid_google_login:
      'この Google でのログインは無効か、すでに終了しています。最初からやり直してください。',
    google_failed:
      'Google でログインできませんでした。もう一度お試しいただくか、メールのコードをお使いください。',
    google_denied: 'Google でのログインはキャンセルされました。',
    google_unverified:
      'このアドレスがご本人のものであることを Google で確認できませんでした。メールのコードでログインしてください。',
    google_expired: 'Google でのログインに時間がかかりすぎました。最初からやり直してください。',
    invalid_session: 'セッションが終了しました。もう一度ログインしてください。',
    key_revoked: 'このキーは取り消されています。ダッシュボードで新しいキーを作成してください。',
    too_many_keys:
      'このアカウントにはキーが 10 個あり、上限に達しています。先に 1 つ取り消してください。',
    unknown_key: 'このアカウントにそのキーはありません。',
    unconfirmed_key:
      'ログインする前に、このアドレスで API キーが作成されています。先に、そのキーを残すか取り消すかを選んでください。',
    payments_not_configured:
      '現在、お支払いを受け付けていません。hello@mxprobe.dev までご連絡ください。',
    unknown: '問題が発生しました。もう一度お試しいただくか、hello@mxprobe.dev までご連絡ください。',
  },

  login: {
    title: 'MX Probe にログイン',
    google: 'Google で続ける',
    googleBusy: 'Google を開いています…',
    googleBack: 'ログインしています…',
    or: 'または',
    email: 'メールアドレス',
    emailPlaceholder: 'you@company.com',
    send: 'メールでコードを受け取る',
    sending: '送信中…',
    agree: `パスワードは不要です。新しいアドレスの場合は、${FREE} 回の無料チェックが付いたアカウントを作成します。カード登録も不要です。続行すると、[利用規約](/terms)と[プライバシーポリシー](/privacy)に同意したことになります。`,
    connecting: 'アプリをアカウントに接続するには、ログインしてください。',
    sent: '{email} にコードを送信しました。このブラウザで、ここに入力してください。',
    code: '8 桁のコード',
    codeTitle: 'メールに記載された 8 桁の数字',
    signIn: 'ログイン',
    checking: '確認中…',
    otherEmail: '別のメールアドレスを使う',
    newCode: '新しいコードを送信',
    newCodeWait: '1 分後に再送信できます',
  },

  consent: {
    title: '{app} を接続',
    asks: 'アカウント {email} でメールアドレスをチェックする許可を求めています。',
    sentToSite:
      'アクセス権は {to} に送られます。このアドレスに心当たりがある場合のみ続けてください。',
    sentToComputer:
      'アクセス権は、このコンピューター上のプログラム（{to}）に送られます。ご自身でこの接続を始めた場合のみ続けてください。',
    sentToApp:
      'アクセス権は、このデバイスで {to} のアドレスを開くアプリに送られます。それがどのアプリかを当社で確認することはできません。ご自身でこの接続を始めた場合のみ続けてください。',
    points: [
      'アドレスのチェック、残高の確認、支払いリンクの作成ができます。支払いはできません。',
      'チェック 1 回につき、アカウントから 1 クレジットを使います。現在の残高は {credits} クレジットです。',
      '専用の API キーが発行されます。キーは [API キー]({href})にアプリの名前で表示され、いつでも取り消せます。',
    ],
    allow: 'アクセスを許可',
    cancel: 'キャンセル',
    otherAccount: '別のアカウントを使う',
    opening: 'アプリに戻っています…',
    done: 'アプリが開かない場合は、このタブを閉じてかまいません。',
    reading: 'リクエストを読み込んでいます…',
    noRequestTitle: 'アクセスを求めているアプリはありません',
    noRequest:
      'MCP クライアントで接続を開始してください。クライアントがリクエスト付きでこのページを開きます。リクエストは 15 分間有効です。',
    unknownTitle: 'このアプリは登録されていません',
    unknown:
      'このリンクのアプリは、当社に登録されていません。何も許可されていません。MCP クライアントで接続を削除してから、追加し直してください。',
    addressTitle: 'この戻り先アドレスは登録されていません',
    address:
      'アプリは、登録していないアドレスで結果を受け取ろうとしました。何も許可されていません。MCP クライアントで接続を削除してから、追加し直してください。',
    invalidTitle: 'アプリのリクエストが正しくありません',
    invalid: '{app} から、受け付けられないリクエストが届きました。何も許可されていません。',
    goBack: '{to} に戻る',
    fullTitle: 'このアカウントにはキーが 10 個あります',
    full: 'これが上限です。1 つ取り消してから、接続をやり直してください。',
    manageKeys: 'API キーを開く',
    failedTitle: '接続できませんでした',
    howItWorks: '接続のしくみ',
  },

  paid: {
    title: 'お支払いを受け付けました',
    text: 'Stripe が支払いを確認するとすぐに、通常は数秒でクレジットがアカウントに入ります。領収書はメールでお送りします。',
    checkTitle: '確認する',
    check:
      '[ダッシュボード](/dashboard/billing)を開くか、`npx mxprobe balance` を実行するか、`GET /v1/balance` を呼び出してください。クレジットを待っているエージェントは、同じキーですぐに続行できます。',
    late: '5 分たっても残高が変わらない場合は、領収書のメールに返信するか、お支払いの時刻を添えて [hello@mxprobe.dev](mailto:hello@mxprobe.dev) までご連絡ください。',
  },

  nav: {
    home: 'ホーム',
    usage: '利用状況',
    keys: 'API キー',
    mcp: 'MCP',
    billing: '支払い',
    docs: 'ドキュメント',
  },
  menu: {
    label: 'アカウントメニュー',
    account: 'アカウント',
    theme: 'テーマ',
    light: 'ライト',
    dark: 'ダーク',
    system: 'システム',
    language: '言語',
    signOut: 'ログアウト',
  },
  unconfirmed:
    'ここでログインする前に、このアドレスで API キーが作成されています。クレジットを購入する前に、[キーを残すか取り消すか](/dashboard/keys)を選んでください。',

  home: {
    balance: '残高',
    credits: 'クレジット',
    rateLimit: 'レート制限',
    perMinute: 'チェック / 分',
    last30: '過去 30 日間',
    requests: 'リクエスト、{credits} クレジット',
    firstTitle: '最初のリクエストを送る',
    noKey: 'API キーはまだありません。キーを作成してから、これを実行してください。',
    haveKeys: 'このコマンドに API キーを 1 つ入れてください。有効なキー：{n} 個。',
    command: 'curl コマンド',
    createKey: 'キーを作成',
    manageKeys: 'キーを管理',
    quickstart: 'クイックスタート',
    creditsTitle: 'クレジット',
    creditsText:
      '1 クレジットでアドレス 1 件をチェックできます。メールサーバーに接続できなかったチェックのクレジットは返還します。クレジットに有効期限はありません。',
    linkUsage: '1 日ごとのリクエストとクレジット',
    linkBilling: 'クレジットの購入、支払い、クレジット履歴',
    linkStatus: 'API とプローブの公開ステータス',
  },

  usage: {
    title: '利用状況',
    note: '過去 {n} 日間、UTC',
    requests: 'リクエスト',
    credits: 'クレジット',
    unitRequests: 'リクエスト',
    unitCredits: 'クレジット',
    perDay: '1 日あたりの{unit}',
    byAction: 'アクション別',
    noChecks: 'この期間のチェックはありません。',
    days: '日別',
    daysText:
      'チェックしたアドレスはここには表示されません。24 時間後に削除され、件数だけが残ります。',
    noRequests:
      'この期間のリクエストはありません。最初のリクエストの送り方は、ドキュメントのクイックスタートにあります。',
    day: '日付',
    checks: 'チェック',
  },

  keys: {
    title: 'API キー',
    create: 'キーを作成',
    newTitle: '新しいキー',
    newText:
      '今すぐコピーしてください。表示されるのは 1 回だけで、保存されるのはハッシュのみです。',
    key: 'キー',
    done: '完了',
    createTitle: 'API キーを作成',
    createText:
      'キーは `Authorization: Bearer` で送信します。すべてのキーが同じクレジットを使います。',
    name: '名前',
    namePlaceholder: '例：laptop、prod',
    revoked: 'キーを取り消しました',
    kept: 'キーを残しました',
    yoursTitle: 'このキーはご自身のものですか？',
    yoursText:
      'キー {prefix} は {date}に API での登録によって作成されました。このアドレスの確認が済む前のことです。ご自身またはご自身のエージェントが作成した場合は、残してください。そうでない場合は、ほかの人がこのアドレスを使っています。キーを取り消してください。どちらかを選ぶと、クレジットを購入できます。',
    keep: 'キーを残す',
    revokeThe: 'キーを取り消す',
    emptyTitle: 'API キーはまだありません',
    emptyText:
      'キーを作成すると、リクエストを送信できます。MCP ページでアプリを接続することもできます。',
    status: 'ステータス',
    secret: 'シークレットキー',
    created: '作成日',
    lastUsed: '最終使用',
    unnamed: '名前なし',
    waits: '確認待ち',
    active: '有効',
    actionsFor: '{name} の操作',
    revoke: 'キーを取り消す',
    revokeTitle: 'このキーを取り消しますか？',
    revokeText:
      '{name} を使っているプログラムは、すべてすぐに使えなくなります。この操作は元に戻せません。クレジットはそのまま残ります。',
    foot: 'MCP で接続したアプリには専用のキーが発行され、アプリの名前でここに表示されます。Claude、ChatGPT、Cursor などのクライアントを接続する方法は、[MCP](/dashboard/mcp) をご覧ください。キーは {max} 個まで作成でき、たとえばエージェントごとに 1 つずつ使えます。',
  },

  billing: {
    title: '支払い',
    credits: 'クレジット',
    buyTitle: 'クレジットを購入',
    buyText:
      '{checks} 回のチェックで {price}。支払いは 1 回限りで、サブスクリプションはありません。クレジットに有効期限はなく、すべてのパックは 1 つの残高にまとまります。カード決済は Stripe で行います。',
    one: '1 パック',
    many: '{n} パック',
    amount: '{n} クレジット',
    buy: '購入',
    opening: '開いています…',
    off: '現在、お支払いを受け付けていません。hello@mxprobe.dev までご連絡ください。',
    payments: '支払い履歴',
    paymentsText:
      'お支払いのたびに、{email} に確認メールをお送りします。ご質問と返金：hello@mxprobe.dev。',
    noPayments: 'まだ支払いはありません。',
    date: '日付',
    amountHead: '金額',
    creditsHead: 'クレジット',
    status: 'ステータス',
    paid: '支払い済み',
    history: 'クレジット履歴',
    historyText:
      '残高に追加されたクレジットの記録です。チェックで使った分は利用状況ページにあります。',
    nothing: 'まだ記録はありません。',
    kind: '種類',
    reference: '参照',
    expires: '有効期限',
    kinds: {
      signup: { label: '無料', reference: '新しいアカウントの無料チェック' },
      purchase: { label: '購入', reference: 'カード決済' },
      refund: { label: '返還', reference: 'メールサーバーに接続できませんでした' },
      manual: { label: '調整', reference: 'MX Probe による変更' },
    },
  },

  mcp: {
    title: 'MCP',
    note: '1 行でエージェントにメールアドレス検証を',
    tabs: 'クライアント別のセットアップ',
    thenTell: '次に、エージェントに伝えます',
    firstPromptLabel: '最初のプロンプト',
    firstPrompt:
      'MX Probe で hello@example.com をチェックしてください。アクション、理由、残りのクレジット数を教えてください。リストにメールを送る前に、各アドレスをチェックし、アクションが kill のものは除外してください。',
    setup: {
      'claude-code': {
        label: 'Claude Code',
        blurb:
          '1 行だけで、キーは含みません。追加したら Claude Code で /mcp と入力し、mxprobe を選びます。ブラウザが開くので、そこで接続を許可します。',
        commands: [
          'サーバーを追加',
          'または、お使いのマシンで動くプラグインとして Claude Code に追加',
        ],
      },
      connectors: {
        label: 'Claude.ai / Claude Desktop',
        blurb:
          '設定でコネクタを開き、このアドレスをカスタムコネクタとして追加します。ログインと接続の許可を求められるだけで、貼り付けるものはありません。',
        commands: ['サーバーのアドレス'],
      },
      chatgpt: {
        label: 'ChatGPT',
        blurb:
          'Web 版の有料プランで、設定から開発者モードをオンにし、このアドレスを OAuth 付きのカスタム MCP サーバーとして追加します。ログインを求められるだけで、貼り付けるものはありません。',
        commands: ['サーバーのアドレス'],
      },
      config: {
        label: 'Cursor / 設定ファイル',
        blurb:
          'これをクライアントの MCP 設定（例：~/.cursor/mcp.json）に追加します。クライアントがブラウザを開くので、そこで接続を許可します。',
        commands: ['MCP 設定', 'クライアントがログインできない場合は、キーを送信'],
      },
      codex: {
        label: 'Codex',
        blurb: 'ターミナルで 2 行を実行します。2 行目でブラウザが開きます。',
        commands: ['サーバーを追加してログイン', 'またはキーを使う方法（~/.codex/config.toml）'],
      },
      local: {
        label: 'お使いのマシン',
        blurb:
          '同じツールがお使いのマシンでも動きます。DNS チェックは無料で、キーは不要です。キーがあれば、メールサーバーへの問い合わせも行います。Node 20 以降が必要です。',
        commands: [
          'ローカルの MCP サーバー（例：Claude Code）',
          'コマンドラインからリストを無料で DNS チェック、キー不要',
          'コマンドラインからメールボックスをチェック、キーを使用',
        ],
      },
    },
    afterKey:
      'ブロックに {key} と表示されている箇所には、[API キー](/dashboard/keys)を入れてください。エージェントごとにキーを 1 つ作成しておけば、1 つだけを取り消せます。ログインして接続するアプリには、専用のキーが発行されます。',
    afterDocs:
      'ホスト型サーバーは api.mxprobe.dev/mcp で、クレジットと制限は API と共通です。すべてのツールは [MCP のドキュメント](/docs/mcp)に、エージェント向けに API を 1 ページにまとめたものは [llms.txt](/llms.txt) にあります。',
  },
};
