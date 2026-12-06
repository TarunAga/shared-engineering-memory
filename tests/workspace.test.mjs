import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DOCUMENTS, SOURCES, PHASES } from '../content.js';
import { renderMarkdown, safeHref, assessMemory, searchSections } from '../lib.js';

test('the browser bundle preserves all three complete canonical documents', async () => {
  assert.equal(DOCUMENTS.length, 3);
  for (const doc of DOCUMENTS) {
    assert.equal(doc.markdown, await readFile(new URL(`../docs/${doc.id}.md`, import.meta.url), 'utf8'));
    assert.ok(doc.sections.length >= 8);
  }
});
test('the source ledger and roadmap contain the complete researched plan', () => {
  assert.equal(SOURCES.length, 26);
  assert.ok(SOURCES.every(source => new URL(source.url).protocol === 'https:'));
  assert.equal(PHASES.length, 7);
  const ids = PHASES.flatMap(phase => phase.tasks.map(task => task.id));
  assert.equal(ids.length, 58);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(PHASES.every(phase => phase.tasks.every(task => task.acceptance.length > 20)));
});
test('full-document search finds deep security and commercialization material', () => {
  assert.ok(searchSections(DOCUMENTS, 'resurrect').some(result => result.documentId === 'SHARED_ENGINEERING_MEMORY_SPEC'));
  assert.ok(searchSections(DOCUMENTS, 'commercialization').length);
  assert.ok(searchSections(DOCUMENTS, 'Milestone A').some(result => result.documentId === 'CODEX_START_HERE'));
  assert.equal(searchSections(DOCUMENTS, 'xyz-impossible-phrase-57383').length, 0);
});
test('Markdown escapes executable HTML and dangerous links', () => {
  const html = renderMarkdown('<script>alert(1)</script>\n\n[unsafe](javascript:alert)\n\n`<img onerror=bad>`');
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('href="javascript:'));
  assert.ok(!html.includes('<img'));
  assert.equal(safeHref('//evil.example'), '#');
  assert.equal(safeHref('data:text/html,hello'), '#');
});
test('Markdown preserves tables, source code, headings, and document routes', () => {
  const html = renderMarkdown('## Example\n\n| A | B |\n| --- | --- |\n| one | two |\n\n```js\nconst a = "<div>";\n```\n\n[Roadmap](IMPLEMENTATION_ROADMAP.md)', 'prefix-');
  assert.ok(html.includes('id="prefix-example"'));
  assert.ok(html.includes('<table>'));
  assert.ok(html.includes('&lt;div&gt;'));
  assert.ok(html.includes('#library/IMPLEMENTATION_ROADMAP'));
});
test('all supplied documents render without dropping their last section', () => {
  for (const doc of DOCUMENTS) {
    const html = renderMarkdown(doc.markdown);
    assert.ok(html.includes(doc.sections.at(-1).title));
    for (const section of doc.sections) assert.ok(html.includes(`id="${section.slug}"`), `Search section must resolve to rendered heading: ${section.title}`);
    assert.ok(!html.includes('<script'));
  }
});
test('illustrative admission never directly accepts a source-backed proposal', () => {
  assert.equal(assessMemory({evidence:true}).outcome, 'review');
});
test('illustrative admission respects mixed-source visibility', () => {
  const example = { evidence:true, restricted:true };
  assert.equal(assessMemory(example,{identity:'bob'}).outcome,'deny');
  assert.equal(assessMemory(example,{identity:'alice'}).outcome,'review');
});
test('illustrative safety gates are not overridden by usefulness', () => {
  assert.equal(assessMemory({evidence:true,secret:true}).outcome,'quarantine');
  assert.equal(assessMemory({evidence:true,injection:true}).outcome,'quarantine');
});
test('illustrative freshness and evidence quality remain independent', () => {
  assert.equal(assessMemory({evidence:true},{stale:true}).outcome,'revalidate');
  assert.equal(assessMemory({evidence:false}).outcome,'draft');
  assert.equal(assessMemory({transient:true}).outcome,'drop');
  assert.equal(assessMemory({duplicate:true,evidence:true}).outcome,'deduplicate');
});
