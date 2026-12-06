"""Regenerate the browser bundle from the canonical Markdown in docs/."""
from pathlib import Path
import re
import json

ROOT = Path(__file__).resolve().parent.parent
META = [
    ('SHARED_ENGINEERING_MEMORY_SPEC', 'Product & technical specification', 'The complete blueprint', 'Product thesis, research, architecture, trust model, economics, and commercialization.'),
    ('IMPLEMENTATION_ROADMAP', 'Implementation roadmap', 'From idea to private pilot', 'Phase gates, engineering tickets, ownership, acceptance criteria, and risk management.'),
    ('CODEX_START_HERE', 'Codex kickoff brief', 'Begin building deliberately', 'A bounded first milestone, synthetic fixtures, and instructions for the next coding session.'),
]

def slugify(value):
    return re.sub(r'\s', '-', re.sub(r'[^\w\s-]', '', value.lower()))

documents=[]
for key,title,subtitle,description in META:
    text=(ROOT/'docs'/f'{key}.md').read_text(encoding='utf-8')
    headings=[]
    fenced=False
    for match in re.finditer(r'^(```.*|## .+)$', text, re.M):
        if match.group(0).startswith('```'):
            fenced=not fenced
        elif not fenced:
            headings.append(match)
    sections=[]
    for index,match in enumerate(headings):
        end=headings[index+1].start() if index+1<len(headings) else len(text)
        heading=match.group(0)[3:]
        sections.append({'title':heading, 'slug':slugify(heading), 'text':text[match.start():end]})
    documents.append({'id':key, 'title':title, 'subtitle':subtitle,'description':description,'markdown':text,'words':len(text.split()),'sections':sections})

spec=documents[0]['markdown']
sources=[]
for match in re.finditer(r'^\| (S\d\d) \| \[([^\]]+)\]\(([^)]+)\) \| ([^|]+)\|',spec,re.M):
    key,title,url,purpose=match.groups()
    category='Research' if any(word in title for word in ['MINJA','MemoryGraft','LongMemEval','Lost in the Middle']) else 'Security & standards' if any(word in title for word in ['OWASP','NIST','MCP Security','Row Security']) else 'Infrastructure' if any(word in title for word in ['pgvector','webhook','LangGraph','Backstage','context engineering']) else 'Products'
    sources.append({'id':key,'title':title,'url':url,'purpose':purpose.strip(),'category':category})

roadmap=documents[1]['markdown']
phase_details=[
 ('P0','Foundation','Requirements, threat model & fixtures','Weeks 1–2','Can we define useful tasks and test the trust boundaries?'),
 ('P1','Evidence','Evidence indexing & authorization','Weeks 3–4','Can we retrieve exact evidence without exposing restricted sources?'),
 ('P2','Curated memory','Shared memory & correction','Weeks 5–6','Does reviewed memory improve on evidence search alone?'),
 ('P3','Guardrails','Admission, revalidation & repair','Weeks 7–8','Can we contain poisoned knowledge and prove it stays removed?'),
 ('P4','Integration','Three-repository real workflow','Weeks 9–10','Does an actual coding client use this productively?'),
 ('P5','Team pilot','Twenty-repository internal pilot','Weeks 11–12','Is the service useful, maintainable, and economical?'),
 ('P6','Product readiness','Private commercialization validation','Weeks 13–16+','Can onboarding and outcomes support private commercial conversations?'),
]
phases=[]
matches=list(re.finditer(r'^### (P\d) — (.+)$',roadmap,re.M))
for index,match in enumerate(matches):
    segment=roadmap[match.start():matches[index+1].start() if index+1<len(matches) else roadmap.index('## 4.')]
    tasks=[]
    for task in re.finditer(r'^\| ([A-Z]\d\d) \| ([^|]+) \| ([^|]+) \|',segment,re.M):
        ticket,title,acceptance=task.groups()
        tasks.append({'id':ticket,'title':title.strip(),'acceptance':acceptance.strip()})
    key,label,title,timing,gate=phase_details[index]
    phases.append({'id':key,'label':label,'title':title,'timing':timing,'gate':gate,'tasks':tasks})

out='// Generated from docs/*.md. Run python scripts/sync-content.py after editing canonical documents.\n'
for name,value in [('DOCUMENTS',documents),('SOURCES',sources),('PHASES',phases)]:
    out+=f'export const {name} = '+json.dumps(value,ensure_ascii=False)+';\n'
(ROOT/'content.js').write_text(out,encoding='utf-8')
print(f'Bundled {len(documents)} documents, {len(sources)} sources, {sum(len(p["tasks"]) for p in phases)} tickets.')
