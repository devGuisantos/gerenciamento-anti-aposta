/**
 * What the savings-goal forms share between the browser and the Server Actions.
 *
 * **These figures are self-reported, and that changes what the UI may claim.**
 * Open Finance shows us a statement; it does not show us that a transfer was
 * meant as savings, and it never sees cash in a drawer. So the user records the
 * movements themselves, every screen says the record is theirs, and nothing here
 * is ever presented as something the platform detected. `gamification` on the
 * backend keeps the ledger and decides every figure; this file holds only what a
 * form needs before it gets there.
 *
 * The ceiling is the opposite case: fully observable, and measured rather than
 * declared. The two live side by side on purpose, and the screen keeps them
 * visibly apart.
 */
import type { GoalPurpose } from '@modules/gamification';

export type { GoalPurpose, MovementDirection } from '@modules/gamification';

/**
 * The backend's enum, as a value the browser may hold — the modules are
 * server-only, so a Client Component cannot import theirs. `GOAL_PURPOSE_DESCRIPTORS`
 * is keyed by the module's type, which is what catches a purpose added there and
 * not here.
 */
export const GOAL_PURPOSES = [
  'EMERGENCY_FUND',
  'DEBT_PAYOFF',
  'HOME',
  'EDUCATION',
  'TRAVEL',
  'VEHICLE',
  'HEALTH',
  'OTHER',
] as const satisfies readonly GoalPurpose[];

/** Bounds the form enforces and the backend re-checks, since an action is a public endpoint. */
export const GOAL_TITLE_MINIMUM_LENGTH = 3;
export const GOAL_TITLE_MAXIMUM_LENGTH = 60;

/**
 * Either plain digits with at most two decimals, comma or dot ("250", "250,50",
 * "250.50"), or digits grouped in thousands by dots with an optional comma
 * decimal ("1.500", "1.500,00") — the way most of this audience writes money.
 * Grouping used to be refused, and the browser answered "1.500" with a generic
 * error nobody could act on.
 *
 * The two never collide: a dot followed by exactly three digits was never a valid
 * decimal here, so every amount the old pattern accepted still means the same.
 *
 * Shared so the input's `pattern` attribute and the action's schema cannot drift
 * apart — a field that accepts what the server rejects is a form that fails for
 * reasons the user cannot see.
 *
 * A regex **literal**, with both consumers reading `.source`, rather than a string
 * both of them compile. Written as a string this needs doubled backslashes, and a
 * single one turns `\d` into the letter `d` — a pattern that still compiles, still
 * looks right, and silently matches "ddd" instead of "250". Unanchored because
 * HTML anchors `pattern` itself; the action anchors it explicitly. The outer group
 * keeps the alternation whole under either anchoring.
 */
export const AMOUNT_PATTERN = /(?:\d{1,3}(?:\.\d{3}){1,2}(?:,\d{1,2})?|\d{1,9}(?:[,.]\d{1,2})?)/;

/** What both the browser and the action say when the amount is not one of the shapes above. */
export const AMOUNT_FORMAT_MESSAGE = 'Escreva o valor só com números, como 1.500 ou 250,50.';

const THOUSANDS_GROUPED_AMOUNT = /^\d{1,3}(?:\.\d{3}){1,2}(?:,\d{1,2})?$/;

/** An amount already matched against `AMOUNT_PATTERN`, as integer cents. */
export function toAmountInCents(amount: string): number {
  const ungrouped = THOUSANDS_GROUPED_AMOUNT.test(amount) ? amount.replaceAll('.', '') : amount;

  return Math.round(Number(ungrouped.replace(',', '.')) * 100);
}

/** Integer cents as the amount field writes them, for a form that already knows the figure. */
export function toAmountFieldValue(amountInCents: number): string {
  return (amountInCents / 100).toFixed(2);
}
