(function(){
const T=window.Tabur;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const VAR={steady:.3,normal:.6,wild:1};
const VAR_LABEL={steady:'Steady',normal:'Normal',wild:'Unpredictable'};
const COLORS=['#3346F0','#D97F00','#0E9C73','#8A4FD0','#D2433A','#1F8FB5']; // checked for colour-blind separation on white

const PRESETS={
  centre:{startHour:8,patience:40,arrivals:[35,60,70,65,45,50,40,25],stations:[
    {name:'Ticket and reception',servers:2,mean:1.2,var:'steady',cont:100,back:0,backTo:0},
    {name:'Typing',servers:6,mean:5,var:'normal',cont:100,back:0,backTo:0},
    {name:'Document check',servers:5,mean:3,var:'wild',cont:100,back:15,backTo:1},
    {name:'Payment',servers:3,mean:2,var:'steady',cont:100,back:0,backTo:0}]},
  clinic:{startHour:8,patience:60,arrivals:[12,20,24,22,15,18,16,10],stations:[
    {name:'Registration',servers:1,mean:2,var:'steady',cont:100,back:0,backTo:0},
    {name:'Triage nurse',servers:2,mean:4,var:'normal',cont:100,back:0,backTo:0},
    {name:'Doctor',servers:4,mean:12,var:'normal',cont:60,back:0,backTo:0},
    {name:'Pharmacy',servers:1,mean:4,var:'normal',cont:100,back:0,backTo:0}]},
  cafe:{startHour:7,patience:12,arrivals:[50,90,60,40,55,70],stations:[
    {name:'Order and pay',servers:2,mean:.8,var:'steady',cont:100,back:0,backTo:0},
    {name:'Barista',servers:2,mean:2,var:'normal',cont:100,back:0,backTo:0}]}
};
let S, presetKey='centre', res=null, prev=null, t=0, playing=false, lastFrame=0;
const clone=o=>JSON.parse(JSON.stringify(o));

function config(seed=42){
  const n=S.stations.length;
  return {openMinutes:S.arrivals.length*60,arrivals:S.arrivals.slice(),patience:S.patience>0?S.patience:null,seed,
    stations:S.stations.map((s,i)=>{
      const next=[];const back=i>0?s.back/100:0;
      if(back>0)next.push({to:s.backTo,p:back});
      if(i<n-1)next.push({to:i+1,p:(1-back)*s.cont/100});
      return {name:s.name||('Counter '+(i+1)),servers:s.servers,mean:Math.max(.1,s.mean),cv:VAR[s.var],next,robots:s.robots||0,robotSpeed:s.robotSpeed||1,robotShare:(s.robotShare??100)/100};
    })};
}
const clock=m=>{const total=S.startHour*60+Math.floor(m);return String(Math.floor(total/60)%24).padStart(2,'0')+':'+String(total%60).padStart(2,'0')};
const mins=x=>x<1?'<1 min':x<100?Math.round(x)+' min':Math.round(x/6)/10+' h';

/* ---------- setup table ---------- */
function renderSetup(){
  if($('rCounter')){const keep=$('rCounter').value;robotForm(true);if(keep&&+keep<S.stations.length)$('rCounter').value=keep}
  const peak=T.peakCheck(config());
  const n=S.stations.length;
  $('stations').innerHTML=S.stations.map((s,i)=>{
    const ld=peak[i].load,cls=ld>=1?'hot':ld>=.85?'warm':'cool';
    return `<tr>
      <td><span class="swatch" style="background:${COLORS[i]}"></span><input type="text" data-i="${i}" data-k="name" value="${esc(s.name)}" aria-label="Counter ${i+1} name"></td>
      <td><span class="stepper"><button data-i="${i}" data-step="-1" aria-label="One fewer staff at ${esc(s.name)}">−</button><output aria-live="polite">${s.servers}</output><button data-i="${i}" data-step="1" aria-label="One more staff at ${esc(s.name)}">+</button></span>${s.robots?`<span class="robot-tag">+ ${s.robots} ${s.robots===1?'robot':'robots'}<button data-unrobot="${i}" aria-label="Remove the robots at ${esc(s.name)}" title="Remove the robots">×</button></span>`:''}</td>
      <td><input type="number" min="0.1" max="240" step="0.1" data-i="${i}" data-k="mean" value="${s.mean}" aria-label="Minutes per customer at ${esc(s.name)}"></td>
      <td><select data-i="${i}" data-k="var" aria-label="How predictable ${esc(s.name)} is">${Object.keys(VAR).map(k=>`<option value="${k}" ${k===s.var?'selected':''}>${VAR_LABEL[k]}</option>`).join('')}</select></td>
      <td>${i<n-1?`<input type="number" min="0" max="100" step="5" data-i="${i}" data-k="cont" value="${s.cont}" aria-label="Percent who go on from ${esc(s.name)}"> %`:'<span style="color:var(--muted)">leave</span>'}</td>
      <td>${i>0?`<span class="back"><input type="number" min="0" max="90" step="5" data-i="${i}" data-k="back" value="${s.back}" aria-label="Percent sent back from ${esc(s.name)}"> % to <select data-i="${i}" data-k="backTo" aria-label="Where they are sent back to">${S.stations.slice(0,i).map((x,j)=>`<option value="${j}" ${j===s.backTo?'selected':''}>${esc(x.name)}</option>`).join('')}</select></span>`:'<span style="color:var(--muted)">none</span>'}</td>
      <td><span class="load ${cls}" title="${ld>=1?'More work than staff can handle at the busiest hour':'Staff can keep up at the busiest hour'}">${Math.round(ld*100)}%</span></td>
    </tr>`}).join('');
  $('stations').querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const s=S.stations[+b.dataset.i];s.servers=Math.max(s.robots?0:1,Math.min(60,s.servers+ +b.dataset.step));changed(true)});
  $('stations').querySelectorAll('[data-unrobot]').forEach(b=>b.onclick=()=>{const s=S.stations[+b.dataset.unrobot];s.robots=0;s.servers=Math.max(1,s.servers);changed(true)});
  $('stations').querySelectorAll('[data-k]').forEach(el=>el.oninput=el.onchange=()=>{
    const s=S.stations[+el.dataset.i],k=el.dataset.k;
    if(k==='name'){s.name=el.value;schedule();return}
    if(k==='var')s.var=el.value;else{const v=parseFloat(el.value);if(isNaN(v))return;s[k]=k==='backTo'?Math.round(v):Math.max(0,v)}
    schedule(k!=='mean'&&k!=='cont'&&k!=='back');
  });
}

