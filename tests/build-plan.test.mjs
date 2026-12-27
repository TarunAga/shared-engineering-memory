import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { BUILD_PLAN } from '../build-plan.js';
import { filterBuildTasks } from '../build-view.js';

test('granular tracker has unique tasks, valid prerequisites and an acyclic dependency graph',()=>{
  const tasks=new Map(BUILD_PLAN.tasks.map(task=>[task.id,task]));
  assert.equal(tasks.size,184); assert.equal(BUILD_PLAN.phases.length,11);
  assert.match(BUILD_PLAN.platformCommit,/^[a-f0-9]{40}$/);
  const phases=new Set(BUILD_PLAN.phases.map(phase=>phase.id));
  const visited=new Set(), active=new Set();
  function visit(id) {
    assert.ok(tasks.has(id),`Unknown dependency ${id}`);
    assert.ok(!active.has(id),`Dependency cycle at ${id}`);
    if(visited.has(id))return;
    active.add(id); tasks.get(id).dependsOn.forEach(visit); active.delete(id); visited.add(id);
  }
  for(const task of tasks.values()) {
    assert.ok(phases.has(task.phase)); assert.ok(task.acceptance.length>20);
    assert.ok(['done','planned'].includes(task.status));
    if(task.status==='done'){ assert.ok(task.evidence.length>0); assert.ok(task.dependsOn.every(id=>tasks.get(id)?.status==='done')); }
    visit(task.id);
  }
  assert.equal(tasks.get(BUILD_PLAN.nextTask).status,'planned');
  assert.equal(tasks.get('E-016').status,'done');
  assert.ok(tasks.get('E-016').dependsOn.includes('L-015'));
  assert.ok(tasks.get('D-027').dependsOn.includes('E-015'));
  assert.ok(!tasks.get('D-001').dependsOn.includes('E-015'));
});

test('search and status filters do not confuse personal progress with shared completion',()=>{
  assert.equal(filterBuildTasks(BUILD_PLAN,{status:'done'}).length,147);
  assert.equal(filterBuildTasks(BUILD_PLAN,{status:'planned'}).length,37);
  assert.equal(filterBuildTasks(BUILD_PLAN,{query:'D-018'})[0].title,'No authority escalation');
  assert.equal(filterBuildTasks(BUILD_PLAN,{phase:'D',status:'done'}).length,5);
  assert.ok(filterBuildTasks(BUILD_PLAN,{query:'original citations'}).length>0);
  assert.equal(filterBuildTasks(BUILD_PLAN,{query:'no_such_task_at_all'}).length,0);
});

test('downloadable plan contains every task and privacy/review boundaries',async()=>{
  const text=await readFile(new URL('../docs/BUILD_PLAN.md',import.meta.url),'utf8');
  for(const task of BUILD_PLAN.tasks)assert.ok(text.includes(`| ${task.id} | ${task.status} |`));
  assert.match(text,/does \*\*not\*\* prove a claim is true/);
  assert.match(text,/independent review/);
  assert.match(text,/Live hybrid serving, graph-backed client search, real source ingestion and deployed dreaming remain planned/);
});
