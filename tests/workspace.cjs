const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const raw=fs.readFileSync('docs/index.html'),html=raw.toString('utf8');
assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),'3cb80aee0b5fa1dc101c00041e9cee7eca0775497aa74d3b662593cff5c7ebf3','Only the audited public artifact may deploy');
assert.ok(html.includes("connect-src 'none'"));
assert.ok(!/<script\b[^>]*\bsrc\s*=|<iframe\b|<form\b|\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket)\s*\(/i.test(html));
for(const id of ['downloadHtml','files','cards','dayCards','c45Panel','p6Mode','p6Run','c45Calc','c45History'])assert.ok(html.includes('id="'+id+'"'),id);
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,4);
for(const [i,s] of scripts.entries())new vm.Script(s[1],{filename:'workspace-inline-'+i+'.js'});
for(const name of ['C45_WORKER_SOURCE','P6_WORKER_SOURCE']){const m=html.match(new RegExp('const '+name+'=("(?:\\\\.|[^"\\\\])*");'));assert.ok(m,name);new vm.Script(JSON.parse(m[1]),{filename:name+'.js'});}
console.log('PASS audited release SHA-256, standalone UI, CSP and script/worker syntax');