/* ---------- arrivals editor ---------- */
let scaleMax=100,drag=null;
function renderArrivals(){
  const svg=$('arrivals'),W=svg.clientWidth||600,H=170,n=S.arrivals.length,pad=28,bw=(W-pad*2)/n;
  let h='';
  S.arrivals.forEach((v,i)=>{
    const bh=(H-46)*v/scaleMax,x=pad+i*bw+4,y=H-22-bh;
    h+=`<g tabindex="0" role="slider" aria-label="Customers from ${clock(i*60)} to ${clock(i*60+60)}" aria-valuemin="0" aria-valuemax="${scaleMax}" aria-valuenow="${v}" data-h="${i}">
      <rect class="bar" x="${x}" y="${y}" width="${bw-8}" height="${Math.max(bh,1)}" rx="3"></rect>
      <text class="v" x="${x+(bw-8)/2}" y="${y-5}" text-anchor="middle">${v}</text>
      <text x="${x+(bw-8)/2}" y="${H-6}" text-anchor="middle">${clock(i*60)}</text></g>`;
  });
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h;
  svg.querySelectorAll('g').forEach(g=>g.onkeydown=e=>{
    const i=+g.dataset.h,d={ArrowUp:5,ArrowRight:5,ArrowDown:-5,ArrowLeft:-5}[e.key];if(!d)return;e.preventDefault();
    S.arrivals[i]=Math.max(0,Math.min(scaleMax,S.arrivals[i]+d));renderArrivals();svg.querySelector(`[data-h="${i}"]`).focus();schedule();
  });
  $('perDay').value=S.arrivals.reduce((a,b)=>a+b,0);
}
function setFromPointer(e){
  const svg=$('arrivals'),r=svg.getBoundingClientRect(),W=r.width,H=170,n=S.arrivals.length,pad=28,bw=(W-pad*2)/n;
  const i=Math.floor((e.clientX-r.left-pad)/bw);if(i<0||i>=n)return;
  const y=(e.clientY-r.top)*(H/r.height);const v=Math.round(Math.max(0,Math.min(scaleMax,(H-22-y)/(H-46)*scaleMax)));
  if(S.arrivals[i]!==v){S.arrivals[i]=v;renderArrivals();schedule()}
}
$('arrivals').addEventListener('pointerdown',e=>{drag=true;$('arrivals').setPointerCapture(e.pointerId);setFromPointer(e)});
$('arrivals').addEventListener('pointermove',e=>{if(drag)setFromPointer(e)});
$('arrivals').addEventListener('pointerup',()=>{drag=false});
$('perDay').onchange=()=>{const want=+$('perDay').value,have=S.arrivals.reduce((a,b)=>a+b,0);if(!(want>0)||!have)return;
  S.arrivals=S.arrivals.map(v=>Math.round(v*want/have));scaleMax=Math.max(scaleMax,Math.ceil(Math.max(...S.arrivals)*1.3/10)*10);renderArrivals();changed(true)};
