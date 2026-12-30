// The text of /email-verification-cost-calculator. The numbers come from ./cost-model.ts.
import { READ_ON } from './cost-model';
import type { ProseText } from './pages';

export const calculator: ProseText = {
  title: 'Email verification cost calculator',
  lead: `Type the number of addresses, and see what six services cost. The prices were read on ${READ_ON} from the page of each service. We make MX Probe, one of the six.`,
  description:
    'What it costs to verify 1,000, 10,000, 100,000 or your own number of email addresses at MX Probe, MillionVerifier, Bouncer, Emailable, Hunter and ZeroBounce.',
  sections: [
    {
      heading: 'How it is calculated',
      body: [
        'For each service we have the smallest size that you can buy, the price for 10,000 and the price for 100,000. For MillionVerifier and Emailable we also have the sizes up to 1 million. The calculator covers your number with these sizes at the lowest price. That is why 1,000 checks cost the same as 10,000 at a service whose smallest pack is 10,000.',
        'The other services also sell sizes between these. For some numbers the table says “up to”: their real price can be lower. Above 100,000 most of them give a discount. Open the price page of the service before you decide.',
      ],
    },
    {
      heading: 'What the table does not show',
      body: [
        'What a result costs when it is not certain. MillionVerifier returns the credit for catch-all and unknown results by default, and the others do not charge for `unknown`. MX Probe charges one credit for a `hold`, and refunds only a server that it could not reach.',
        'Free checks each month: ZeroBounce and Hunter give some. For a small number of addresses, those can be enough.',
        'MX Probe is not the lowest price at each size. From about 340,000 checks MillionVerifier costs less: 1 million checks are $449 there and $900 here. For 1,000 checks or fewer, Bouncer has a pack of $8.',
        'The time. MX Probe has a limit of 60 checks a minute: 10,000 checks take a little under 3 hours.',
      ],
    },
    {
      heading: 'Compare more than the price',
      body: [
        'The page [the best email verification APIs](/best-email-verification-api) compares the six on limits, statuses and MCP. Each service also has its own page: [ZeroBounce](/vs/zerobounce), [Hunter](/vs/hunter), [MillionVerifier](/vs/millionverifier), [Emailable](/vs/emailable) and [Bouncer](/vs/bouncer).',
      ],
    },
  ],
};
