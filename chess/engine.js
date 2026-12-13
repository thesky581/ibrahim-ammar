// Small chess engine: legal move generation and alpha-beta search.
// Board: array of 64, index = row*8 + col, row 0 is rank 8.
(function(global){
const KN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const KG=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const DIAG=[[-1,-1],[-1,1],[1,-1],[1,1]],ORTH=[[-1,0],[1,0],[0,-1],[0,1]];
const VAL={P:100,N:320,B:330,R:500,Q:900,K:0};
const inb=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const colorOf=p=>p?(p===p.toUpperCase()?'w':'b'):null;
const other=t=>t==='w'?'b':'w';
const pc=(t,u)=>t==='w'?u:u.toLowerCase();

function initial(){
  const b=Array(64).fill('');
  const back='RNBQKBNR';
  for(let c=0;c<8;c++){b[c]=back[c].toLowerCase();b[8+c]='p';b[48+c]='P';b[56+c]=back[c]}
  return{b,turn:'w',castle:{K:true,Q:true,k:true,q:true},ep:-1,half:0,full:1};
}
function attacked(b,sq,by){
  const r=sq>>3,c=sq&7;
  const pr=by==='w'?r+1:r-1;
  for(const dc of[-1,1]){const cc=c+dc;if(inb(pr,cc)&&b[pr*8+cc]===pc(by,'P'))return true}
  for(const[dr,dc]of KN){const rr=r+dr,cc=c+dc;if(inb(rr,cc)&&b[rr*8+cc]===pc(by,'N'))return true}
  for(const[dr,dc]of KG){const rr=r+dr,cc=c+dc;if(inb(rr,cc)&&b[rr*8+cc]===pc(by,'K'))return true}
  const ray=(dirs,a,q)=>{for(const[dr,dc]of dirs){let rr=r+dr,cc=c+dc;while(inb(rr,cc)){const p=b[rr*8+cc];if(p){if(p===a||p===q)return true;break}rr+=dr;cc+=dc}}return false};
  return ray(DIAG,pc(by,'B'),pc(by,'Q'))||ray(ORTH,pc(by,'R'),pc(by,'Q'));
}
const kingSq=(b,t)=>b.indexOf(pc(t,'K'));
const inCheck=s=>attacked(s.b,kingSq(s.b,s.turn),other(s.turn));

function pseudo(s,capturesOnly){
  const b=s.b,t=s.turn,ms=[];
  const add=(from,to,extra)=>{ms.push(Object.assign({from,to},extra))};
  for(let i=0;i<64;i++){
    const p=b[i];if(!p||colorOf(p)!==t)continue;
    const r=i>>3,c=i&7,u=p.toUpperCase();
    if(u==='P'){
      const d=t==='w'?-1:1,start=t==='w'?6:1,last=t==='w'?0:7,r1=r+d;
      const push=(to)=>{if((to>>3)===last)for(const q of'QRBN')add(i,to,{promo:q});else add(i,to)};
      if(!capturesOnly&&inb(r1,c)&&!b[r1*8+c]){push(r1*8+c);if(r===start&&!b[(r+2*d)*8+c])add(i,(r+2*d)*8+c,{double:true})}
      for(const dc of[-1,1]){const cc=c+dc;if(!inb(r1,cc))continue;const to=r1*8+cc;
        if(b[to]&&colorOf(b[to])!==t)push(to);else if(to===s.ep)add(i,to,{ep:true})}
    }else if(u==='N'||u==='K'){
      for(const[dr,dc]of(u==='N'?KN:KG)){const rr=r+dr,cc=c+dc;if(!inb(rr,cc))continue;const to=rr*8+cc;
        if(!b[to]){if(!capturesOnly)add(i,to)}else if(colorOf(b[to])!==t)add(i,to)}
      if(u==='K'&&!capturesOnly){
        const o=other(t),home=t==='w'?60:4,ks=t==='w'?'K':'k',qs=t==='w'?'Q':'q';
        if(i===home&&s.castle[ks]&&!b[home+1]&&!b[home+2]&&b[home+3]===pc(t,'R')&&!attacked(b,home,o)&&!attacked(b,home+1,o)&&!attacked(b,home+2,o))add(i,home+2,{castle:ks});
        if(i===home&&s.castle[qs]&&!b[home-1]&&!b[home-2]&&!b[home-3]&&b[home-4]===pc(t,'R')&&!attacked(b,home,o)&&!attacked(b,home-1,o)&&!attacked(b,home-2,o))add(i,home-2,{castle:qs});
      }
    }else{
      const dirs=u==='B'?DIAG:u==='R'?ORTH:DIAG.concat(ORTH);
      for(const[dr,dc]of dirs){let rr=r+dr,cc=c+dc;while(inb(rr,cc)){const to=rr*8+cc;
        if(!b[to]){if(!capturesOnly)add(i,to)}else{if(colorOf(b[to])!==t)add(i,to);break}rr+=dr;cc+=dc}}
    }
  }
  return ms;
}
function make(s,m){
  const b=s.b.slice(),p=b[m.from],cap=b[m.to],t=s.turn;
  b[m.to]=m.promo?pc(t,m.promo):p;b[m.from]='';
  if(m.ep)b[m.to+(t==='w'?8:-8)]='';
  if(m.castle){const R={K:[63,61],Q:[56,59],k:[7,5],q:[0,3]}[m.castle];b[R[1]]=b[R[0]];b[R[0]]=''}
  const cs=Object.assign({},s.castle);
  if(p==='K'){cs.K=cs.Q=false}if(p==='k'){cs.k=cs.q=false}
  for(const[sq,k]of[[63,'K'],[56,'Q'],[7,'k'],[0,'q']])if(m.from===sq||m.to===sq)cs[k]=false;
  return{b,turn:other(t),castle:cs,ep:m.double?(m.from+m.to)/2:-1,
    half:(p.toUpperCase()==='P'||cap||m.ep)?0:s.half+1,full:s.full+(t==='b'?1:0),captured:m.ep?pc(other(t),'P'):cap};
}
function legal(s,capturesOnly){
  return pseudo(s,capturesOnly).filter(m=>{const n=make(s,m);return!attacked(n.b,kingSq(n.b,s.turn),n.turn)});
}
function insufficient(b){
  const left=b.filter(p=>p&&p.toUpperCase()!=='K');
  return left.length===0||(left.length===1&&'NB'.includes(left[0].toUpperCase()));
}
function status(s){
  const ms=legal(s);
  if(!ms.length)return inCheck(s)?'checkmate':'stalemate';
  if(s.half>=100)return'fifty';
  if(insufficient(s.b))return'material';
  return inCheck(s)?'check':'play';
}

// evaluation from the side to move
function evaluate(s){
  let score=0,mat=0;
  for(const p of s.b)if(p&&p.toUpperCase()!=='P')mat+=VAL[p.toUpperCase()];
  const endgame=mat<2600;
  for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;
    const u=p.toUpperCase(),w=colorOf(p)==='w',r=i>>3,c=i&7;
    const rr=w?r:7-r; // 0 = far side, 7 = own back rank
    const center=3.5-Math.max(Math.abs(r-3.5),Math.abs(c-3.5));
    let v=VAL[u];
    if(u==='P')v+=(6-rr)*(endgame?14:6)+((c===3||c===4)&&(rr===3||rr===4)?14:0);
    else if(u==='N')v+=center*12-(rr===7?10:0);
    else if(u==='B')v+=center*6-(rr===7?8:0);
    else if(u==='R')v+=(rr===1?18:0);
    else if(u==='Q')v+=center*3;
    else if(u==='K')v+=endgame?center*10:(rr===7?16:-24)+((c<=2||c>=6)?12:0);
    score+=w?v:-v}
  return s.turn==='w'?score:-score;
}
function order(s,ms){
  return ms.map(m=>{const cap=s.b[m.to];return[m,(cap?10*VAL[cap.toUpperCase()]-VAL[s.b[m.from].toUpperCase()]/10:0)+(m.promo==='Q'?800:0)]}).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
}
let nodes=0;
function quiesce(s,alpha,beta,d){
  nodes++;const stand=evaluate(s);
  if(stand>=beta)return beta;if(stand>alpha)alpha=stand;if(d===0)return alpha;
  for(const m of order(s,legal(s,true))){const v=-quiesce(make(s,m),-beta,-alpha,d-1);if(v>=beta)return beta;if(v>alpha)alpha=v}
  return alpha;
}
function negamax(s,depth,alpha,beta,ply){
  nodes++;
  const ms=legal(s);
  if(!ms.length)return inCheck(s)?-100000+ply:0;
  if(s.half>=100||insufficient(s.b))return 0;
  if(depth===0)return quiesce(s,alpha,beta,4);
  for(const m of order(s,ms)){const v=-negamax(make(s,m),depth-1,-beta,-alpha,ply+1);if(v>=beta)return beta;if(v>alpha)alpha=v}
  return alpha;
}
function best(s,level){
  const depth={easy:1,medium:2,hard:4}[level]||2,noise={easy:90,medium:18,hard:4}[level]||0;
  nodes=0;let top=-Infinity,choice=null;
  for(const m of order(s,legal(s))){
    const v=-negamax(make(s,m),depth-1,-Infinity,-top+noise,1)+Math.random()*noise;
    if(v>top){top=v;choice=m}
  }
  return choice;
}
const files='abcdefgh';
const sqName=i=>files[i&7]+(8-(i>>3));
function san(s,m){
  const p=s.b[m.from].toUpperCase();let out;
  if(m.castle)out=(m.castle.toUpperCase()==='K')?'O-O':'O-O-O';
  else{
    const cap=s.b[m.to]||m.ep;
    if(p==='P')out=(cap?files[m.from&7]+'x':'')+sqName(m.to)+(m.promo?'='+m.promo:'');
    else{
      const twins=legal(s).filter(o=>o.to===m.to&&o.from!==m.from&&s.b[o.from]===s.b[m.from]);
      let dis='';if(twins.length)dis=twins.some(o=>(o.from&7)===(m.from&7))?String(8-(m.from>>3)):files[m.from&7];
      out=p+dis+(cap?'x':'')+sqName(m.to);
    }
  }
  const n=make(s,m),st=status(n);
  return out+(st==='checkmate'?'#':inCheck(n)?'+':'');
}
global.Chess={initial,legal,make,status,inCheck,best,san,sqName,colorOf,kingSq};
})(window);
