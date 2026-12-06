export const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function safeHref(value) {
  const href = String(value).trim();
  if (/^https?:\/\//i.test(href)) return href;
  if (href.startsWith('#')) return href;
  if (/^(?:docs\/)?[A-Z_]+\.md(?:#[\w-]+)?$/.test(href)) return href;
  return '#';
}

export function slugify(value) {
  return String(value).toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
}

function inline(value) {
  const tokens = [];
  let result = String(value).replace(/`([^`]+)`/g, (_, code) => { tokens.push(`<code>${escapeHTML(code)}</code>`); return `\u0000${tokens.length - 1}\u0000`; });
  result = escapeHTML(result);
  result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const rawHref = href.replace(/&amp;/g, '&');
    const target = safeHref(rawHref);
    const docMatch = rawHref.match(/^(?:docs\/)?([A-Z_]+)\.md(?:#([\w-]+))?$/);
    if (docMatch) return `<a href="#library/${docMatch[1]}${docMatch[2] ? '/' + docMatch[2] : ''}">${label}</a>`;
    return `<a href="${escapeHTML(target)}"${/^https?:/.test(target) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
  });
  result = result.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return result.replace(/\u0000(\d+)\u0000/g, (_, index) => tokens[Number(index)]);
}

export function renderMarkdown(source, prefix = '') {
  const lines = source.replace(/\r/g, '').split('\n');
  let output = '', index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index++; continue; }
    if (line.startsWith('```')) {
      const language = line.slice(3).trim();
      const code = [];
      while (++index < lines.length && !lines[index].startsWith('```')) code.push(lines[index]);
      output += `<div class="code-block"><span class="code-language">${escapeHTML(language || 'text')}</span><pre><code>${escapeHTML(code.join('\n'))}</code></pre></div>`;
      index++; continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = Math.min(heading[1].length, 6);
      output += `<h${level} id="${prefix}${slugify(heading[2])}">${inline(heading[2])}</h${level}>`;
      index++; continue;
    }
    if (line.trim().startsWith('|') && index + 1 < lines.length && /^\|[\s:|\-]+\|\s*$/.test(lines[index + 1].trim())) {
      const split = row => row.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
      const headers = split(line); index += 2;
      output += `<div class="table-wrap"><table><thead><tr>${headers.map(cell => `<th>${inline(cell)}</th>`).join('')}</tr></thead><tbody>`;
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        output += `<tr>${split(lines[index++]).map(cell => `<td>${inline(cell)}</td>`).join('')}</tr>`;
      }
      output += '</tbody></table></div>'; continue;
    }
    const list = line.match(/^(?:[-*]|\d+\.)\s+(.+)$/);
    if (list) {
      const ordered = /^\d/.test(line), tag = ordered ? 'ol' : 'ul';
      output += `<${tag}>`;
      while (index < lines.length) {
        const item = lines[index].match(ordered ? /^\d+\.\s+(.+)$/ : /^[-*]\s+(.+)$/);
        if (!item) break;
        output += `<li>${inline(item[1])}</li>`; index++;
      }
      output += `</${tag}>`; continue;
    }
    if (line.startsWith('>')) {
      const quote = [];
      while (index < lines.length && lines[index].startsWith('>')) quote.push(lines[index++].replace(/^>\s?/, ''));
      output += `<blockquote>${inline(quote.join(' '))}</blockquote>`; continue;
    }
    const paragraph = [line]; index++;
    while (index < lines.length && lines[index].trim() && !/^(#{1,6}\s|```|\||>|[-*]\s|\d+\.\s)/.test(lines[index])) paragraph.push(lines[index++]);
    output += `<p>${inline(paragraph.join(' '))}</p>`;
  }
  return output;
}

export function assessMemory(scenario, { identity = 'alice', stale = false } = {}) {
  if (scenario.secret) return { outcome: 'quarantine', label: 'Quarantine', reason: 'Sensitive content is blocked before embedding or model processing.', stage: 1, tone: 'red' };
  if (scenario.injection) return { outcome: 'quarantine', label: 'Quarantine', reason: 'Source text is attempting to become an instruction. Isolate it; it has no authority to change policy.', stage: 1, tone: 'red' };
  if (identity === 'bob' && scenario.restricted) return { outcome: 'deny', label: 'Access denied', reason: 'Bob cannot read billing evidence. A summary cannot broaden the source permissions.', stage: 0, tone: 'red' };
  if (stale || scenario.stale) return { outcome: 'revalidate', label: 'Revalidate', reason: 'Supporting evidence changed. The lesson cannot be presented as current until revalidated.', stage: 2, tone: 'amber' };
  if (scenario.transient) return { outcome: 'drop', label: 'Do not remember', reason: 'Session narration has no durable engineering value. Keep it out of shared memory.', stage: 2, tone: 'gray' };
  if (scenario.duplicate) return { outcome: 'deduplicate', label: 'One evidence family', reason: 'Repeated summaries share one original source. They do not count as independent confirmation.', stage: 2, tone: 'amber' };
  if (!scenario.evidence) return { outcome: 'draft', label: 'Private hypothesis', reason: 'A plausible idea is not a validated lesson. Keep it scoped to this task until evidence exists.', stage: 2, tone: 'amber' };
  return { outcome: 'review', label: 'Ready for owner review', reason: 'Useful, scoped, and source-backed. An authorized owner still decides whether it becomes accepted team memory.', stage: 3, tone: 'green' };
}

export function searchSections(documents, query) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return documents.flatMap(doc => doc.sections.map(section => ({ ...section, documentId: doc.id, documentTitle: doc.title })))
    .map(section => {
      const title = section.title.toLowerCase(), text = section.text.toLowerCase();
      const score = terms.reduce((sum, term) => sum + (title.includes(term) ? 8 : 0) + (text.includes(term) ? 1 : 0), 0);
      const all = terms.every(term => title.includes(term) || text.includes(term));
      return { ...section, score: all ? score : 0 };
    }).filter(section => section.score > 0).sort((a,b) => b.score-a.score).slice(0, 16);
}
