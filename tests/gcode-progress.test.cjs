const {readFileSync}=require('node:fs');const {test}=require('node:test');const assert=require('node:assert/strict');
const html=readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');const E=new Function(html.match(/<script type="text\/plain" id="engine-src">([\s\S]*?)<\/script>/)[1]+'\nreturn Engine;')();
const p={bedX:256,bedY:256,zUp:15,zDown:10,fDraw:1200,fTravel:6000,fZ:1200,fLand:600,accel:800,home:true,pause:true,cut:false};
const paths=Array.from({length:120},(_,i)=>[{x:20,y:i+20},{x:220,y:i+20}]);
const rows=code=>[...code.matchAll(/^M73 P(\d+) R(\d+)$/gm)].map(x=>[+x[1],+x[2]]);
test('website estimate is reported and progresses monotonically without changing any movement',()=>{
const a=E.gcodeWrite(paths,p,'test','3.0'),b=E.gcodeWrite(paths,p,'test','3.0',5547),r=rows(b);assert.deepEqual(r[0],[0,92]);assert.deepEqual(r.at(-1),[100,0]);assert.match(b,/total estimated time: 1h 32m 27s/);assert.match(b,/M400 ; warten bis fertig\nM73 P100 R0\n$/);assert.ok(r.length>100);
for(let i=1;i<r.length;i++){assert.ok(r[i][0]>=r[i-1][0]);assert.ok(r[i][1]<=r[i-1][1]);}
const commands=s=>s.split('\n').filter(l=>l.trim()&&!l.startsWith(';')&&!l.startsWith('M73 '));assert.deepEqual(commands(a),commands(b));assert.doesNotMatch(E.gcodeHoming(p,'test','3.0'),/^M73 /m);
});
test('short jobs begin with one minute; no 100 percent or zero minutes until completion',()=>{const r=rows(E.gcodeWrite(paths.slice(0,1),p,'test','3.0',10));assert.deepEqual(r[0],[0,1]);assert.ok(r.slice(0,-1).every(x=>x[0]<100&&x[1]===1));assert.deepEqual(r.at(-1),[100,0]);});
