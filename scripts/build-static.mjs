import { mkdir, copyFile, writeFile, readdir, lstat } from 'node:fs/promises';
import { resolve, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const output=resolve(root,'dist');
const files=['index.html','styles.css','app.js','lib.js','content.js','build-plan.js','build-view.js','favicon.svg',
  'docs/SHARED_ENGINEERING_MEMORY_SPEC.md','docs/IMPLEMENTATION_ROADMAP.md','docs/CODEX_START_HERE.md','docs/BUILD_PLAN.md'];
const allowed=new Set([...files,'.nojekyll']);
await mkdir(output,{recursive:true});
for(const name of files){
  const source=resolve(root,name),target=resolve(output,name);
  const info=await lstat(source);
  if(!info.isFile()||info.isSymbolicLink())throw new Error(`Refusing non-regular source: ${name}`);
  await mkdir(resolve(target,'..'),{recursive:true});
  await copyFile(source,target);
}
await writeFile(join(output,'.nojekyll'),'');
async function verify(directory){
  for(const entry of await readdir(directory,{withFileTypes:true})){
    const path=join(directory,entry.name);
    if(entry.isSymbolicLink())throw new Error('Static output contains a symlink.');
    if(entry.isDirectory())await verify(path);
    else if(!allowed.has(relative(output,path).replaceAll('\\','/')))throw new Error('Unexpected static output; publication aborted.');
  }
}
await verify(output);
console.log(`Prepared ${allowed.size} allowlisted public files in dist/. No backend, credentials, or Git metadata included.`);
