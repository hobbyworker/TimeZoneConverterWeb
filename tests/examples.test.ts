import { describe, expect, it } from 'vitest';
import { parseWrittenTime } from '../src/core/parse';
import { EXAMPLES } from '../src/ui/examples';

describe('examples', () => {
  it('reads every example, and the last one shows what a text without a zone does', () => {
    const [noZone, ...withZone] = [...EXAMPLES].reverse();
    for (const text of withZone) expect(parseWrittenTime(text), text).toMatchObject({ ok: true });
    expect(parseWrittenTime(noZone!)).toMatchObject({ ok: false, error: 'no-zone' });
  });
});
