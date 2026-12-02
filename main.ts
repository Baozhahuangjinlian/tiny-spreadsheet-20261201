import fs from "node:fs";
const p=process.env,
I=p.MAKEFUN_INPUT_DIR||"/input",
O=p.MAKEFUN_OUTPUT_DIR||"/output";
const h=v=>v===+v,
i=v=>v+""===v,
j=v=>v===!!v;
const X=v=>v&&v.e,
F=x=>isFinite(x)?x:e4,
W=v=>v.e?v:Math.trunc(v),
A="TRUE",
C="FALSE",
e0={e:"#VALUE!"},
e1={e:"#DIV/0!"},
e2={e:"#N/A"},
e3={e:"#REF!"},
e4={e:"#NUM!"},
e5={e:"#NAME?"},
e6={e:"#CIRC!"};
const y=
/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
const N=v=>h(v)?v:v==null?0:X(v)?v:j(v)?v?1:0:
(m=>m?m[2]?m[1]/100:+m[1]:e0)(y.exec(v));
const G=n=>!n?"0":+n.toPrecision(15)+"";
const T=v=>i(v)?v:v==null?"":X(v)?v:j(v)?v?A:C:G(v);
const B=v=>j(v)?v:X(v)?v:v==null?false:h(v)?v!==0:
(u=>u==A||u==C?u==A:e0)(v.toUpperCase());
const R=v=>h(v)?0:i(v)?1:
2;
const Z=(a,b)=>{
a??=[0,"",false][R(b)];
b??=[0,"",false][R(a)];
const x=R(a),y2=R(b);
if(x!=y2)return x-y2;
if(x==1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{
let f=-1;
for(let k=0,x;x=l[k],k<l.length;k++){
if(x==null|X(x)|R(x)!=R(v))continue;
const o=Z(x,v);
if(o==0&t==0)return k;
if(t&(t>0?o<=0:o>=0))f=k;
else if(t)break}
return f};
const x=
/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=][=>]?|[-+*/^&=(),%]))/y;
const o=s=>{
const t=[];
let m,j=x.lastIndex=0;
for(;j<s.length&&(m=x.exec(s));){
j=x.lastIndex;
const[,a,b,c,d,f]=m;
t.push(a?[0,+a]:b?[0,b.slice(1,-1).replace(/""/g,'"')]:c?[1,c.replace(/\$/g,"")]:d?[2,d.toUpperCase()]:f)}
let i=0;
const q=(f,o)=>()=>{
let a=f();
for(;o.includes(t[i]);)a=[4,t[i++],a,f()];
return a};
const prim=()=>{
const x=t[i++];
if(!x)throw 0;
if(!Array.isArray(x)){
if(x!="(")throw 0;
const z=cmp();
if(t[i++]!==")")throw 0;
return z}
if(!x[0])return[0,x[1]];
if(x[0]==1){
const p=x[1].split(":").map(s=>[s.charCodeAt(0)&31,+s.slice(1)]);
if(p.length==1)return[2,...p[0],...p[0]];
const[a,b]=p;
return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[i]=="("){
i++;
const A=[];
for(;t[i]!=")";i+=t[i]==","?1:0)A.push(cmp());
if(t[i++]!==")")throw 0;
return[6,FN[x[1]],A]}
if(x[1]==A|x[1]==C)return[0,x[1]==A];
return[0,e5]};
const un=()=>t[i]=="-"?[5,t[i++],un()]:t[i]=="+"?(i++,un()):prim();
const pc=()=>{
let a=un();
for(;t[i]=="%";i++)a=[7,a];
return a};
const cmp=q(q(q(q(q(pc,"^"),"*/"),"+-"),"&"),"=<>|>=<=");
const tr=cmp();
if(i<t.length)throw 0;
return tr};
let M,
D2=0;
const g=(c,r)=>{
const x=M.get(r*32+c);
return!x?null:!x.a?x.v:x.y?e6:(x.v??=e(x.a)??0,x.v)};
const u=(a,l,h)=>a.length<l|
a.length>h;
const l=n=>n[0]==2?n.slice(1):
null;
const Q=q=>{
const o=[];
let r=q[1],c;
while(r<=q[3]){
c=q[0];
while(c<=q[2])o.push(g(c++,r));
r++}
return o};
const U=a=>{
const o=[];
let v;
for(const x of a){
const q=l(x);
if(q){
for(v of Q(q)){
if(X(v))return v;
if(h(v))o.push(v)}}
else{
v=N(e(x));
if(v.e)return v;
o.push(v)}}
return o};
const s=(a,d)=>{
const x=U(a);
if(x.e)return x;
if(d&!x.length)return e1;
let s=0;
x.forEach(v=>s+=v);
return F(d?s/x.length:s)};
const m=(a,w)=>{
const x=U(a);
if(x.e)return x;
return x.length?(w?Math.max(...x):Math.min(...x)):0};
const E=(a,l)=>{
if(u(a,1,2))return e0;
const t=T(e(a[0]));
if(t.e)return t;
const n=a.length==2?W(N(e(a[1]))):1;
if(n.e)return n;
if(n<0)return e0;
return l?t.slice(0,n):n==0?"":t.slice(-n)};
const D=(a,k)=>{
if(u(a,1,1))return e0;
let n=N(e(a[0]));
if(n.e)return n;
if((n=Math.floor(n))<61|n>2958465)return e4;
const z=new Date((n-25569)*864e5);
return z.toISOString().slice(0,10).split("-").map(x=>+x)[k]};
const S=(a,x,y)=>{
if(u(a,x,y))return e0;
const v=e(a[0]);
if(v==null)return e2;
if(v.e)return v;
const q=l(a[1]);
if(!q)return e0;
return[q,v]};
const FN={
SUM:a=>s(a,0),
AVERAGE:a=>s(a,1),
MIN:a=>m(a,0),
MAX:a=>m(a,1),
COUNT:a=>{
let n=0;
for(const x of a){
const q=l(x);
for(const v of q?Q(q):[e(x)])if(h(v))n++;else if(!q&(j(v)|i(v)&!N(v).e))n++}
return n},
IF:a=>{
if(u(a,2,3))return e0;
const c=B(e(a[0]));
if(c.e)return c;
return c?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{
const r=S(a,3,4);
if(r.e)return r;
const[q,v]=r;
const col=W(N(e(a[2])));
if(col.e)return col;
const ap=a.length==4?B(e(a[3])):true;
if(ap.e)return ap;
if(col<1|col>q[2]-q[0]+1)return col<1?e0:e3;
const k=L(v,Q([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)return e2;
return g(q[0]+col-1,q[1]+k)},
INDEX:a=>{
if(u(a,2,3))return e0;
const q=l(a[0]);
if(!q)return e0;
let row=W(N(e(a[1])));
if(row.e)return row;
let col=1;
if(a.length==3){
col=W(N(e(a[2])));
if(col.e)return col}
else if(q[1]==q[3]&q[2]>q[0]){
col=row;
row=1}
if(row<1|col<1|row>q[3]-q[1]+1|col>q[2]-q[0]+1)return row<1|col<1?e0:e3;
return g(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{
const r=S(a,2,3);
if(r.e)return r;
const[q,v]=r;
let t=1;
if(a.length==3){
t=W(N(e(a[2])));
if(t.e)return t;
t=Math.sign(t)}
if(q[1]!=q[3]&q[0]!=q[2])return e2;
const k=L(v,Q(q),t);
return k<0?e2:k+1},
CONCAT:a=>{
let s="";
for(const x of a){
const q=l(x);
for(let v of q?Q(q):[e(x)]){
v=T(v);
if(v.e)return v;
s+=v}}
return s},
LEFT:a=>E(a,1),
RIGHT:a=>E(a,0),
LEN:a=>{
if(u(a,1,1))return e0;
const t=T(e(a[0]));
return t.e?t:t.length},
DATE:a=>{
if(u(a,3,3))return e0;
const p=a.map(x=>W(N(e(x)))),
z=p.find(X);
if(z)return z;
const[y,m,d]=p;
if(y<1900|y>9999)return e4;
const s=Date.UTC(y,m-1,d)/864e5+25569;
return s<61|s>2958465|s!=s?e4:s},
YEAR:a=>D(a,0),
MONTH:a=>D(a,1),
DAY:a=>D(a,2)};
const e=n=>{
const k=n[0];
if(!k)return n[1];
if(k==2)return n[1]==n[3]&n[2]==n[4]?g(n[1],n[2]):e0;
if(k==5|k==7){
const x=N(e(n[k==7?1:2]));
return k==5?(x.e?x:-x||0):x.e?x:x/100}
if(k==6)return n[1]?n[1](n[2]):e5;
const o=n[1],a=e(n[2]),b=e(n[3]);
if(o=='&'){
const s=T(a),t=T(b);
return s.e?s:t.e?t:s+t}
if('=<>'.includes(o[0])){
if(X(a))return a;
if(X(b))return b;
const c=Z(a,b);
return eval('c'+(o=='='?'==':o=='<>'?'!=':o)+'0')}
const x=N(a);
if(x.e)return x;
const y=N(b);
if(y.e)return y;
if(o=='/')return y==0?e1:F(x/y);
if(o!='^')return F(eval(x+o+'('+y+')'));
if(!x&!y)return e4;
if(!x&y<0)return e1;
const p=x**y;
return p!=p?e4:F(p)};
const d=f=>{
const s=new Set(),
a2=(c,r)=>{
const x=M.get(r*32+c);
if(x&&x.a)s.add(x)},
w=n=>{
const k=n[0];
if(k==2){
let r=n[2],c;
while(r<=n[4]){
c=n[1];
while(c<=n[3])a2(c++,r);
r++}}
else if(k==4){
w(n[2]);
w(n[3])}
else if(k==6)n[2].forEach(w);
else if(k>4)w(n[k==7?1:2])};
w(f.a);
return s};
const K=c=>c[0]=="'"?c.slice(1):c==A?true:c==C?false:
 /^-?\d+(\.\d+)?$/.test(c)?+c:c;
const V=v=>X(v)?v.e:j(v)?(v?A:C):i(v)?JSON.stringify(v):""+v;
for(const id of fs.readdirSync(I).sort()){
const lines=fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n");
M=new Map();
const b=[];
for(const line of lines){
if(!line)continue;
const[ref,ct]=line.split("\t");
const c=ref.charCodeAt(0)&31,r=+ref.slice(1),f=ct[0]=="=";
const cell={c,r,ref};
f?cell.a=o(ct.slice(1)):cell.v=K(ct),f&&b.push(cell);
M.set(r*32+c,cell)}
for(const f of b){
D2++;
const st=[f];
while(st.length){
const x=st.pop();
if(x.z==D2){
if(x==f){
f.y=true;
break}
continue}
x.z=D2;
st.push(...d(x))}}
fs.mkdirSync(O+"/"+id,{recursive:true});
fs.writeFileSync(O+"/"+id+"/values.txt",b.map(x=>x.ref+"\t"+V(g(x.c,x.r))+"\n").join(""))}