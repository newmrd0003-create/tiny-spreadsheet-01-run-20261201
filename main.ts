import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*$/,TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|([<>]=|<>|[-+*/^&=<>%(),]))/y;
const[V,D,R,N,M,U,C]='#VALUE!|#DIV/0!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|').map(e=>({e}));
const E=v=>v&&typeof v=='object'&&!Array.isArray(v),nn=v=>typeof v=='number',ns=v=>typeof v=='string',nb=v=>typeof v=='boolean';
const t=Math.trunc,fin=x=>isFinite(x)?x:U,wh=v=>E(v)?v:t(v),W=a=>wh(TN(ev(a)));
const TN=v=>nn(v)?v:v==null?0:E(v)?v:nb(v)?v?1:0:NR.test(v)?+v:V;
const TT=v=>ns(v)?v:v==null?'':E(v)?v:nb(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const TB=v=>nb(v)?v:E(v)?v:v==null?false:nn(v)?v!=0:(v=v.toUpperCase())=='TRUE'||v=='FALSE'?v=='TRUE':V;
const rk=v=>nn(v)?0:ns(v)?1:2;
const ord=(a,b)=>{a=a??(nn(b)?0:ns(b)?'':!1);b=b??(nn(a)?0:ns(a)?'':!1);const x=rk(a),y=rk(b);return x-y||(x==1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:Math.sign(a-b))};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(o*(t||1)<=0)f=k;else break}return f};
const tok=s=>{const o=[];let a=0;while(a<s.length){TK.lastIndex=a;const m=TK.exec(s);if(!m)break;a=TK.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o};
const cl=s=>[s.charCodeAt()-64,+s.slice(1)];
let T,J;
const isO=v=>T[J]?.[0]==4&&T[J][1]==v;
const bin=(n,o)=>()=>{let a=n();while(T[J]?.[0]==4&&o.includes(T[J][1]))a=['b',T[J++][1],a,n()];return a};
const pr=()=>{const x=T[J++];if(x[0]<2)return['l',x[1]];if(x[0]==2){const s=x[1].split(':'),a=cl(s[0]),b=cl(s[1]||s[0]);return s[1]?['g',a[0],a[1],b[0],b[1]]:['r',a[0],a[1]]}if(x[0]==3){const y=x[1];if(!isO('('))return y=='TRUE'||y=='FALSE'?['l',y=='TRUE']:['n',y];J++;const A=[];while(!isO(')')){A.push(cm());if(isO(','))J++;else break}J++;return['f',y,A]}const e=cm();return J++,e};
const un=()=>isO('-')||isO('+')?['u',T[J++][1],un()]:pr();
const pc=()=>{let a=un();while(isO('%')){J++;a=['u','%',a]}return a};
const cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
const pf=s=>(T=tok(s),J=0,cm());
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const[,a,b,c,d]=q,o=[];for(let r=b;r<=d;r++)for(let e=a;e<=c;e++)o.push(val(e,r));return o};
const nums=A=>{let o=[];for(const a of A){const q=rc(a);o.push(...q?co(q):[TN(ev(a))])}const z=o.find(E);return z??o.filter(nn)};
const ex=(A,h)=>{const x=nums(A);if(x.e)return x;let m=x[0]??0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const side=(A,L)=>{if(A.length<1||A.length>2)return V;const t=TT(ev(A[0]));if(E(t))return t;const n=A[1]?W(A[1]):1;if(E(n))return n;if(n<0)return V;return L?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(A,k)=>{if(A.length!=1)return V;let n=W(A[0]);if(E(n))return n;n=t(n);if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return+d.toJSON().slice(0,10).split('-')[k]};
const F={
SUM:A=>{const x=nums(A);return x.e?x:fin(x.reduce((s,y)=>s+y,0))},
AVERAGE:A=>{const x=nums(A);return x.e?x:x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D},
MIN:A=>ex(A,0),MAX:A=>ex(A,1),
COUNT:A=>{let n=0;for(const a of A){const q=rc(a);if(q){for(const v of co(q))if(nn(v))n++}else{const v=ev(a);if(nn(v)||nb(v))n++;else if(ns(v)&&NR.test(v))n++}}return n},
IF:A=>{if(A.length<2||A[3])return V;const c=TB(ev(A[0]));if(E(c))return c;return c?ev(A[1]):A[2]?ev(A[2]):false},
VLOOKUP:A=>{if(A.length<3||A[4])return V;const v=ev(A[0]);if(E(v))return v;if(v==null)return M;const q=rc(A[1]);if(!q)return V;const c=W(A[2]);if(E(c))return c;const p=A[3]?TB(ev(A[3])):true;if(E(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),+p);return k<0?M:val(q[1]+c-1,q[2]+k)},
INDEX:A=>{if(A.length<2||A[3])return V;const q=rc(A[0]);if(!q)return V;let r=W(A[1]);if(E(r))return r;let c=1;if(A[2]){c=W(A[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return val(q[1]+c-1,q[2]+r-1)},
MATCH:A=>{if(A.length<2||A[3])return V;const v=ev(A[0]);if(E(v))return v;if(v==null)return M;const q=rc(A[1]);if(!q)return V;let t=1;if(A[2]){t=W(A[2]);if(E(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return M;const k=lk(v,co(q),t);return k<0?M:k+1},
CONCAT:A=>{let s='',t;for(const a of A){const q=rc(a);for(const v of q?co(q):[ev(a)])if(E(t=TT(v)))return t;else s+=t}return s},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN:A=>{if(A.length!=1)return V;const t=TT(ev(A[0]));return E(t)?t:t.length},
DATE:A=>{if(A.length!=3)return V;const p=A.map(W),z=p.find(E);if(z)return z;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)/864e5|0)+25569;return s<61||s>2958465?U:s},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
const ev=n=>{const k=n[0];if(k=='r')return val(n[1],n[2]);const m={l:n[1],g:V,n:N};if(k in m)return m[k];if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=TN(v);return E(x)?x:n[1]=='-'?-x:x/100}if(k=='f'){const f=F[n[1]];return f?f(n[2]):N}return bn(n[1],ev(n[2]),ev(n[3]))};
const bn=(o,a,b)=>{if(o=='&'){const s=TT(a),t=TT(b);if(E(s))return s;if(E(t))return t;return s+t}if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(E(a))return a;if(E(b))return b;const r=ord(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=TN(a),y=TN(b);if(E(x))return x;if(E(y))return y;if(o!='^'&&o!='/')return fin(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?D:fin(x/y);if(x==0)return y==0?U:y<0?D:0;const p=x**y;return p!=p?U:fin(p)};
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fv=v=>E(v)?v.e:nb(v)?v?'TRUE':'FALSE':ns(v)?JSON.stringify(v):v+'';
let cells,st=new Set;
const val=(c,r)=>{const x=cells.get(r<<5|c);if(!x)return null;if(!x.f||x.v!=null)return x.v;if(st.has(x))return C;st.add(x);return(x.v=ev(x.a)??0,st.delete(x),x.v)};
const wb=t=>{cells=new Map();const o=[];for(const line of t.split('\n')){if(!line)continue;const[f,s]=line.split('\t'),[c,r]=cl(f),k=r<<5|c;if(s[0]=='=')o.push([f,c,r]);cells.set(k,s[0]=='='?{f:1,a:pf(s.slice(1))}:{f:0,v:cn(s)})}return o.map(([f,c,r])=>f+'\t'+fv(val(c,r))+'\n').join('')};
for(const id of a(I)){const p='/'+id;d(O+p,{recursive:!0});c(O+p+'/values.txt',wb(b(I+p+'/workbook.txt','utf8')))}
