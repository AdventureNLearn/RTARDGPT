// Optional RTARDGPT GitHub App adapter. No dependencies or background service.
// The operator explicitly selects one installed repository. No repository content is read.
import { createSign } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const api = 'https://api.github.com';
export function parseRepo(value) {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}\/[a-zA-Z0-9._-]{1,100}$/.test(value)) throw Error('Use exactly owner/repository.');
  const [owner, repo] = value.split('/');
  if (repo === '.' || repo === '..') throw Error('Invalid repository.');
  return {owner,repo,full:owner+'/'+repo};
}
export function signJwt(appId, key, now=Math.floor(Date.now()/1000)) {
  if (!/^[0-9]+$/.test(appId)) throw Error('Set the numeric GitHub App ID.');
  const enc = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned=enc({alg:'RS256',typ:'JWT'})+'.'+enc({iat:now-60,exp:now+540,iss:appId});
  return unsigned+'.'+createSign('RSA-SHA256').update(unsigned).sign(key).toString('base64url');
}
export async function inspect({repo, appJwt, fetcher=fetch}) {
  const {owner,repo:name,full}=parseRepo(repo);
  const path='/repos/'+encodeURIComponent(owner)+'/'+encodeURIComponent(name);
  async function request(relative, bearer, body){
    const res=await fetcher(api+relative,{method:body?'POST':'GET',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+bearer,'X-GitHub-Api-Version':'2026-03-10',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(15000)});
    if(!res.ok)throw Error('GitHub request failed (HTTP '+res.status+'). Check the selected repository and app installation.');
    return await res.json();
  }
  const installation=await request(path+'/installation',appJwt);
  if(!Number.isSafeInteger(installation.id)||installation.id<1||installation.account?.login?.toLowerCase()!==owner.toLowerCase())throw Error('Installation owner mismatch.');
  const result=await request('/app/installations/'+installation.id+'/access_tokens',appJwt,{repositories:[name],permissions:{metadata:'read'}});
  if(typeof result.token!=='string'||!result.token)throw Error('No installation token returned.');
  const r=await request(path,result.token);
  if(r.full_name?.toLowerCase()!==full.toLowerCase())throw Error('Repository identity mismatch.');
  // A fixed output schema. Exclude descriptions, file contents, user data, secrets, and raw responses.
  return {repository:r.full_name,defaultBranch:typeof r.default_branch==='string'?r.default_branch:'unknown',visibility:r.private?'private':'public',archived:r.archived===true};
}
export function formatProject(r) {
  const safe = v => String(v).replace(/[\r\n\u0000-\u001f]/g,' ').slice(0,220);
  return '# My project\n\n- Repository — '+safe(r.repository)+'\n- Default branch — '+safe(r.defaultBranch)+'\n- Visibility — '+safe(r.visibility)+'\n- Archived — '+safe(r.archived)+'\n- Goal — [your choice]\n- Audience — [your choice]\n- Success condition — [observable result]\n- Boundaries — [your choice]\n\n## First useful action\nChoose one small deliverable. Check the result. No change to GitHub is implied.\n';
}
async function cli() {
  const [repo,...rest]=process.argv.slice(2);
  if(!repo||rest.length)throw Error('Usage: node project-context.mjs owner/repository');
  parseRepo(repo);
  const id=process.env.RTARDGPT_APP_ID;
  const keyPath=process.env.RTARDGPT_KEY_FILE;
  if(!id||!keyPath)throw Error('Set RTARDGPT_APP_ID and RTARDGPT_KEY_FILE to your own app ID and private key path.');
  const key=await readFile(keyPath);
  try {
    const jwt=signJwt(id,key);
    const result=await inspect({repo,appJwt:jwt});
    process.stdout.write(formatProject(result));
  } finally {key.fill(0);}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)cli().catch(e=>{console.error(e.message?.startsWith('GitHub request failed')||e.message?.startsWith('Usage')||e.message?.startsWith('Set ')||e.message?.startsWith('Use exactly')||e.message?.endsWith('mismatch.')?e.message:'Unable to prepare a project brief. Check the app credentials and repository selection.');process.exitCode=1;});
