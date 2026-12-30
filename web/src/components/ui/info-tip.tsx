'use client';

import { useState, type ReactNode } from 'react';
import { InfoIcon } from 'lucide-react';
import { Tooltip } from 'radix-ui';

function Bubble({ text }: { text: string }) {
  return (
    <Tooltip.Portal>
      <Tooltip.Content
        sideOffset={6}
        collisionPadding={12}
        className="z-50 max-w-64 rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md"
      >
        {text}
      </Tooltip.Content>
    </Tooltip.Portal>
  );
}

/**
 * A small info icon with one line of help. Put it directly after the label that it
 * explains. It opens on hover, on keyboard focus and on a tap: a Radix tooltip closes
 * on a click by default, and then a phone, which has no hover, could never read it.
 */
export function InfoTip({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Tooltip.Provider delayDuration={100}>
      <Tooltip.Root open={open} onOpenChange={setOpen}>
        <Tooltip.Trigger
          type="button"
          aria-label={text}
          // The ::after makes the target larger than the icon and moves nothing.
          className="relative inline-flex rounded-full text-muted-foreground outline-none after:absolute after:-inset-2 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          onPointerDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
        >
          <InfoIcon className="size-3.5" />
        </Tooltip.Trigger>
        <Bubble text={text} />
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

/**
 * Says on hover why a button is disabled. A disabled button gets no pointer events, so
 * the span around it has the tooltip. A phone and a keyboard cannot open it: give the
 * same text in an InfoTip near by.
 */
export function DisabledTip({ text, children }: { text: string; children: ReactNode }) {
  return (
    <Tooltip.Provider delayDuration={100}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <span className="inline-flex cursor-not-allowed">{children}</span>
        </Tooltip.Trigger>
        <Bubble text={text} />
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