$('patience').onchange=()=>{S.patience=Math.max(0,+$('patience').value||0);changed(true)};

/* ---------- run and results ---------- */
let timer=null;
function schedule(full){clearTimeout(timer);timer=setTimeout(()=>changed(full),180)}
function changed(full){if(full!==false)renderSetup();run()}
function run(){
  if(res)prev=res.total;
  res=T.simulate(config(),{record:true});
  res.limit=+$('tLimit').value||15;
  t=Math.min(t,res.end);$('scrub').max=Math.ceil(res.end);
  renderResults();renderChart();draw();
  const ld=T.peakCheck(config());document.querySelectorAll('#stations .load').forEach((el,i)=>{const v=ld[i].load;el.textContent=Math.round(v*100)+'%';el.className='load '+(v>=1?'hot':v>=.85?'warm':'cool')});
}
function delta(now,before,unit,lowerIsBetter=true){
  if(before==null)return'';const d=now-before;if(Math.abs(d)<.5)return`<div class="delta">same as before</div>`;
  const better=lowerIsBetter?d<0:d>0;return`<div class="delta ${better?'better':'worse'}">${d>0?'+':'−'}${Math.round(Math.abs(d))}${unit} vs before</div>`;
}
function renderResults(){
  const R=res.total,lim=res.limit,share=Math.round(100*R.within(lim));
  const pv=prev;
  $('kpis').innerHTML=`
    <div class="kpi"><b>${R.arrived}</b><span>customers came in</span></div>
    <div class="kpi"><b>${mins(R.avgWait)}</b><span>average wait in total</span>${delta(R.avgWait,pv&&pv.avgWait,' min')}</div>
    <div class="kpi"><b>${share}%</b><span>waited under ${lim} min</span>${delta(share,pv&&Math.round(100*pv.within(lim)),' pts',false)}</div>
    <div class="kpi"><b>${R.gaveUp}</b><span>gave up and left</span>${delta(R.gaveUp,pv&&pv.gaveUp,'')}</div>`;
  const st=res.stations;let worst=-1,wv=2;st.forEach((s,i)=>{if(s.avgWait>wv){wv=s.avgWait;worst=i}});
  $('resRows').innerHTML=st.map((s,i)=>`<tr class="${i===worst?'bottleneck':''}"><td><span class="swatch" style="background:${COLORS[i]}"></span>${esc(s.name)}</td><td class="n">${s.servers}${s.robots?` + ${s.robots} robot${s.robots===1?'':'s'}`:''}</td><td class="n">${Math.round(s.utilization*100)}%</td><td class="n">${mins(s.avgWait)}</td><td class="n">${mins(s.p90Wait)}</td><td class="n">${s.maxQueue}</td><td class="n">${s.gaveUp||''}</td></tr>`).join('');
  // plain-language findings
  const tips=[];const peak=T.peakCheck(config());const peakHour=S.arrivals.indexOf(Math.max(...S.arrivals));
  if(worst>=0)tips.push(['',`Most waiting happens at <b>${esc(st[worst].name)}</b>: about ${mins(st[worst].avgWait)} on average, and staff there are busy ${Math.round(st[worst].utilization*100)}% of the day.`]);
  else tips.push(['',`Nobody waits long anywhere. This place handles the day comfortably.`]);
  peak.forEach((p,i)=>{if(p.load>=1)tips.push(['warn',`At the busiest hour (${clock(peakHour*60)}), more work reaches <b>${esc(st[i].name)}</b> than ${st[i].servers} ${st[i].servers===1?'person':'people'}${st[i].robots?` and ${st[i].robots} ${st[i].robots===1?'robot':'robots'}`:''} can do, so the line keeps growing until the rush ends. It needs at least ${p.minStaff} ${st[i].robots?' people with those robots':''} to keep up.`])});
  if(R.gaveUp)tips.push(['warn',`${R.gaveUp} ${R.gaveUp===1?'customer':'customers'} (${Math.round(100*R.gaveUp/Math.max(1,R.arrived))}%) gave up and left without being served.`]);
  const idle=st.map((s,i)=>[s,i]).filter(([s])=>s.utilization<.5&&s.servers>1).sort((a,b)=>a[0].utilization-b[0].utilization)[0];
  if(idle&&worst>=0&&idle[1]!==worst)tips.push(['tip',`Staff at <b>${esc(idle[0].name)}</b> are free ${Math.round(100-idle[0].utilization*100)}% of the time. Moving one of them to ${esc(st[worst].name)} is worth testing.`]);
  if(R.lastOut>res.open+15)tips.push(['tip',`Doors close at ${clock(res.open)}, but the last customer leaves at ${clock(R.lastOut)}.`]);
  $('insights').innerHTML=tips.map(([c,h])=>`<li class="${c}">${h}</li>`).join('');
}
function renderChart(){
  const svg=$('chart'),W=svg.clientWidth||600,H=200,l=34,r=10,top=10,b=24,end=res.end;
  const maxQ=Math.max(4,...res.samples.map(s=>Math.max(...s.q)));
  const x=m=>l+(W-l-r)*m/end,y=q=>top+(H-top-b)*(1-q/maxQ);
  let h='';
  for(let k=0;k<=4;k++){const q=Math.round(maxQ*k/4),yy=y(q);h+=`<line x1="${l}" x2="${W-r}" y1="${yy}" y2="${yy}" stroke="#E6EAEA"/><text x="${l-6}" y="${yy+4}" text-anchor="end">${q}</text>`}
  for(let m=0;m<=end;m+=60)h+=`<text x="${x(m)}" y="${H-6}" text-anchor="middle">${clock(m)}</text>`;
  h+=`<line x1="${x(res.open)}" x2="${x(res.open)}" y1="${top}" y2="${H-b}" stroke="#98A3A3" stroke-dasharray="3 4"/><text x="${x(res.open)-4}" y="${top+10}" text-anchor="end">doors close</text>`;
  res.stations.forEach((s,i)=>{h+=`<polyline fill="none" stroke="${COLORS[i]}" stroke-width="2" stroke-linejoin="round" points="${res.samples.map(p=>x(p.t).toFixed(1)+','+y(p.q[i]).toFixed(1)).join(' ')}"/>`});
  h+=`<line id="playhead" x1="${x(t)}" x2="${x(t)}" y1="${top}" y2="${H-b}" stroke="#0B3B3A" stroke-width="2"/>`;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h;svg._x=x;
  $('chartKey').innerHTML=res.stations.map((s,i)=>`<span><span class="swatch" style="background:${COLORS[i]}"></span>${esc(s.name)}</span>`).join('');
}

