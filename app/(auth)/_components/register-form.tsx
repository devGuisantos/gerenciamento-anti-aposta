'use client';

import { startTransition, useActionState, useId, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';

import { INITIAL_AUTH_FORM_STATE, toFormLevelMessage } from '../_auth-form-state';
import { PASSWORD_MINIMUM_LENGTH } from '../_password-strength';
import { registerAction } from '../actions';
import { AuthTextField } from './auth-text-field';
import { ConsentField } from './consent-field';
import { FormFailureNotice } from './form-failure-notice';
import {
  HUMAN_VERIFICATION_FIELD,
  HumanVerificationField,
  type HumanVerificationHandle,
} from './human-verification-field';
import { PasswordField } from './password-field';
import { useFocusFirstInvalidField } from './use-focus-first-invalid-field';

const CONFIRMATION_FIELD = 'passwordConfirmation';
const MISMATCH_MESSAGE = 'As duas senhas não são iguais.';
const AWAITING_CONSENT_HINT = 'Para criar a conta, marque a autorização de uso dos dados acima.';
const AWAITING_VERIFICATION_MESSAGE =
  'Aguarde a verificação de segurança terminar e envie de novo.';

type RegisterFormProps = {
  /** Public by design: Turnstile's site key is meant to be in the page. */
  readonly humanVerificationSiteKey: string;
};

/**
 * The registration form.
 *
 * Submitted from `onSubmit` for the same reasons as sign-in — native validation
 * runs first, and React's post-action reset would wipe what the person typed on
 * a failure — plus a check the browser cannot express on its own: that the two
 * passwords match. The backend re-checks it; it exists so the person hears about
 * a typo without a round trip.
 *
 * "Criar conta" stays disabled until the LGPD consent is ticked, with a line
 * under it saying why — a disabled button on its own explains nothing. A
 * disabled default button also blocks the implicit submit on Enter, so no
 * consent-less submit can leave the browser; the backend refuses one anyway.
 *
 * When the browser's answer and the server's disagree about a field, the
 * browser's wins: it reflects what is on screen now, while the server's is
 * about the last submit.
 */
export function RegisterForm({ humanVerificationSiteKey }: RegisterFormProps) {
  const consentHintId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const humanVerification = useRef<HumanVerificationHandle>(null);
  const [isAwaitingVerification, setIsAwaitingVerification] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [hasConsented, setHasConsented] = useState(false);
  const [wasChecked, setWasChecked] = useState(false);
  const [state, submitAction, isPending] = useActionState(
    registerAction,
    INITIAL_AUTH_FORM_STATE,
  );
  useFocusFirstInvalidField(formRef, state);

  /* While the confirmation is still a prefix of the password the person is simply
     mid-word, so there is nothing to correct yet. Nagging from the second
     keystroke is how a mismatch warning ends up permanently on screen and
     therefore ignored. `wasChecked` covers the case the prefix rule misses: a
     confirmation that stops short of the full password. */
  const isDiverging = confirmation !== '' && !password.startsWith(confirmation);
  const confirmationError =
    isDiverging || (wasChecked && confirmation !== password) ? MISMATCH_MESSAGE : null;

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setWasChecked(true);

    if (password !== confirmation) {
      focusConfirmation(event.currentTarget);
      return;
    }

    const formData = new FormData(event.currentTarget);
    const verificationToken = formData.get(HUMAN_VERIFICATION_FIELD);
    const isVerified = typeof verificationToken === 'string' && verificationToken !== '';
    setIsAwaitingVerification(!isVerified);

    if (!isVerified) {
      return;
    }

    // The token now travels in `formData`; the widget fetches a fresh one during
    // the round trip, so a refused submit can be retried without a stale token.
    humanVerification.current?.reset();
    startTransition(() => submitAction(formData));
  }

  return (
    <form ref={formRef} className="space-y-4" onSubmit={submit}>
      <AuthTextField
        name="name"
        label="Nome"
        kind="name"
        autoComplete="name"
        hint="Como você quer ser chamado no app."
        error={state.fieldErrors['name']}
        enterKeyHint="next"
      />

      <AuthTextField
        name="email"
        label="E-mail"
        kind="email"
        autoComplete="email"
        placeholder="voce@exemplo.com"
        error={state.fieldErrors['email']}
        enterKeyHint="next"
      />

      <PasswordField
        name="password"
        label="Senha"
        autoComplete="new-password"
        meter="STRENGTH"
        value={password}
        onValueChange={setPassword}
        hint={`Pelo menos ${PASSWORD_MINIMUM_LENGTH} caracteres.`}
        error={state.fieldErrors['password']}
        enterKeyHint="next"
      />

      <PasswordField
        name={CONFIRMATION_FIELD}
        label="Repetir a senha"
        autoComplete="new-password"
        meter="NONE"
        value={confirmation}
        onValueChange={setConfirmation}
        error={confirmationError ?? state.fieldErrors[CONFIRMATION_FIELD]}
        enterKeyHint="done"
      />

      <ConsentField
        checked={hasConsented}
        onCheckedChange={setHasConsented}
        error={state.fieldErrors['acceptedRegistrationConsent'] ?? null}
      />

      <HumanVerificationField siteKey={humanVerificationSiteKey} ref={humanVerification} />

      <Button
        type="submit"
        size="lg"
        className="h-10 w-full"
        disabled={isPending || !hasConsented}
        aria-describedby={hasConsented ? undefined : consentHintId}
      >
        {isPending ? 'Criando conta…' : 'Criar conta'}
      </Button>

      {hasConsented ? null : (
        <p id={consentHintId} className="text-center text-xs text-muted-foreground">
          {AWAITING_CONSENT_HINT}
        </p>
      )}

      <FormFailureNotice
        message={
          (isAwaitingVerification ? AWAITING_VERIFICATION_MESSAGE : null) ??
          state.fieldErrors[HUMAN_VERIFICATION_FIELD] ??
          toFormLevelMessage(state)
        }
      />
    </form>
  );
}

/**
 * The mismatch never reaches the server, so the answer-driven focus does not
 * cover it. Focusing the field scrolls it into view and reads its error out.
 */
function focusConfirmation(form: HTMLFormElement) {
  const field = form.elements.namedItem(CONFIRMATION_FIELD);

  if (field instanceof HTMLInputElement) {
    field.focus();
  }
}
