'use client';

import { useId } from 'react';
import { CircleAlert } from 'lucide-react';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

import { PrivacyNoticeDialog } from './privacy-notice-dialog';

type ConsentFieldProps = {
  readonly checked: boolean;
  readonly onCheckedChange: (checked: boolean) => void;
  readonly error: string | null;
};

/**
 * The LGPD consent, never pre-checked.
 *
 * The label **names what is being consented to** instead of pointing at documents
 * nobody reads. "Li e aceito os termos de uso e a política de privacidade" was the
 * wording here before, when those documents did not exist — a tick-box consenting
 * to nothing in particular is a dark pattern, and this product serves people whose
 * financial data is the sensitive kind. The privacy notice behind "LGPD" explains
 * the sentence; it does not replace it.
 *
 * The second line is the one that matters most. Registration reads **no bank
 * data**: that needs a separate Open Finance consent with its own scope and
 * expiry, which the root `CLAUDE.md` requires and which the user approves and can
 * revoke on its own screen. Somebody who believes they have just handed over
 * access to their accounts would be wrong, and would be right to be angry.
 *
 * Gated by `RegisterForm`, which keeps "Criar conta" disabled until this is
 * ticked, rather than by a native `required`. Radix renders the real checkbox
 * hidden, and a hidden required control makes Chrome refuse the submit with
 * nothing visible to the user and a console message they will never see.
 *
 * "LGPD" opens the privacy notice, so it is a button **beside** the label, not
 * inside it: a button is a labelable element and may not sit in a `<label>`. The
 * checkbox takes its name from the whole sentence through `aria-labelledby`,
 * button text included, so a screen reader still hears "… conforme a LGPD".
 *
 * The backend re-checks the consent: one that only the browser verified is not a
 * consent, and `RegisterUser` refuses without it.
 */
export function ConsentField({ checked, onCheckedChange, error }: ConsentFieldProps) {
  const fieldId = useId();
  const statementId = useId();
  const errorId = useId();

  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-start gap-3">
        <Checkbox
          id={fieldId}
          name="consent"
          checked={checked}
          onCheckedChange={(value) => onCheckedChange(value === true)}
          aria-labelledby={statementId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5"
        />
        <p id={statementId} className="text-sm leading-relaxed text-muted-foreground">
          <Label htmlFor={fieldId} className="inline leading-relaxed font-normal">
            Autorizo o uso do meu nome e e-mail para criar e manter esta conta, conforme a
          </Label>{' '}
          <PrivacyNoticeDialog />.
        </p>
      </div>

      <p className="pl-7 text-xs text-muted-foreground">
        Nenhum dado bancário é lido agora. Para isso existe um consentimento de Open Finance
        separado, que você aprova depois e pode revogar quando quiser — ao revogar, os dados
        derivados dele são apagados.
      </p>

      {error ? (
        <p id={errorId} className="flex items-start gap-2 pl-7 text-sm text-destructive">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
