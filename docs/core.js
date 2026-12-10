/* Generic exact continuous/step compensation engine. No company-specific rates. */
const CP44=(()=>{
const U=1000000n;
function dec(x){const s=String(x).trim().replace(',','.');if(!/^\d{1,9}(?:\.\d{1,6})?$/.test(s))throw Error('Invalid decimal');const [a,b='']=s.split('.');return BigInt(a)*U+BigInt(b.padEnd(6,'0'));}
function count(x){if(!Number.isSafeInteger(x)||x<0)throw Error('Invalid count');return BigInt(x);}
function round(n,d){return (2n*n+d)/(2n*d);}
function scale(raw){if(!raw||!['linear','step'].includes(raw.mode)||!['cap','extend','unknown'].includes(raw.above)||!Array.isArray(raw.points)||raw.points.length<2||raw.points.length>100)throw Error('Invalid scale');const points=raw.points.map(p=>({x:dec(p.score),y:dec(p.rub)}));if(points.some((p,i)=>p.y%U||i&&(p.x<=points[i-1].x||p.y<points[i-1].y)))throw Error('Invalid scale points');if(raw.above==='extend'&&raw.mode!=='linear')throw Error('Invalid extension');const below=raw.below==null?null:dec(raw.below);if(below!==null&&(below%U||below>points[0].y))throw Error('Invalid below value');return {mode:raw.mode,above:raw.above,below,points};}
function score(n,d){return d>0n?{n,d}:null;}
function conversion(o,s,plan){return score(count(s)*10000n*U,count(o)*dec(plan));}
function attainment(v,plan){return score(count(v)*100n,count(plan));}
function evaluate(k,v){if(!v)return null;const {n,d}=v,x=n*U,ps=k.points;let i=ps.findIndex(p=>x<p.x*d)-1;if(x<ps[0].x*d)return k.below==null?null:Number(k.below/U);if(x>=ps.at(-1).x*d){if(x===ps.at(-1).x*d||k.above==='cap')return Number(ps.at(-1).y/U);if(k.above==='unknown')return null;i=ps.length-2;}const a=ps[i],b=ps[i+1];if(k.mode==='step')return Number(a.y/U);const den=(b.x-a.x)*d;const amount=round(a.y*den+(b.y-a.y)*(x-a.x*d),den*U);if(amount>BigInt(Number.MAX_SAFE_INTEGER))throw Error('Unsafe payout');return Number(amount);}
function next(k,v,increment){const a=evaluate(k,v),b=evaluate(k,increment);return a==null||b==null?null:b-a;}
function required(k,v,den,unit){if(!v||den<=0n||unit<=0n)return null;const t=k.points.find(p=>v.n*U<p.x*v.d);if(!t)return null;const q=t.x*den,base=U*unit;return {score:Number(t.x)/Number(U),count:Number((q+base-1n)/base)};}
return {U,dec,count,scale,score,conversion,attainment,evaluate,next,required};
})();
if(typeof module!=='undefined')module.exports=CP44;
