import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { PRIVACY_NOTICE_SECTIONS, type PrivacyNoticeSection } from '../_privacy-notice';

/**
 * The word "LGPD" in the register consent, and the notice it opens.
 *
 * A button, not a link: following a link would leave a half-filled form behind.
 * Radix's trigger is `type="button"`, so opening it never submits the form, and
 * closing it returns focus here. The body scrolls inside the dialog so the close
 * button stays on screen on a short phone.
 */
export function PrivacyNoticeDialog() {
  return (
    <Dialog>
      <DialogTrigger className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        LGPD
      </DialogTrigger>

      <DialogContent className="flex max-h-[85dvh] flex-col sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Como usamos seus dados</DialogTitle>
          <DialogDescription>
            Resumo de como o PausaBet trata seus dados pessoais, conforme a Lei Geral de Proteção
            de Dados.
          </DialogDescription>
        </DialogHeader>

        <div className="-mx-4 min-h-0 flex-1 space-y-5 overflow-y-auto px-4 pb-1">
          {PRIVACY_NOTICE_SECTIONS.map((section) => (
            <NoticeSection key={section.heading} section={section} />
          ))}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" className="h-10">
              Fechar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function NoticeSection({ section }: { readonly section: PrivacyNoticeSection }) {
  return (
    <section className="space-y-2">
      <h3 className="font-medium text-foreground">{section.heading}</h3>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className="leading-relaxed text-muted-foreground">
          {paragraph}
        </p>
      ))}
      {section.items === undefined ? null : (
        <ul className="list-disc space-y-1 pl-5 leading-relaxed text-muted-foreground">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
