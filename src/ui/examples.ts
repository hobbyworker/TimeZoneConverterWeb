/**
 * Texts to try, under the text field: one of each kind the tool reads — a date and a label, a sentence with two times,
 * a label with other meanings, a time alone, ISO 8601 — and one without a zone, to show what happens then. English in
 * every language of the tool, as the texts from abroad mostly are.
 */
export const EXAMPLES: readonly string[] = [
  'Dec 15, 10:00 AM PST',
  'Tuesday, Dec. 15 at 10 a.m. PT / 1 p.m. ET',
  'Jul 10, 10:00 AM CST',
  '3 PM ET',
  '2026-12-15T18:00:00Z',
  'Dec 15, 10:00',
];
