const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const raw=fs.readFileSync('docs/index.html'),html=raw.toString('utf8');
assert.equal(require('node:child_process').execFileSync('git',['hash-object','docs/index.html'],{encoding:'utf8'}).trim(),'ac1ac28d97a4ec50c669c1582666d5fd84985258','audited public blob');
assert.ok(html.includes("connect-src 'none'"));
assert.ok(!/<script\b[^>]*\bsrc\s*=|<iframe\b|<form\b|\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket)\s*\(/i.test(html));
for(const id of ['downloadHtml','files','cards','dayCards','c45Panel','p6Mode','p6Run','c45Calc','c45History'])assert.ok(html.includes('id="'+id+'"'),id);
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,6);
for(const [i,s] of scripts.entries())new vm.Script(s[1],{filename:'workspace-inline-'+i+'.js'});
for(const name of ['C45_WORKER_SOURCE','P6_WORKER_SOURCE']){const m=html.match(new RegExp('const '+name+'=("(?:\\\\.|[^"\\\\])*");'));assert.ok(m,name);new vm.Script(JSON.parse(m[1]),{filename:name+'.js'});}
for(const id of ['r48From','r48To','r48Export','r48PayCards','r48Plan'])assert.ok(html.includes('id="'+id+'"'),id);
assert.ok(!/window\.cp48Candidate\s*=/.test(html));
console.log('PASS audited release SHA-256, standalone UI, CSP and script/worker syntax');

const ctx=vm.createContext({});const core=new vm.Script(scripts.find(s=>s[1].includes('function cp050Core()'))[1].split('(function cp050UI')[0]+';cp050Core()').runInContext(ctx);const d=core.dn('2026-12-31'),ms=['A','B'],actual=core.rows(Array.from({length:28},(_,i)=>[core.ds(d-27+i),'A',100,80]),ms,d);assert.equal(core.sum(d-27,d,['A'],d,actual,new Map()).cr,80);assert.equal(core.sum(d-27,d,ms,d,actual,new Map()).cr,null);assert.equal(core.ds(d-27),'2026-12-04');assert.equal(core.ds(core.dn('2026-11-30')-27),'2026-11-03');assert.equal(core.ds(core.dn('2028-02-29')-27),'2028-02-02');assert.equal(core.ds(core.dn('2027-02-28')-27),'2027-02-01');const p=core.fill(new Map(),'A',d+1,d+3,d,100,90,false);assert.equal(p.n,3);assert.equal(core.sum(d+1,d+3,['A'],d,actual,p.next,true).cr,90);assert.equal(actual.size,28);assert.throws(()=>core.fill(new Map(),'A',d,d+1,d,100,90,false));assert.throws(()=>core.rows([['2026-12-01','A',1,2],['2026-12-01','A',1,2]],ms,d));assert.equal(core.sum(d-27,d,['A'],d,actual,p.next,true).cr,80);console.log('PASS CP050 rolling boundaries, missing data, separate plans and duplicate rejection');
