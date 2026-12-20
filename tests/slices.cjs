const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('docs/index.html','utf8'),lines=html.split('\n');
const take=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
const ids={};
class Element{
 constructor(){this.parentElement={};this.children=[];this.value='';this.style={setProperty(){}};this.classList={add(){},remove(){}}}
 append(...nodes){this.children.push(...nodes)}
 after(){} closest(){return new Element()} scrollIntoView(){}
 replaceChildren(...nodes){this.children=nodes}
 get firstChild(){return this.children[0]}
}
const g=id=>ids[id]??=new Element();
const ctx={document:{getElementById:g,createElement:()=>new Element(),head:new Element(),body:new Element()},source:'ДЕМО',orgScope:'leo',render(){},names(){},paintOrg(){},syncNames:()=>ctx.names(),window:{homeRule:()=>({plan:null})},p6Run:0,p6Worker:null,p6Ready:null,p6SetBusy(){},rollback:null,undo:new Element(),say(){},orgAssignments:new Map()};
vm.createContext(ctx);
vm.runInContext([...[19,20,21,24,25,56,195,205,206,218,219,223,224,1117,1120,1121,1122,1129].map(n=>lines[n-1]),take('function pivotRead(sheets)','const status=document.createElement'),take('function infer9(','const originalMapping=showMapping;')].join('\n'),ctx);
const read=rows=>ctx.pivotRead([{rows}]);
const head=['Названия строк','01.02.03 Calendar Date','Средний CR за месяц','Созданные rolling_28','Отгруженные rolling_28'];
const make=n=>[head,...Array.from({length:n},(_,i)=>['Тест '+i,'2025-01-31',.5,100,50])];
const values=()=>g('r8Facts').children.map(x=>x.children[1].textContent);
ctx.showPivot(read(make(9)),'31.01.xlsx');assert.equal(ctx.names().length,9);assert.equal(values()[1],'900');
g('manager').value='Тест 1';ctx.render();assert.equal(values()[1],'100');
ctx.showPivot(read(make(3)),'31.01.xlsx');assert.equal(values()[1],'300');assert.equal(g('manager').value,'');
ctx.leave();assert.equal(ctx.source,'ДЕМО');
console.log('PASS home cards, selection, new file and restore (DOM stub)');
