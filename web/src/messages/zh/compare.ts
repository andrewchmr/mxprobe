// The comparison pages in Simplified Chinese. The rules are in ../en/compare.ts.
import type { CompareText } from '@/lib/compare';
import { facts } from '../facts';

const { n, usd, FREE, PRICE, PACK } = facts('zh');

export const compare: CompareText = {
  services: {
    zerobounce: {
      bestFor: '垃圾邮件陷阱标记和送达率工具',
      expire:
        '最后一次购买起 2 年，适用于 2026 年 6 月 1 日之后注册的客户（[条款](https://www.zerobounce.net/terms-of-use)）',
      free: '每月 100 次，需使用企业域名',
      catchAll: '单独的状态；额外的步骤可以确定其中一部分',
      notSure: '`unknown` 不收费',
      mcp: '[有，托管](https://www.zerobounce.net/mcp)',
      key: '在控制台中创建',
      limits: `[10 秒内 ${n(80_000)} 次请求](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)`,
      batch: '每次批量调用 100 个地址；文件使用文件 API',
      retention: '不超过 30 天',
      strengths: [
        '它将已知的垃圾邮件陷阱和会投诉的人标记为单独的状态。MX Probe 不会。',
        '它有与送达相关的工具：收件箱投放测试、邮箱预热、黑名单和 DMARC 监控。',
        '您可以在控制台中上传文件。',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch-all`、`unknown`', '`hold`'],
        ['`spamtrap`、`abuse`、`do_not_mail`', '无对应项：MX Probe 无法识别这些'],
      ],
      priceNote:
        'ZeroBounce 的价格页面也称积分永不过期。其条款中有针对新客户的规则，因此表格以条款为准。',
    },
    hunter: {
      bestFor: '在一处查找并检测地址',
      expire: '12 个月（[Data Platform](https://hunter.io/data-platform)）',
      free: '每月 50 个积分，最多 100 次验证',
      catchAll: '单独的状态 `accept_all`',
      notSure: '`unknown` 不收费',
      mcp: '[有，托管](https://hunter.io/api-documentation/v2)',
      key: '在控制台中创建；也可以用已有的密钥通过 API 创建更多',
      limits: '[每秒 10 次，每分钟 300 次](https://hunter.io/api-documentation/v2)',
      batch: `每次调用 1 个地址；批量工具最多 ${n(100_000)} 个`,
      retention:
        '付费批量结果保存 15 个月；其他数据适用其他规则（[隐私政策](https://hunter.io/privacy-policy)）',
      strengths: [
        '它不仅检测地址，还能查找地址，并显示它在哪些公开页面上看到过该地址。',
        '它有邮件序列、CRM 集成、浏览器扩展和 Google Sheets 插件。',
        '它有支持上传的批量工具。',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`accept_all`、`unknown`', '`hold`'],
        ['`webmail`', '`send`、`hold` 或 `kill`：MX Probe 同样会询问这些服务器'],
        ['`disposable`', '无对应项：MX Probe 在检测中不标记这类地址'],
      ],
      priceNote:
        'Hunter 的价格为仅含验证积分的 Data Platform 方案。该方案一次性支付 12 个月的费用，并会自动续订，直到您取消；Hunter 称其没有按需付费方案。',
      summary:
        '它不仅检测地址，还能查找地址，并显示它在哪些公开页面上看到过该地址。它有邮件序列、CRM 集成、浏览器扩展和 Google Sheets 插件。它有支持上传的批量工具。',
    },
    millionverifier: {
      bestFor: '低价处理大文件',
      expire: '永不过期',
      free: '100 次，仅限一次',
      catchAll: '单独的状态；默认退还积分',
      notSure: '默认退还 `unknown` 的积分',
      mcp: '未找到',
      key: '在控制台中创建',
      limits:
        '[每秒 160 次请求](https://help.millionverifier.com/email-verification-api/real-time-api)',
      batch: '文件最多 100 万个地址',
      retention: '上传的文件保存 30 天',
      strengths: [
        `如果您检测超过大约 ${n(330_000)} 个地址，它更便宜：${n(500_000)} 次检测在那里是 ${usd(299)}，在这里是 ${usd(450)}；100 万次在那里是 ${usd(449)}，在这里是 ${usd(900)}。`,
        '它默认退还 catch-all 和未知结果的积分。MX Probe 对 `hold` 收费，只有无法连接到服务器时才退还。',
        '您可以上传最多包含 100 万个地址的文件，而且其 API 快得多。',
        '它有 40 多个集成，并每天检测 Mailchimp、HubSpot 和 ActiveCampaign 中的新联系人。',
      ],
      map: [
        ['`ok`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch_all`、`unknown`、`error`', '`hold`'],
        ['`disposable`', '无对应项：MX Probe 在检测中不标记这类地址'],
      ],
      priceNote:
        '如果您的列表中有很大一部分地址位于 catch-all 域名，退还的积分会使 MillionVerifier 的实际价格低于表格中的价格。',
      summary: `如果您检测超过大约 ${n(330_000)} 个地址，它比 MX Probe 更便宜：100 万次检测在那里是 ${usd(449)}，在这里是 ${usd(900)}。它默认退还 catch-all 和未知结果的积分。您可以上传最多包含 100 万个地址的文件。它有 40 多个集成，并每天检测 Mailchimp、HubSpot 和 ActiveCampaign 中的新联系人。`,
    },
    emailable: {
      bestFor: '需要多种集成的团队',
      expire: '永不过期',
      free: '250 次，仅限一次',
      catchAll: '归入 `risky`，带有 `accept_all` 字段',
      notSure: '退还 `unknown` 的积分',
      mcp: '未找到；有 CLI 和面向编程智能体的技能',
      key: '在控制台中创建',
      limits: '[每秒 25 次请求](https://emailable.com/docs/api/rate-limits/)',
      batch: `每个 API 批次 ${n(50_000)} 个地址`,
      retention: '不超过 30 天；您可以设置得更短',
      strengths: [
        '它有收件箱投放报告和黑名单监控。',
        '您可以在控制台中上传文件，它还有许多集成。',
        '它在开始时提供更多免费检测：250 次。',
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`、`unknown`', '`hold`'],
      ],
      priceNote: `Emailable 的价格页面显示当地货币。${n(10_000)} 次和 ${n(100_000)} 次的美元价格来自其[自己的对比页面](https://emailable.com/compare/bouncer/)。`,
      summary:
        '它有收件箱投放报告和黑名单监控。您可以在控制台中上传文件，它还有许多集成。它在开始时提供更多免费检测：250 次。',
    },
    bouncer: {
      bestFor: '数据存放在欧盟和风险评分',
      expire: '永不过期',
      free: '100 次，仅限一次',
      catchAll: '归入 `risky`，带有 `domain.acceptAll` 字段',
      notSure: '`unknown` 不收费',
      mcp: '[有，托管](https://www.usebouncer.com/email-verification-mcp-server/)',
      key: '在控制台中创建',
      limits: `[每分钟 ${n(1000)} 次请求](https://docs.usebouncer.com/api-reference/real-time/verify-email)`,
      batch: `每个批次 ${n(100_000)} 个地址`,
      retention: '最长 60 天，之后匿名化',
      strengths: [
        '它的毒性检测会为曾遭泄露、出现在许多列表中或可能是垃圾邮件陷阱的地址评分。',
        '它在欧盟处理和存储数据（[DPA](https://www.usebouncer.com/dpa/)）。',
        `您可以购买小积分包：${n(1000)} 次 ${usd(8)}。`,
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`、`unknown`', '`hold`'],
      ],
      priceNote: 'Bouncer 的送达率工具与验证积分分开出售。',
      summary: `它的毒性检测会为曾遭泄露、出现在许多列表中或可能是垃圾邮件陷阱的地址评分。它在欧盟处理和存储数据（[DPA](https://www.usebouncer.com/dpa/)）。您可以购买小积分包：${n(1000)} 次 ${usd(8)}。`,
    },
  },

  words: {
    checks: '{n} 次检测',
    sizeFor: '{n} 次，{price}',
    never: '永不过期',
    mcpOurs: '有，托管，也可在本地运行',
    notSureOurs: '`hold` 消耗 1 个积分；无法连接到服务器时退还',
    catchAllOurs: '`hold`，1 个积分',
    service: '服务',
    bestFor: '最适合',
    expire: '积分有效期',
    mcp: 'MCP 服务器',
    catchAll: 'catch-all 域名',
    notSure: '结果不确定时',
    bestForOurs: '智能体和小型、清晰的集成',
    moreAbout: '了解更多：[MX Probe 与 {name} 对比]({href})。',
  },

  versus: {
    short: '对比 {name}',
    title: 'MX Probe 与 {name} 对比',
    lead: '两个邮箱验证 API 的并列对比。有关 {name} 的事实来自其自己的页面，读取日期：{date}。MX Probe 是我们的产品，因此请自行核实对您重要的内容。',
    description: `MX Probe 与 {name} 对比：${n(10_000)} 次和 ${n(100_000)} 次检测的价格、积分有效期、catch-all 和未知结果、速率限制、MCP，以及 {name} 的优势。`,
    same: {
      heading: '相同之处',
      body: '两者都检测语法、域名和邮箱，都会询问邮件服务器而不发送邮件。两者都有使用密钥的 HTTP API，以及显示用量和余额的控制台。对于 catch-all 域名上的某个邮箱是否存在，两者都无法仅凭邮件服务器的答复给出确定的结论。',
    },
    different: {
      heading: '不同之处',
      answer: ['结果', '`send`、`hold` 或 `kill`，并用一句话说明原因'],
      catchAll: ['catch-all 域名', '`hold`，并带有 `catch_all: true`'],
      notSure: '结果不确定时',
      key: ['API 密钥', '在控制台中创建，或调用一次 `POST /v1/signup`'],
      mcp: ['MCP 服务器', '[有，托管](/docs/mcp)，也可用 `npx mxprobe mcp` 在本地运行'],
      limits: ['速率限制', '每个账户每分钟 60 次检测'],
      batch: ['单次调用的数量', '100 个地址；不支持上传文件'],
      retention: ['检测过的地址保存', '24 小时'],
      freeCheck: ['免费检测域名，无需密钥', '有，使用开源 CLI', '未找到'],
    },
    prices: {
      heading: '价格',
      smallest: '最小购买量',
      free: ['免费', `${FREE} 次，仅限一次`],
      expire: '积分有效期',
      after: '[费用计算器](/email-verification-cost-calculator)可按您自己的数量给出价格。',
    },
    better: '何时 {name} 是更好的选择',
    moving: {
      heading: '迁移',
      body: '该 API 只有一个调用：`POST /v1/verify`，附带 `{"emails": [...]}` 和 `Authorization: Bearer <key>`。每个地址的结果包含 `action`、`verdict`、`reason` 和 `checks`。{name} 的结果在这里对应如下：',
      after: `每个新账户都有 ${FREE} 次免费检测，无需绑定银行卡。这足以让您在迁移之前，用同样的地址测试两项服务并比较结果。[快速入门](/docs)中有第一个请求。`,
    },
  },

  best: {
    title: '2026 年最佳邮箱验证 API',
    lead: '六家服务，从价格、不确定的结果、限制和 MCP 方面进行对比。MX Probe 是我们的产品，它在这里排第一只针对一种用途：从智能体或代码中进行低价检测。事实的读取日期：{date}。',
    description: `2026 年最佳邮箱验证 API：对比 MX Probe、MillionVerifier、Bouncer、Emailable、Hunter 和 ZeroBounce 的 ${n(10_000)} 次和 ${n(100_000)} 次检测价格、积分有效期、catch-all 结果和 MCP。`,
    list: {
      heading: '候选列表',
      after:
        '价格为一次性购买该数量的标价，以美元计，不含折扣。Hunter 的价格为自动续订的 12 个月方案的价格。',
    },
    choose: {
      heading: '如何选择',
      body: [
        '您是从代码或智能体中逐个检测地址吗？那么明确的结果、较低的最小购买量和 MCP 服务器比上传页面更重要。MX Probe、Bouncer、Hunter 和 ZeroBounce 有托管的 MCP 服务器。',
        `您只需要清洗一个大文件吗？请选择支持上传的服务。MillionVerifier 接受最多包含 100 万个地址的文件，并退还 catch-all 和未知结果的积分。从大约 ${n(340_000)} 次检测起，它也是六家中价格最低的。MX Probe 不支持上传，而且按每分钟 60 次检测计算，${n(100_000)} 个地址的列表需要一天多一点。`,
        '您担心垃圾邮件陷阱和会投诉的人吗？ZeroBounce 为它们设有单独的状态，Bouncer 则提供评分。没有任何服务能找出全部。',
        '您还没有地址吗？Hunter 可以在一处查找并检测地址。',
      ],
    },
    uncertain: {
      heading: '结果不确定时您要付多少钱',
      body: [
        '每份列表中都有无法得到确定结果的地址：域名接受所有地址，或者服务器不与探测通信。请比较这条规则，而不仅仅是标价。',
      ],
    },
    limits: {
      heading: '任何服务都做不到的事',
      body: [
        'API 向邮件服务器提出的问题，与发件人提出的问题相同。有些服务器对每个地址都回答“是”，有些拒绝与陌生的计算机通信，有些则要求稍后再试。在这些情况下，诚实的结果是“不确定”。请看各服务如何称呼这种结果，以及它的费用。',
        '邮箱存在，也不等于获得了向其写信的许可。请查看对方所在国家的规定。',
      ],
    },
  },

  alternatives: {
    title: '2026 年 ZeroBounce 替代方案',
    lead: '五家可以替代 ZeroBounce 的服务，以及何时应继续使用它。MX Probe 是我们的产品，也是五家之一。事实的读取日期：{date}。',
    description: `2026 年的五个 ZeroBounce 替代方案：MX Probe、MillionVerifier、Bouncer、Emailable 和 Hunter，附 ${n(10_000)} 次和 ${n(100_000)} 次检测的价格、积分有效期，以及何时 ZeroBounce 是更好的选择。`,
    prices: {
      heading: '价格',
      body: `ZeroBounce 的 ${n(10_000)} 次检测为 {p10}，${n(100_000)} 次为 {p100}。检测 ${n(10_000)} 次时，五个替代方案都更便宜；检测 ${n(100_000)} 次时，五个中有四个更便宜。`,
    },
    ours: `一次调用即可得到 \`send\`、\`hold\` 或 \`kill\` 以及原因，因此智能体无需解读分数。${PACK} 次检测 ${PRICE}，是六家中该数量的最低标价，且积分永不过期。它不支持上传文件，不标记垃圾邮件陷阱，限制为每分钟 60 次检测。`,
    stay: {
      heading: '何时继续使用 ZeroBounce',
      body: '如果您使用它的垃圾邮件陷阱和滥用状态、收件箱测试或预热功能，请继续使用。这些是更便宜的检测工具无法替代的部分。[MX Probe 与 ZeroBounce 对比](/vs/zerobounce)页面有完整的表格，并说明各状态在这里如何对应。',
    },
  },
};