/* ---------- the floor animation ---------- */
const cv=$('floor'),ctx=cv.getContext('2d');
function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0)}
function roundRect(x,y,w,h,rad){ctx.beginPath();ctx.moveTo(x+rad,y);ctx.arcTo(x+w,y,x+w,y+h,rad);ctx.arcTo(x+w,y+h,x,y+h,rad);ctx.arcTo(x,y+h,x,y,rad);ctx.arcTo(x,y,x+w,y,rad);ctx.closePath()}
function draw(){
  if(!res)return;
  const W=cv.clientWidth,H=cv.clientHeight,n=res.stations.length;
  ctx.clearRect(0,0,W,H);
  const left=70,right=90,gap=Math.min(40,W/30),bw=Math.min(210,(W-left-right-gap*(n-1))/n),x0=left+((W-left-right)-(bw*n+gap*(n-1)))/2;
  // who is where at time t
  const queue=res.stations.map(()=>[]),serving=res.stations.map(()=>0),servingR=res.stations.map(()=>0);let inside=0,done=0,gave=0,arrived=0;
  for(const c of res.customers){
    if(c.arrive>t)continue;arrived++;
    if(c.done!==null&&c.done<=t){if(c.gaveUp)gave++;else done++;continue}
    inside++;
    for(const v of c.visits){
      if(v.q>t)break;
      if(v.start!==null&&v.start<=t&&v.end>t){if(v.robot)servingR[v.st]++;else serving[v.st]++;break}
      if((v.start===null||v.start>t)&&(v.end===null||v.end>t)){queue[v.st].push(t-v.q);break}
    }
  }
  ctx.font='600 12px "Public Sans", sans-serif';
  // door and exit
  ctx.fillStyle='#5E6B6B';ctx.textAlign='center';
  ctx.fillText('door',left/2,46);ctx.font='700 24px "Public Sans", sans-serif';ctx.fillStyle='#14201F';ctx.fillText(arrived,left/2,70);
  ctx.font='600 12px "Public Sans", sans-serif';ctx.fillStyle='#5E6B6B';ctx.fillText('came in',left/2,86);
  ctx.fillText('done',W-right/2,46);ctx.font='700 24px "Public Sans", sans-serif';ctx.fillStyle='#0E8A5F';ctx.fillText(done,W-right/2,70);
  ctx.font='600 12px "Public Sans", sans-serif';ctx.fillStyle='#C8322B';ctx.fillText(gave+' gave up',W-right/2,90);
  const cfg=config();
  res.stations.forEach((s,i)=>{
    const x=x0+i*(bw+gap),y=26,per=Math.max(1,Math.floor((bw-16)/18)),rows=Math.max(1,Math.ceil((s.servers+(s.robots||0))/per)),bh=30+rows*20+10;
    // connectors
    ctx.strokeStyle='#CBD3D3';ctx.lineWidth=1.5;ctx.beginPath();
    const fromX=i===0?left-8:x-gap;ctx.moveTo(fromX,y+15);ctx.lineTo(x-4,y+15);ctx.stroke();
    ctx.beginPath();ctx.moveTo(x-9,y+10);ctx.lineTo(x-3,y+15);ctx.lineTo(x-9,y+20);ctx.stroke();
    if(i===n-1){ctx.beginPath();ctx.moveTo(x+bw,y+15);ctx.lineTo(W-right+8,y+15);ctx.stroke()}
    const back=cfg.stations[i].next.find(z=>z.to>=0&&z.to<i);
    if(back){const bx=x0+back.to*(bw+gap)+bw/2,mx=x+bw/2;ctx.setLineDash([4,4]);ctx.strokeStyle='#C8322B';ctx.beginPath();ctx.moveTo(mx,y);ctx.bezierCurveTo(mx,y-24,bx,y-24,bx,y);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle='#C8322B';ctx.textAlign='center';ctx.font='500 11px "Public Sans", sans-serif';ctx.fillText(Math.round(back.p*100)+'% sent back',(mx+bx)/2,y-14)}
    // entity box
    ctx.fillStyle='#FFFFFF';roundRect(x,y,bw,bh,8);ctx.fill();ctx.strokeStyle='#CBD3D3';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#EEF3F2';roundRect(x,y,bw,26,8);ctx.fill();ctx.fillRect(x,y+14,bw,12);
    ctx.fillStyle=COLORS[i];ctx.fillRect(x+10,y+9,8,8);
    ctx.fillStyle='#14201F';ctx.textAlign='left';ctx.font='600 12px "Public Sans", sans-serif';
    let name=s.name;while(ctx.measureText(name).width>bw-34&&name.length>3)name=name.slice(0,-2);if(name!==s.name)name+='…';
    ctx.fillText(name,x+24,y+17);
    for(let k=0;k<s.servers;k++){const cx=x+10+(k%per)*18,cy=y+36+Math.floor(k/per)*20;
      ctx.fillStyle=k<serving[i]?'#0B6B66':'#DCE3E2';roundRect(cx,cy,13,13,2);ctx.fill()}
    // robots: round, purple, with a little antenna
    for(let k=0;k<(s.robots||0);k++){const j=s.servers+k,cx=x+10+(j%per)*18,cy=y+36+Math.floor(j/per)*20;
      ctx.fillStyle=k<servingR[i]?'#6A3DB0':'#E4DAF3';ctx.beginPath();ctx.arc(cx+6.5,cy+7.5,6,0,7);ctx.fill();ctx.fillRect(cx+6,cy-1,1.5,3)}
    // queue dots below
    const q=queue[i].sort((a,b)=>b-a),dy=y+bh+18,perRow=Math.max(1,Math.floor((bw-6)/13)),maxRows=Math.max(1,Math.floor((H-dy-14)/13));
    const show=Math.min(q.length,perRow*maxRows);
    for(let k=0;k<show;k++){const w=q[k];ctx.fillStyle=w<5?'#12A070':w<15?'#E09600':'#D63B33';
      ctx.beginPath();ctx.arc(x+8+(k%perRow)*13,dy+Math.floor(k/perRow)*13,5,0,7);ctx.fill()}
    ctx.fillStyle='#2F3B3A';ctx.textAlign='left';ctx.font='600 12px "Public Sans", sans-serif';
    ctx.fillText(q.length?`${q.length} waiting${q.length>show?' (+'+(q.length-show)+' more)':''}`:'no line',x+2,dy-8);
  });
  if(res.stations.some(s=>s.robots)){ctx.textAlign='left';ctx.font='600 11.5px "Public Sans", sans-serif';ctx.fillStyle='#0B6B66';ctx.fillRect(8,H-16,9,9);ctx.fillStyle='#5E6B6B';ctx.fillText('person',21,H-8);ctx.fillStyle='#6A3DB0';ctx.beginPath();ctx.arc(76,H-11.5,4.5,0,7);ctx.fill();ctx.fillStyle='#5E6B6B';ctx.fillText('robot',84,H-8)}
  $('clock').textContent=t>res.open?clock(t)+' after closing':clock(t);
  $('live').textContent=`${inside} inside`;
  $('scrub').value=Math.round(t);
  const ph=document.getElementById('playhead');if(ph&&$('chart')._x){const xx=$('chart')._x(t);ph.setAttribute('x1',xx);ph.setAttribute('x2',xx)}
}
function frame(ts){
  if(!playing)return;
  const dt=lastFrame?Math.min(.1,(ts-lastFrame)/1000):0;lastFrame=ts;
  t=Math.min(res.end,t+dt*+$('speed').value);draw();
  if(t>=res.end){playing=false;$('play').textContent='Play again';return}
  requestAnimationFrame(frame);
}
$('play').onclick=()=>{if(playing){playing=false;$('play').textContent='Play';return}
  if(t>=res.end)t=0;playing=true;lastFrame=0;$('play').textContent='Pause';requestAnimationFrame(frame)};
