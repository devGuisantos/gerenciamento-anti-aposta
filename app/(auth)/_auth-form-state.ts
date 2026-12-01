import type { BackendFailure } from '@shared/infrastructure/backend-api';

/**
 * What an auth action hands back to its form. Field errors are keyed by the
 * backend's field names (`email`, `passwordConfirmation`,
 * `acceptedRegistrationConsent`, …), which is where each message is rendered.
 */
export type AuthFormState = {
  readonly message: string | null;
  readonly fieldErrors: Readonly<Record<string, string>>;
};

export const INITIAL_AUTH_FORM_STATE: AuthFormState = { message: null, fieldErrors: {} };

const CHECK_FIELD_MESSAGE = 'Confira o campo destacado acima.';
const CHECK_FIELDS_MESSAGE = 'Confira os campos destacados acima.';

/**
 * The line under the submit button. A refusal the backend anchored to a field
 * carries no form-level message of its own, and on a phone that field can be
 * scrolled well above the button — so the spot the person is looking at says
 * where to look instead of staying blank while nothing seems to have happened.
 */
export function toFormLevelMessage(state: AuthFormState): string | null {
  if (state.message !== null) {
    return state.message;
  }

  const fieldCount = Object.keys(state.fieldErrors).length;

  if (fieldCount === 0) {
    return null;
  }

  return fieldCount === 1 ? CHECK_FIELD_MESSAGE : CHECK_FIELDS_MESSAGE;
}

/**
 * Two shapes arrive in `details`: `{ field: 'email' }`, meaning the message
 * itself belongs under that field, or `{ email: '…', password: '…' }`, one
 * message per field. A failure with neither — `INVALID_CREDENTIALS` above all —
 * stays a form-level message on purpose: anchoring it to a field would reveal
 * which half of the pair was wrong.
 */
export function toAuthFormState(failure: BackendFailure): AuthFormState {
  const anchoredField = failure.details['field'];

  if (typeof anchoredField === 'string') {
    return { message: null, fieldErrors: { [anchoredField]: failure.message } };
  }

  const fieldErrors = Object.fromEntries(
    Object.entries(failure.details).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string',
    ),
  );

  return { message: failure.message, fieldErrors };
}
