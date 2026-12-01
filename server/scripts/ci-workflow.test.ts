import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Protects: a pull request's gates reaching a verdict on its code. Without the larger heap `tsc`
// aborts on a hosted runner before it reports anything.
describe('Quality gates workflow', () => {
  const workflow = readFileSync(
    new URL('../../.github/workflows/quality-gates.yml', import.meta.url),
    'utf8',
  ).replace(/\r\n/g, '\n');

  it('gives every step that runs tsc a heap larger than the runner default', () => {
    const steps = workflow
      .split(/^ {6}- /m)
      .filter((step) => /run: npm run (typecheck|build)$/m.test(step));

    expect(steps).toHaveLength(2);
    for (const step of steps) {
      const megabytes = Number(/NODE_OPTIONS: --max-old-space-size=(\d+)/.exec(step)?.[1]);
      expect(megabytes).toBeGreaterThanOrEqual(4096);
    }
  });
});
