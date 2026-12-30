// The text pages in Simplified Chinese. The rules are in ../en/pages.ts.
import type { Pages } from '../en/pages';
import { facts } from '../facts';

const { n, usd, usd2, FREE, PACK, PRICE, PER_1000 } = facts('zh');

export const pages: Pages = {
  about: {
    title: '关于 MX Probe',
    lead: '它是什么，为什么存在，以及它不做什么。',
    description: 'MX Probe 是什么，为什么存在，如何计费，以及邮箱验证 API 无法告诉您什么。',
    sections: [
      {
        heading: '这是什么',
        body: [
          'MX Probe 是一个邮箱验证 API。您发送一个地址，得到一条指令：`send`、`hold` 或 `kill`，并用一句话说明原因。它背后有两个步骤：在 DNS 中检查域名，然后向该域名的邮件服务器询问邮箱。它以预付费积分包的形式出售：1 个积分对应检测一个地址，积分永不过期，无需订阅。',
          '它面向两类调用者：想要明确结果而不是分数的开发者，以及 AI 智能体。智能体可以通过一次调用获取密钥，使用 [MCP 服务器](/docs/mcp)，并读取 [OpenAPI 文档](https://mxprobe.dev/openapi.json)。引擎和命令行工具在 [GitHub](https://github.com/andrewchmr/mxprobe) 上开源，采用 MIT 许可证。',
        ],
      },
      {
        heading: '为什么存在',
        body: [
          '作者的一个外联智能体发送了几千封开发信，其中数百封被退信，有些在几天后才退回。这些地址中有一部分所在的域名根本无法接收邮件：一秒钟的检测就能发现。其余的则是已经不存在的邮箱。',
          '事后用这个检测工具检查同一份列表，本可以避免大约一半的退信，而且所有成功送达的地址都通过了检测。这就是本产品的规则：`kill` 必须有证据。如果邮件服务器拒绝探测、要求稍后再试，或接受所有地址，结果就是 `hold` 和原因，而不是猜测。',
        ],
      },
      {
        heading: '如何计费',
        body: [
          `前 ${FREE} 次检测免费，无需绑定银行卡。之后您购买积分包：${PACK} 次检测 ${PRICE}。所有积分包都计入同一个余额，由账户下的所有密钥共用。有语法错误的地址不收费，同一次调用中的重复地址只计一次，无法连接到邮件服务器的检测会退还积分。余额到零为止：API 返回 402 和购买链接，绝不会产生超额账单。`,
          '所有价格和规则见[价格页面](/pricing)。',
        ],
      },
      {
        heading: '它不是什么',
        body: [
          '它不是可以上传文件的列表清洗工具：您从代码、shell 或智能体中调用它。它不会查找地址。它不会标记垃圾邮件陷阱或会投诉的人。它无法判断 catch-all 域名上的某个邮箱是否存在，因为这类域名会接受所有地址；仅凭邮件服务器，任何服务都无法知道。',
          '它也不会告诉您是否可以给某个人写信。邮箱存在，并不等于获得了许可。',
        ],
      },
    ],
  },
  contact: {
    title: '联系我们',
    lead: '所有事务使用同一个地址：hello@mxprobe.dev。邮件由真人阅读。',
    description:
      '如何联系 MX Probe：问题、退款、限制和安全报告请发邮件至 hello@mxprobe.dev，反馈可使用表单。',
    sections: [
      {
        heading: '邮件',
        body: [
          '请发邮件至 [hello@mxprobe.dev](mailto:hello@mxprobe.dev)。邮件会送到真人手中，而不是进入工单队列。购买前的问题、退款、错误的判定、更高的速率限制和发票，都发到同一个地址。',
          '如果某个判定看起来有误，请附上 API 对该地址的完整响应和时间。`reason` 字段说明了邮件服务器的答复。地址会在 24 小时后从我们的日志中删除，因此请尽量在当天来信。',
        ],
      },
      {
        heading: '来信之前',
        body: [
          '如果 API 返回错误，请先查看[状态页面](/status)，或通过 [api.mxprobe.dev/status](https://api.mxprobe.dev/status) 以 JSON 格式读取相同的数字。',
          '价格、积分、接口和限制都在[文档](/docs)中。如果您想把全部内容交给智能体，可以使用合并为一个文件的 [llms-full.txt](https://mxprobe.dev/llms-full.txt)。',
        ],
      },
      {
        heading: '退款',
        body: [
          '最近 14 天内购买的积分包中，未使用的积分可申请退款。请用账户的邮箱地址将申请发送至 hello@mxprobe.dev。',
        ],
      },
      {
        heading: '安全',
        body: [
          '请将漏洞报告至 hello@mxprobe.dev。机器可读的安全策略位于 [security.txt](https://mxprobe.dev/.well-known/security.txt)。请不要对生产环境的 API 进行负载测试；请先询问我们。',
        ],
      },
    ],
  },
  pricing: {
    title: `价格：每 ${PACK} 次检测 ${PRICE}`,
    lead: `预付费积分包。1 个积分对应检测一个地址。前 ${FREE} 次检测免费，积分永不过期。`,
    description: `MX Probe 价格：${FREE} 次免费检测，之后每 ${PACK} 次邮箱验证 ${PRICE}（每 ${n(1000)} 次 ${PER_1000}）。一次付款，无需订阅，积分永不过期。`,
    sections: [
      {
        heading: '积分包',
        body: [
          `一个积分包为 ${PACK} 次检测，价格 ${PRICE}。无论购买多少，每次检测的价格都相同，因此没有理由买得比需要的多。一次付款可购买 1 至 100 个积分包。所有积分包都计入同一个余额，由账户下的所有密钥共用。没有订阅，也没有每月上限。`,
        ],
      },
      {
        heading: '每个项目的费用',
        body: ['您为检测付费，而不是为请求付费。一次包含 100 个地址的调用消耗 100 个积分。'],
        table: {
          head: ['项目', '积分'],
          rows: [
            ['语法有效的地址：`send`、`hold` 或 `kill`', '1'],
            ['有语法错误的地址', '0'],
            ['同一次调用中再次出现的同一地址', '0'],
            ['无法连接到其邮件服务器的地址', '1，在同一个响应中退还'],
            ['失败的请求（200 以外的任何状态）', '0'],
            ['在本地用 CLI 或本地 MCP 服务器进行的 DNS 检测', '0'],
          ],
        },
      },
      {
        heading: '免费的部分',
        body: [
          `您的前 ${FREE} 次检测：每个 IP 地址 30 天内一次，每个公司域名一次，无需绑定银行卡。`,
          '[命令行工具](/docs/cli)和[本地 MCP 服务器](/docs/mcp)中的 DNS 检测。它在本地运行，无需密钥，能找出无法接收邮件的域名。使用 `--hosted` 时，只有通过 DNS 检测的地址才消耗积分。',
        ],
      },
      {
        heading: '速率限制',
        body: [
          `每个账户每分钟 60 次检测。一次调用最多 100 个地址。超出限制时，API 返回 429 和 \`Retry-After\` 响应头，不收费。按此速度，${PACK} 次检测需要略少于 3 小时。如需更高限制，请发邮件至 [hello@mxprobe.dev](mailto:hello@mxprobe.dev)。`,
        ],
      },
      {
        heading: '示例',
        body: [
          `每月有 ${n(3000)} 个新地址的注册表单：一个 ${PRICE} 的积分包可用 3 个月以上。`,
          `外联智能体每个工作日检测 500 个地址，每月 22 天：${n(11_000)} 个积分，即每月 ${usd2(9.9)}。`,
          `有 ${n(50_000)} 个联系人的旧列表：5 个积分包，${usd(45)}，仅需一次。`,
          '[费用计算器](/email-verification-cost-calculator)可按您自己的数量给出六家服务的价格。',
        ],
      },
      {
        heading: '付款和退款',
        body: [
          '您可以在[控制台](/dashboard/billing)中购买积分包，也可以使用 `npx mxprobe buy` 或 API 给出的付款链接购买。银行卡支付通过 Stripe 进行，Stripe 确认付款后积分会立即到账，通常只需几秒。价格以美元计。',
          '智能体不能付款。余额为零时，API 返回 402 和付款链接，由智能体展示给其操作者。',
          '最近 14 天内购买的积分包中，未使用的积分可申请退款，请发邮件至 [hello@mxprobe.dev](mailto:hello@mxprobe.dev)。已使用的积分不予退款。完整规则见[服务条款](/terms)。',
        ],
      },
    ],
  },
  calculator: {
    title: '邮箱验证费用计算器',
    lead: '输入地址数量，即可看到六家服务的费用。价格读取自各服务自己的页面，读取日期：{date}。MX Probe 是我们的产品，也是六家之一。',
    description: `在 MX Probe、MillionVerifier、Bouncer、Emailable、Hunter 和 ZeroBounce 验证 ${n(1000)}、${n(10_000)}、${n(100_000)} 个或您自己数量的邮箱地址需要多少钱。`,
    sections: [
      {
        heading: '如何计算',
        body: [
          `对于每家服务，我们有可购买的最小数量、${n(10_000)} 次的价格和 ${n(100_000)} 次的价格。对于 MillionVerifier 和 Emailable，我们还有最多 100 万次的各档数量。计算器用这些数量以最低价格覆盖您的数量。因此，如果某家服务的最小积分包为 ${n(10_000)} 次，那么 ${n(1000)} 次检测的费用与 ${n(10_000)} 次相同。`,
          `其他服务也出售介于这些档位之间的数量。对于某些数量，表格会显示“最高”：其实际价格可能更低。超过 ${n(100_000)} 次时，大多数服务会提供折扣。做决定之前，请打开该服务的价格页面。`,
        ],
      },
      {
        heading: '表格未显示的内容',
        body: [
          '结果不确定时的费用。MillionVerifier 默认退还 catch-all 和未知结果的积分，其他服务不对 `unknown` 收费。MX Probe 对 `hold` 收取 1 个积分，只有无法连接到服务器时才退还。',
          '每月的免费检测：ZeroBounce 和 Hunter 提供一些。如果地址数量不多，这些可能就够用了。',
          `MX Probe 并非在每个数量上都是最低价。从大约 ${n(340_000)} 次检测起，MillionVerifier 更便宜：100 万次检测在那里是 ${usd(449)}，在这里是 ${usd(900)}。对于 ${n(1000)} 次或更少的检测，Bouncer 有 ${usd(8)} 的积分包。`,
          `时间。MX Probe 的限制为每分钟 60 次检测：${n(10_000)} 次检测需要略少于 3 小时。`,
        ],
      },
      {
        heading: '不要只比较价格',
        body: [
          '[最佳邮箱验证 API](/best-email-verification-api) 页面从限制、状态和 MCP 方面对比这六家服务。每家服务也有单独的页面：[ZeroBounce](/vs/zerobounce)、[Hunter](/vs/hunter)、[MillionVerifier](/vs/millionverifier)、[Emailable](/vs/emailable) 和 [Bouncer](/vs/bouncer)。',
        ],
      },
    ],
  },
  rules: {
    mxprobe: `每个积分包 ${n(10_000)} 次。积分永不过期。`,
    millionverifier: `最小积分包 ${n(10_000)} 次。积分永不过期。`,
    bouncer: '按需付费。积分永不过期。',
    emailable: '按需付费。积分永不过期。',
    hunter: '自动续订的 12 个月方案；积分有效期 12 个月。',
    zerobounce: `按需付费。最小积分包 ${n(2000)} 次。`,
  },
};
