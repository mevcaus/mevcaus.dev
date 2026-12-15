// Run with `npm test`. Node strips the types, so no build step is needed.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { labelCodeBlock } from './codeBlock.ts';

describe('labelCodeBlock', () => {
  test('names the pre after its caption', () => {
    const html = '<pre class="shiki" tabindex="0"><code><span class="line">x</span></code></pre>';
    assert.equal(
      labelCodeBlock(html, 'post-code-2'),
      '<pre role="group" aria-labelledby="post-code-2" class="shiki" tabindex="0"><code><span class="line">x</span></code></pre>',
    );
  });

  test('throws if the HTML does not start with a pre', () => {
    assert.throws(() => labelCodeBlock('<div class="shiki"></div>', 'post-code-0'));
  });
});
