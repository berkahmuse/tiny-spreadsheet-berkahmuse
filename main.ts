import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D0={e:'#DIV/0!'},V={e:'#VALUE!'},Rf={e:'#REF!'},Nm={e:'#NAME?'},Na={e:'#N/A'},Nu={e:'#NUM!'},Ci={e:'#CIRC!'};
const e=v=>typeof v?.e=='string';
const T0=Date.UTC(1899,11,30);
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const ts=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))ts.push(m);
const op=v=>ts[i]?.[5]==v,bi=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
const pr=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(at);return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'||w=='FALSE'?['l',w[0]=='T']:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['c',w,a]}
const y=cm();i++;return y}
const un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cm=bi(bi(bi(bi(bi(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cm()}
function W(text){const cells=new Map();
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),f=s[0]=='=',x={ref,c,r,f,v:f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s};
if(f)x.a=P(s.slice(1));cells.set(x.r*32+x.c,x)}
const F=[...cells.values()].filter(x=>x.f);
const nm=(n,o=[])=>{const k=n[0];if(k=='g'){for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else for(const m of k=='b'?[n[2],n[3]]:k=='c'?n[2]:k=='u'?[n[2]]:k=='p'?[n[1]]:[])nm(m,o);return o};
const circ=new Set();
for(const q of F){const sn=new Set();const d=v=>{for(const w of nm(v.a)){if(w===q)return 1;if(!sn.has(w)&&sn.add(w)&&d(w))return 1}return 0};d(q)&&circ.add(q)}
const fin=x=>isFinite(x)?x:Nu;
const cv=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.f||circ.has(x))return x.f?Ci:x.v;if(x.v===undefined)x.v=ev(x.a);return x.v};
const NT=/^ *([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?) *(%)? *$/;
const tn=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=>m===null?V:Number(m[1])/(m[2]?100:1))(NT.exec(v));
const tt=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);return x!==y?x<y?-1:1:x==1?a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0:a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nb=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?co(q):[tn(ev(n))]){if(e(v))return v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){if(l[k]===null||v===null||e(l[k])||e(v)||rk(l[k])!==rk(v))continue;const o=od(l[k],v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f};
const wh=v=>e(v)?v:Math.trunc(v),ri=x=>wh(tn(ev(x))),ct=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f)=>{const x=nb(a);return e(x)?x:f(x)};const sm=a=>a.reduce((s,y)=>s+y,0);
const ex=(a,h)=>ag(a,x=>{let m=x[0]??0;for(const y of x)if(h?y>m:y<m)m=y;return m});
const FN={SUM:a=>ag(a,x=>fin(sm(x))),AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D0),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const q of a){const r=rc(q);for(const v of r?co(r):[ev(q)])if(typeof v=='number')n++;else if(!r&&(typeof v=='boolean'||typeof v=='string'&&!e(tn(v))))n++}return n},
IF:a=>{if(!ct(a,2,3))return V;const c=tb(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return Na;const q=rc(a[1]);if(!q)return V;
const col=ri(a[2]);if(e(col))return col;const ap=a.length<4||tb(ev(a[3]));if(e(ap))return ap;if(col<1||col>q[3]-q[1]+1)return col<1?V:Rf;
const k=lk(v,co([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?Na:cv(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(!ct(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let row=ri(a[1]);if(e(row))return row;let col=1;
if(a.length==3){col=ri(a[2]);if(e(col))return col}else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}
if(row<1||col<1||row>q[4]-q[2]+1||col>q[3]-q[1]+1)return row<1||col<1?V:Rf;return cv(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(!ct(a,2,3))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return Na;const q=rc(a[1]);if(!q)return V;
let t=a.length==3?ri(a[2]):1;if(e(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return Na;const k=lk(v,co(q),t);return k<0?Na:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)]){if(e(v))return v;s+=tt(v)}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return V;const t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return V;const p=a.map(ri);if(p.some(e))return p.find(e);
if(p[0]<1900||p[0]>9999)return Nu;const mo=p[0]*12+p[1]-1,yy=mo/12|0,s=(Date.UTC(yy,mo-yy*12,1)-T0)/864e5+p[2]-1;return s<61||s>2958465?Nu:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!ct(a,1,2))return V;const t=tt(ev(a[0]));if(e(t))return t;const n=a.length==2?ri(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(!ct(a,1,1))return V;let n=tn(ev(a[0]));if(e(n))return n;n-=n%1;if(n<61||n>2958465)return Nu;const g=new Date(T0+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]}
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[1]==n[3]&&n[2]==n[4]?cv(n[1],n[2]):V;
if(k=='m')return Nm;
if(k=='u'){const v=ev(n[2]);return n[1]=='+'?v:(x=>e(x)?x:-x||0)(tn(v))}
if(k=='p')return(x=>e(x)?x:x/100)(tn(ev(n[1])));
if(k=='c')return(FN[n[1]]||(_=>Nm))(n[2]);
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){
if(o=='&'){const s=tt(a),t=tt(b);return e(s)?s:e(t)?t:s+t}
if(o>'/'&&o!='^'){if(e(a)||e(b))return e(a)?a:b;const d=od(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=tn(a),y=tn(b);if(e(x))return x;if(e(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
if(o=='/')return y==0?D0:fin(x/y);
if(x==0&&y==0)return Nu;if(x==0&&y<0)return D0;const p=x**y;return p!=p?Nu:fin(p)}
const fm=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
return F.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+`/values.txt`,W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
