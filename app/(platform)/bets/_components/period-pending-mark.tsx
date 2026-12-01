'use client';

import { useLinkStatus } from 'next/link';

import { cn } from 'cn';

/**
 * A dot beside the period that was just tapped, while its window loads.
 *
 * Changing the period only changes the search params, so the screen keeps the
 * old window up until the new one arrives — no skeleton, on purpose, because the
 * reader is comparing windows and a blank screen in between would lose their
 * place. Without a mark, though, the tap looked like it did nothing.
 *
 * Always rendered and only faded in, so the row never shifts when it appears.
 * Decorative: the window's own heading changes when it lands.
 */
export function PeriodPendingMark() {
  const { pending } = useLinkStatus();

  return (
    <span
      aria-hidden
      className={cn(
        'size-1.5 rounded-full bg-current transition-opacity',
        pending ? 'opacity-100 motion-safe:animate-pulse' : 'opacity-0',
      )}
    />
  );
}