$('toEnd').onclick=()=>{playing=false;t=res.open;$('play').textContent='Play';draw()};
$('scrub').oninput=()=>{t=+$('scrub').value;draw()};

/* ---------- optimiser ---------- */
$('tLimit').onchange=()=>{run()};
$('optimise').onclick=()=>{
  const target={share:Math.min(.99,(+$('tShare').value||90)/100),limit:+$('tLimit').value||15,maxGaveUp:+$('tGave').value||0};
  const cost=+$('tCost').value||0;
  $('optOut').innerHTML='<p class="hint">Testing staffing options on simulated days…</p>';$('optimise').disabled=true;
  setTimeout(()=>{
    const t0=performance.now();
    const o=T.optimise(config(),target,{reps:5,costPerHour:cost,maxSteps:40});
    const ms=performance.now()-t0;
    const names=S.stations.map(s=>s.name);
    const team=st=>st.map((v,i)=>`${v} ${esc(names[i].split(' ')[0].toLowerCase())}`).join(', ');
    const nowPeople=S.stations.reduce((a,s)=>a+s.servers,0),hours=S.arrivals.length;
    $('optOut').innerHTML=`<div class="tablewrap steps"><table><thead><tr><th scope="col">Step</th><th scope="col">Change</th><th scope="col">Team</th><th scope="col" class="n">Under ${target.limit} min</th><th scope="col" class="n">Avg wait</th><th scope="col" class="n">Gave up</th></tr></thead><tbody>
      ${o.steps.map((s,i)=>`<tr><td>${i}</td><td class="act">${esc(s.action)}</td><td>${team(s.staff)}</td><td class="n">${Math.round(s.res.within*100)}%</td><td class="n">${mins(s.res.avgWait)}</td><td class="n">${s.res.gaveUp.toFixed(1)}</td></tr>`).join('')}</tbody></table></div>
      <div class="verdict ${o.met?'ok':'no'}"><p>${o.met?`<b>${o.people} staff meet your target</b> (you have ${nowPeople} now): ${team(o.staff)}. At ${cost} AED an hour that is <b>${Math.round(o.dailyCost).toLocaleString('en-US')} AED a day</b>. ${o.people===nowPeople?'That is the same number of people as today, placed differently.':o.people<nowPeople?`That saves ${((nowPeople-o.people)*hours*cost).toLocaleString('en-US')} AED a day.`:`That costs ${((o.people-nowPeople)*hours*cost).toLocaleString('en-US')} AED a day more than today.`}`:`<b>The target was not reached</b> within ${o.steps.length-1} changes. Try a looser target or shorter service times.`} <span style="color:var(--muted)">Tested ${o.runs.toLocaleString('en-US')} simulated days in ${(ms/1000).toFixed(1)} s.</span></p>
      ${o.met?'<button class="btn" id="apply">Use this team</button>':''}</div>`;
    const a=$('apply');if(a)a.onclick=()=>{o.staff.forEach((v,i)=>S.stations[i].servers=v);changed(true);t=0;$('floor').scrollIntoView({behavior:'smooth',block:'center'})};
    $('optimise').disabled=false;
  },40);
};


