import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { test } from 'node:test';

const read = (p) => readFile(new URL('../public/' + p, import.meta.url), 'utf8');

test('shared bordeaux tokens are present', async () => {
  const css = await read('taic.css');
  for (const token of ['#7A0019', '#5C0A14', '#8B0000', '#B3122E', '#E06A7C', '#0B0B0B', '#6b6b6b', '#F3F3F3', '#E2E2E2', '#ECECEC']) {
    assert.ok(css.includes(token), 'missing token ' + token);
  }
  assert.match(css, /--gutter: clamp\(16px,3vw,40px\)/);
  assert.match(css, /--max: 1440px/);
  assert.match(css, /background-size: 48px 48px/);
  for (const ease of ['cubic-bezier(.2,.7,.2,1)', 'cubic-bezier(.16,1,.3,1)', 'cubic-bezier(.7,0,.2,1)', 'cubic-bezier(.2,1.6,.3,1)']) {
    assert.ok(css.includes(ease), 'missing easing ' + ease);
  }
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('no beige page background and no sidebar', async () => {
  const css = (await read('taic.css')).toLowerCase();
  assert.ok(!css.includes('#f6f5f3'));
  for (const page of ['index.html', 'thesis/index.html']) {
    const html = await read(page);
    assert.ok(!/<aside/i.test(html), page + ' must not have a sidebar');
    assert.match(html, /data-theme="light"/);
    assert.ok(!html.includes('fonts.googleapis.com'), page + ' should self-host fonts');
  }
});

test('fonts are self-hosted variable woff2', async () => {
  await access(new URL('../public/assets/fonts/GeistVariable.woff2', import.meta.url));
  await access(new URL('../public/assets/fonts/GeistMonoVariable.woff2', import.meta.url));
});

test('existing copy is preserved', async () => {
  const home = await read('index.html');
  for (const phrase of [
    'Zero standing', 'Not because people lack value.', 'The cost of turning intention into output',
    'Verification turns it into value.', 'Same loop.', 'Software has been solved.', 'Verification is next.',
    'Zero-people company', 'Zero-people CRO', 'Zero-people lab', 'Everything delegated.', 'Except judgement.',
    'Founder-led. Agent-operated. Accountable for outcomes.', '© 2026 Dante Perea',
  ]) assert.ok(home.includes(phrase), 'home lost: ' + phrase);
  const thesis = await read('thesis/index.html');
  for (const phrase of ['From work to value creation', 'A thought experiment', 'Which valuable loops can we close first?', 'source-6']) {
    assert.ok(thesis.includes(phrase), 'thesis lost: ' + phrase);
  }
});
