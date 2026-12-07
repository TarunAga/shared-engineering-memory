// Committed status is shared by deployment. Personal checklist state is separate.
export function filterBuildTasks(plan, { query = '', status = 'all', phase = 'all' } = {}) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return plan.tasks.filter(task => (status === 'all' || task.status === status)
    && (phase === 'all' || task.phase === phase)
    && words.every(word => `${task.id} ${task.title} ${task.acceptance}`.toLowerCase().includes(word)));
}

export function renderBuildPlan(host, { plan, escape: e, download }) {
  const done = plan.tasks.filter(task => task.status === 'done').length;
  const nextPhase = plan.phases.find(phase => phase.id === plan.tasks.find(task => task.id === plan.nextTask)?.phase);
  host.innerHTML = `<div class="page-heading"><div><p class="eyebrow">THE SHARED BUILD TRACKER</p><h1>Small steps. Evidence at every gate.</h1><p class="page-description">From authorized evidence to reviewed knowledge, typed links and bounded dreaming.</p></div><a class="button button-secondary" href="docs/BUILD_PLAN.md" download>Download full .md plan</a></div>
    <div class="roadmap-summary"><div><span class="eyebrow">COMMITTED IMPLEMENTATION SNAPSHOT · ${e(plan.updatedAt)}</span><strong>${done}<span> / ${plan.tasks.length} fixture-scope tasks complete</span></strong><p>${e(plan.scope)}</p><p>Shared status changes with reviewed repository commits and deployment. Personal checkboxes do not change it.</p></div></div>
    <div class="build-next"><div><span class="eyebrow">NEXT IMPLEMENTATION SLICE</span><h2>${e(nextPhase?.title || 'Next milestone')}</h2><p>${e(plan.nextSummary || 'Inspect the next planned task.')} Start at ${e(plan.nextTask)}.</p></div><button class="button button-primary" id="build-next">Inspect next task</button></div>
    <div class="build-controls"><label>Find a task<input id="build-query" type="search" placeholder="Try lineage, deletion, MCP, D-018…"></label><label>Status<select id="build-status"><option value="all">All statuses</option><option value="planned">Planned</option><option value="done">Done in fixture scope</option></select></label><label>Milestone<select id="build-phase"><option value="all">All milestones</option>${plan.phases.map(phase=>`<option value="${e(phase.id)}">${e(phase.id)} · ${e(phase.title)}</option>`).join('')}</select></label></div>
    <div class="build-meta"><p id="build-count" role="status" aria-live="polite"></p><button class="text-button" id="build-reset">Clear filters</button><button class="text-button" id="build-export">Export all tasks</button><a href="#checklist">Original personal checklist</a></div>
    <div id="build-results" class="phase-list"></div>
    <div class="status-banner"><div><strong>Dreaming creates proposals, not automatic truth.</strong><span>Planned: a bounded worker proposes links with original citations. Source visibility, freshness and independent review still apply. Embeddings and dreaming are not implemented.</span></div></div>`;
  const query = host.querySelector('#build-query'), status = host.querySelector('#build-status'), phase = host.querySelector('#build-phase');
  const focusTask = id => {
    query.value = id; status.value = 'all'; phase.value = 'all'; draw();
    const task = host.querySelector('.build-task');
    if (task) { task.open = true; task.querySelector('summary')?.focus(); }
  };
  function draw() {
    const matches = filterBuildTasks(plan, { query: query.value, status: status.value, phase: phase.value });
    host.querySelector('#build-count').textContent = `${matches.length} of ${plan.tasks.length} tasks shown · ${plan.phases.length} milestones · ${plan.testCount} backend tests passed`;
    const output = host.querySelector('#build-results');
    output.innerHTML = matches.length ? plan.phases.map(milestone => {
      const tasks = matches.filter(task => task.phase === milestone.id);
      if (!tasks.length) return '';
      return `<details class="phase" ${query.value || phase.value !== 'all' || milestone.id === nextPhase?.id ? 'open' : ''}><summary><span class="phase-code">${e(milestone.id)}</span><div class="phase-summary-title"><span>BUILD MILESTONE</span><h2>${e(milestone.title)}</h2></div><span class="phase-count">${tasks.length} task${tasks.length === 1 ? '' : 's'}</span></summary><div class="phase-body"><div class="phase-gate"><div><strong>EXIT GATE</strong><p>${e(milestone.gate)}</p></div></div>${tasks.map(task => `<details class="build-task"><summary><span class="ticket-id">${e(task.id)}</span><strong>${e(task.title)}</strong><span class="build-status ${task.status === 'done' ? 'verified' : ''}">${task.status === 'done' ? 'Done · fixture' : 'Planned'}</span></summary><div class="build-task-body"><p><strong>Acceptance:</strong> ${e(task.acceptance)}</p><p><strong>Minimum prerequisites:</strong> ${task.dependsOn.length ? task.dependsOn.map(id=>`<button class="text-button" data-prerequisite="${e(id)}">${e(id)}</button>`).join(', ') : 'None'}</p>${task.status === 'done' ? `<p><a target="_blank" rel="noopener noreferrer" href="https://github.com/TarunAga/shared-engineering-memory-platform/blob/${e(plan.platformCommit)}/${e(task.evidence)}">Implementation evidence ↗ (private repository)</a></p>` : '<p>Not implemented. Completion requires code or a concrete decision and its specified verification.</p>'}</div></details>`).join('')}</div></details>`;
    }).join('') : '<div class="search-empty">No matching tasks. Clear a filter or try another word.</div>';
    output.querySelectorAll('[data-prerequisite]').forEach(button=>button.addEventListener('click',()=>focusTask(button.dataset.prerequisite)));
  }
  query.addEventListener('input', draw); status.addEventListener('change', draw); phase.addEventListener('change', draw);
  host.querySelector('#build-next').addEventListener('click',()=>focusTask(plan.nextTask));
  host.querySelector('#build-reset').addEventListener('click',()=>{query.value='';status.value='all';phase.value='all';draw();query.focus();});
  host.querySelector('#build-export').addEventListener('click',()=>download('common-build-plan.json',JSON.stringify(plan,null,2),'application/json'));
  draw();
}