/* ---------- robots instead of people ---------- */
// Starting numbers, from published figures (vendor and consultancy reports, not controlled studies):
// software robots (RPA): Forrester 2 to 3.5 people per robot, Capgemini about 4, a bank case about 2.4;
// self-service kiosks: about 90 seconds per order against 2.5 to 3 minutes at a counter, but only for simple visits.
const ROBOTS={
  software:{speed:3,share:70,note:'Software robots do rule-based office work, like typing a form or checking a document against a list. Published reports put one robot at the work of <b>2 to 4 people</b> (Forrester 2 to 3.5, Capgemini about 4, a bank case about 2.4), so Tabur starts at 3. They can’t handle unusual cases, so it starts at 70% of visits.',
    src:'<a href="https://www.cio.com/article/3490239/4-surprising-rpa-research-findings-from-forrester.html">Forrester via CIO</a>, <a href="https://www.slideshare.net/slideshow/capgemini-consulting-rpa-the-next-revolution-of-corporate-functions/63812032">Capgemini</a>, <a href="https://www.walkme.com/blog/9-robotic-process-automation-statistics/">bank case via WalkMe</a>'},
  kiosk:{speed:1.7,share:60,note:'A self-service kiosk serves the customer directly: ordering at a coffee shop, or checking in at a clinic. Restaurant data puts a kiosk order at about 90 seconds against 2.5 to 3 minutes at a counter, so about <b>1.7 times</b> a person. Only simple visits suit a kiosk, so Tabur starts at 60%.',
    src:'<a href="https://blog.petpooja.com/industry-business-guides/self-service-kiosk-vs-counter-billing-qsr/">Petpooja kiosk data</a> (a vendor)'},
  own:{speed:5,share:100,note:'Type your own numbers: how many people one robot is worth, and what share of the visits it can take.',src:''}
};
// which robot and counter each example place starts with
const ROBOT_START={centre:{type:'software',counter:1},clinic:{type:'kiosk',counter:0},cafe:{type:'kiosk',counter:0}};
function robotForm(keepNumbers){
  $('rCounter').innerHTML=S.stations.map((s,i)=>`<option value="${i}">${esc(s.name)}</option>`).join('');
  if(!keepNumbers){const r=ROBOTS[$('rType').value];$('rSpeed').value=r.speed;$('rShare').value=r.share}
  const r=ROBOTS[$('rType').value];$('rNote').innerHTML=r.note+(r.src?` Sources: ${r.src}. These numbers vary a lot between places, so change them if you know better.`:'');
}
$('rType').onchange=()=>{robotForm(false);$('rOut').innerHTML=''};
$('rGo').onclick=()=>{
  const si=+$('rCounter').value||0,name=S.stations[si].name;
  const robot={speed:Math.max(.5,+$('rSpeed').value||1),share:Math.min(1,Math.max(.05,(+$('rShare').value||100)/100))};
  const target={share:Math.min(.99,(+$('tShare').value||90)/100),limit:+$('tLimit').value||15,maxGaveUp:+$('tGave').value||0};
  const cost=+$('tCost').value||0,hours=S.arrivals.length;
  $('rOut').innerHTML='<p class="hint">Trying different mixes of robots and people on simulated days…</p>';$('rGo').disabled=true;
  setTimeout(()=>{
    const t0=performance.now();
    const base=config();base.stations=base.stations.map(s=>({...s,robots:0}));   // start from people only
    // the other counters get the team that meets the goal, so only this counter's robots are being judged
    const o=T.optimise(base,target,{reps:5,costPerHour:cost,maxSteps:40}),others=o.met?o.staff:null;
    if(others)base.stations=base.stations.map((s,i)=>i===si?s:{...s,servers:others[i]});
    const changedOthers=others&&others.some((v,i)=>i!==si&&v!==S.stations[i].servers);
    const plan=T.robotPlan(base,si,robot,target,{reps:5,maxRobots:12});
    const ms=performance.now()-t0,otherNote=changedOthers?`<span class="sources">To judge ${esc(name)} fairly, the other counters use the team that meets your goal: ${S.stations.map((x,i)=>i===si?null:`${others[i]} at ${esc(x.name)}`).filter(Boolean).join(', ')}.</span>`:'',rows=plan.rows,first=rows[0],ok=rows.filter(r=>r.people!==null);
    const unit=n=>n===1?'robot':'robots',ppl=n=>n===1?'person':'people';
    let verdict,best=null;
    if(!ok.length){
      verdict=`<div class="verdict no"><p><b>Your goal can’t be met by changing ${esc(name)} alone</b>, even with many people there. The long waits are at another counter: check “How the day went” above, or press “Find the team” first.</p></div>`;
    }else{
      const last=ok[ok.length-1];best=last;
      // the smallest number of robots that reaches the final head-count
      best=ok.find(r=>r.people===last.people);
      const humans=first.people;
      if(humans===null){
        verdict=`<div class="verdict ok"><p>With people only, ${esc(name)} can’t meet your goal. <b>${best.robots} ${unit(best.robots)} and ${best.people} ${ppl(best.people)}</b> can.</p></div>`;
      }else if(best.robots===0){
        verdict=`<div class="verdict no"><p><b>No need to replace anyone here.</b> ${humans===plan.minPeople?`${esc(name)} already works with just ${humans} ${ppl(humans)}, and someone must still handle the ${100-Math.round(robot.share*100)}% of visits a robot can’t, so a robot wouldn’t save a job.`:`${esc(name)} needs ${humans} ${ppl(humans)} either way. Try a faster robot or a bigger share of visits.`} Try a busier counter from the list.</p></div>`;
      }else{
        const saved=humans-best.people,each=saved/best.robots;
        const stopped=best.people>plan.minPeople?` More robots don’t help after that, because ${100-Math.round(robot.share*100)}% of visits still need a person.`:'';
        verdict=`<div class="verdict ok"><p>With people only, ${esc(name)} needs <b>${humans} ${ppl(humans)}</b>. With <b>${best.robots} ${unit(best.robots)}</b> it needs <b>${best.people} ${ppl(best.people)}</b>, so each robot replaces about <b>${(Math.round(each*10)/10)} ${each===1?'person':'people'}</b> here.${stopped}${cost?` That is ${(saved*hours*cost).toLocaleString('en-US')} AED a day less in staff wages (the robots’ own cost is not included).`:''}
          ${otherNote} <span class="sources">Why not exactly ${robot.speed}? Robots only take ${Math.round(robot.share*100)}% of visits, and the line still has busy moments. Tested ${plan.runs.toLocaleString('en-US')} simulated days in ${(ms/1000).toFixed(1)} s.</span></p>
          <button class="btn" id="rApply">Use ${best.robots} ${unit(best.robots)} and ${best.people} ${ppl(best.people)}</button></div>`;
      }
    }
    $('rOut').innerHTML=`<div class="tablewrap steps"><table><thead><tr><th scope="col" class="n">Robots</th><th scope="col" class="n">People still needed</th><th scope="col" class="n">Under ${target.limit} min</th><th scope="col" class="n">Avg wait</th><th scope="col" class="n">Gave up</th></tr></thead><tbody>
      ${rows.map(r=>`<tr class="${best&&r===best?'best':''}"><td class="n">${r.robots}</td>${r.people===null?`<td class="n" colspan="4" style="text-align:left;color:var(--muted)">goal not reachable with ${r.robots?'this many robots':'people only'}</td>`:`<td class="n">${r.people}</td><td class="n">${Math.round(r.res.within*100)}%</td><td class="n">${mins(r.res.avgWait)}</td><td class="n">${r.res.gaveUp.toFixed(1)}</td>`}</tr>`).join('')}</tbody></table></div>${verdict}`;
    const a=$('rApply');if(a)a.onclick=()=>{if(others)others.forEach((v,i)=>{if(i!==si)S.stations[i].servers=v});const s=S.stations[si];s.robots=best.robots;s.servers=best.people;s.robotSpeed=robot.speed;s.robotShare=Math.round(robot.share*100);changed(true);t=0;$('floor').scrollIntoView({behavior:'smooth',block:'center'})};
    $('rGo').disabled=false;
  },40);
};

/* ---------- presets and start ---------- */
function load(key){
  presetKey=key;S=clone(PRESETS[key]);prev=null;res=null;t=0;playing=false;$('play').textContent='Play the day';
  scaleMax=Math.ceil(Math.max(...S.arrivals)*1.5/10)*10;
  document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.preset===key));
  $('patience').value=S.patience;$('optOut').innerHTML='';$('rOut').innerHTML='';$('rType').value=ROBOT_START[key].type;robotForm(false);$('rCounter').value=ROBOT_START[key].counter;
  renderSetup();renderArrivals();run();prev=null;renderResults();
}
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>load(b.dataset.preset));
addEventListener('resize',()=>{size();renderArrivals();if(res){renderChart();draw()}});
size();load('centre');
// ?at=150 opens the floor at that minute of the day (used for the portfolio screenshot)
const at=+new URLSearchParams(location.search).get('at');if(at>0){t=Math.min(at,res.end);draw()}
document.fonts&&document.fonts.ready.then(()=>draw());
})();
