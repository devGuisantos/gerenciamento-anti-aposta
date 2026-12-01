import { cn } from 'cn';

import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

/** The two content widths the platform screens use; settings is a reading column. */
type PageSkeletonWidth = 'FULL' | 'NARROW';

const WIDTH_CLASS: Readonly<Record<PageSkeletonWidth, string>> = {
  FULL: 'max-w-[1600px]',
  NARROW: 'max-w-3xl',
};

/** The pulse is decoration; anyone who asked for less motion gets still blocks. */
const STILL_FOR_REDUCED_MOTION = 'motion-reduce:animate-none';

/**
 * What a platform screen shows while its backend reads are in flight, rendered by
 * each section's `loading.tsx`.
 *
 * Without it a tap in the sidebar closed the sheet and left the previous screen
 * up for seconds, which on a slow phone reads as a tap that did nothing — so
 * people tap again. Generic on purpose: no figure, no title it would have to
 * guess, just the page's rhythm (heading, a hero card, a row of cards), so it
 * never promises content the screen then does not have.
 *
 * The title bars sit on the page, where `bg-muted` is nearly the page colour in
 * light mode, so they take a foreground tint instead; the blocks inside cards
 * keep `bg-muted`, which separates from the card in both themes.
 */
export function PageSkeleton({ width = 'FULL' }: { readonly width?: PageSkeletonWidth }) {
  return (
    <div
      role="status"
      className={cn(
        'mx-auto w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8',
        WIDTH_CLASS[width],
      )}
    >
      <span className="sr-only">Carregando…</span>

      <div aria-hidden className="space-y-6">
        <div className="space-y-2">
          <Skeleton className={cn('h-7 w-48 bg-foreground/10', STILL_FOR_REDUCED_MOTION)} />
          <Skeleton
            className={cn('h-4 w-full max-w-md bg-foreground/10', STILL_FOR_REDUCED_MOTION)}
          />
        </div>

        <SkeletonCard lines={3} />

        <div className="grid gap-4 md:grid-cols-2">
          <SkeletonCard lines={2} />
          <SkeletonCard lines={2} />
        </div>
      </div>
    </div>
  );
}

function SkeletonCard({ lines }: { readonly lines: number }) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <Skeleton className={cn('h-4 w-32', STILL_FOR_REDUCED_MOTION)} />
        {Array.from({ length: lines }, (_, index) => (
          <Skeleton key={index} className={cn('h-6 w-full', STILL_FOR_REDUCED_MOTION)} />
        ))}
      </CardContent>
    </Card>
  );
}
