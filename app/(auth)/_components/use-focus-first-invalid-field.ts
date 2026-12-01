import { useEffect, type RefObject } from 'react';

import type { AuthFormState } from '../_auth-form-state';

/**
 * After the backend answers, moves focus to the first field it marked invalid.
 *
 * On a phone the error sits under a field scrolled well above the button, and a
 * screen reader announces nothing on its own. Focusing the field scrolls it into
 * view and reads its error out, since the input points at it through
 * `aria-describedby`.
 *
 * Keyed on the answer object: every submit returns a new one, so the same
 * refusal twice still moves focus. The initial answer marks nothing, and typing
 * never changes the answer, so this never pulls focus while somebody types.
 */
export function useFocusFirstInvalidField(
  formRef: RefObject<HTMLFormElement | null>,
  answer: AuthFormState,
): void {
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [formRef, answer]);
}
