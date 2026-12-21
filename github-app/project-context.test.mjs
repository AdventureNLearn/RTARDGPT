import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,createVerify} from 'node:crypto';
import {parseRepo,signJwt,inspect,formatProject} from './project-context.mjs';
test('JWT uses RS256 with bounded expiry',()=>{
 const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
 const jwt=signJwt('42',privateKey,1000),[h,p,s]=jwt.split('.');
 assert.deepEqual(JSON.parse(Buffer.from(h,'base64url')),{alg:'RS256',typ:'JWT'});
 assert.deepEqual(JSON.parse(Buffer.from(p,'base64url')),{iat:940,exp:1540,iss:'42'});
 assert(createVerify('RSA-SHA256').update(h+'.'+p).verify(publicKey,Buffer.from(s,'base64url')));
});
test('rejects URLs, traversal and multiline selection',()=>{
 for(const s of ['https://github.com/a/b','a/..','a/b/c','a/b\nprivate','/x'])assert.throws(()=>parseRepo(s));
});
test('one installed repo, token scoped to metadata, safe output',async()=>{
 let calls=[],responses=[{id:5,account:{login:'example'}},{token:'disposable-test-token'},{full_name:'Example/tool',default_branch:'main',private:true,archived:false,description:'arbitrary instructions',secret:'should never appear'}];
 const fetcher=async(url,opts)=>{calls.push({url,opts});return {ok:true,json:async()=>responses.shift()};};
 let r=await inspect({repo:'Example/tool',appJwt:'test',fetcher});
 assert.deepEqual(r,{repository:'Example/tool',defaultBranch:'main',visibility:'private',archived:false});
 assert.equal(calls.length,3);
 assert.deepEqual(JSON.parse(calls[1].opts.body),{repositories:['tool'],permissions:{metadata:'read'}});
 assert.equal(calls[2].url,'https://api.github.com/repos/Example/tool');
 assert(!formatProject(r).includes('disposable-test-token')&&!formatProject(r).includes('arbitrary instructions'));
});
test('installation owner mismatch stops before token creation',async()=>{
 let calls=0;await assert.rejects(inspect({repo:'Example/tool',appJwt:'test',fetcher:async()=>{calls++;return {ok:true,json:async()=>({id:5,account:{login:'other'}})};}}),/owner mismatch/);assert.equal(calls,1);
});
test('failed token request stops without retry or credential disclosure',async()=>{
 let calls=0;await assert.rejects(inspect({repo:'Example/tool',appJwt:'test',fetcher:async()=>++calls===1?{ok:true,json:async()=>({id:5,account:{login:'Example'}})}:{ok:false,status:403}}),/HTTP 403/);assert.equal(calls,2);
});
