(function(){
const D=window.CRMData;
const KEY='reachbook-v1';
const DEFAULT_RULES={minF:10000,maxF:1500000,minEr:1.5,maxFake:20,needEmail:true,niches:[...D.NICHE],countries:['UAE','Saudi Arabia','Kuwait','Qatar','Oman','Bahrain']};
const fresh=()=>({deals:JSON.parse(JSON.stringify(D.deals)),rules:JSON.parse(JSON.stringify(DEFAULT_RULES)),seq:D.deals.length});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){S=fresh()}
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const byId={};D.creators.forEach(c=>byId[c.id]=c);D.brands.forEach(b=>byId[b.id]=b);
const COLOR={Screened:'var(--s-screened)',Contacted:'var(--s-contacted)',Replied:'var(--s-replied)',Negotiating:'var(--s-negotiating)',Signed:'var(--s-signed)',Lost:'var(--s-lost)'};
const fmt=n=>n.toLocaleString('en-US');
const short=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'M':n>=1e3?Math.round(n/1e3)+'k':String(n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const daysSince=d=>Math.round((D.today-new Date(d))/864e5);
const todayStr=D.today.toISOString().slice(0,10);
const $=s=>document.querySelector(s);
const view=$('#view');
let current='overview';

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200)}
function title(d){const r=byId[d.ref];return d.kind==='brand'?r.name:r.handle}
function subtitle(d){const r=byId[d.ref];return d.kind==='brand'?r.industry+', '+r.country:r.platform+', '+short(r.followers)}

/* screening */
function checks(c,R){return{
  'Follower count below minimum':c.followers<R.minF,
  'Follower count above maximum':c.followers>R.maxF,
  'Engagement rate too low':c.er<R.minEr,
  'Too many suspected fake followers':c.fake>R.maxFake,
  'No contact email':R.needEmail&&!c.email,
  'Niche not targeted':!R.niches.includes(c.niche),
  'Country not targeted':!R.countries.includes(c.country)}}
const passes=(c,R=S.rules)=>!Object.values(checks(c,R)).some(Boolean);
const inPipeline=()=>new Set(S.deals.map(d=>d.ref));

/* ---------- overview ---------- */
function overview(){
  const deals=S.deals,count=s=>deals.filter(d=>d.stage===s).length;
  const reached=deals.filter(d=>d.stage!=='Screened');
  const replied=reached.filter(d=>['Replied','Negotiating','Signed'].includes(d.stage)||(d.stage==='Lost'&&d.repliedBeforeLost));
  const rate=reached.length?Math.round(100*replied.length/reached.length):0;
  const signedVal=deals.filter(d=>d.stage==='Signed'&&d.kind==='brand').reduce((s,d)=>s+d.value,0);
  // funnel counts are cumulative: a signed deal also passed through contacted, replied, negotiating
  const order=['Contacted','Replied','Negotiating','Signed'];
  const reachedStage=s=>deals.filter(d=>order.indexOf(d.stage)>=order.indexOf(s)).length;
  const fun=order.map(s=>[s,s==='Contacted'?reached.length:reachedStage(s)]);
  const max=fun[0][1]||1;
  let funnel='';
  fun.forEach(([s,n],i)=>{
    funnel+=`<div class="frow"><span>${s}</span><div class="fbar" style="width:${Math.max(2,100*n/max)}%;background:${COLOR[s]}"></div><span class="num">${n}</span></div>`;
    if(i<fun.length-1&&n)funnel+=`<div class="conv">${Math.round(100*fun[i+1][1]/n)}% move on to ${fun[i+1][0].toLowerCase()}</div>`;
  });
  // outreach touches per week over 12 weeks
  const weeks=Array(12).fill(0);
  deals.forEach(d=>{const w=Math.floor(daysSince(d.touched)/7);if(w<12)weeks[11-w]++});
  const wmax=Math.max(...weeks,1);
  const bars=weeks.map(v=>`<div style="height:${100*v/wmax}%" title="${v} contacts"><span>${v}</span></div>`).join('');
  const wl=weeks.map((_,i)=>`<span>${i===11?'now':'-'+(11-i)}</span>`).join('');
  // follow-ups due
  const due=deals.filter(d=>['Contacted','Replied','Negotiating'].includes(d.stage)&&daysSince(d.touched)>=14).sort((a,b)=>a.touched.localeCompare(b.touched)).slice(0,7);
  // niche mix of creators in active pipeline
  const nm={};deals.filter(d=>d.kind==='creator'&&d.stage!=='Lost').forEach(d=>{const n=byId[d.ref].niche;nm[n]=(nm[n]||0)+1});
  const nl=Object.entries(nm).sort((a,b)=>b[1]-a[1]);const nmax=nl.length?nl[0][1]:1;
  const passing=D.creators.filter(c=>passes(c)).length;
  view.innerHTML=`
  <div class="head"><div><h1>Overview</h1><p>Where outreach stands today, ${D.today.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}.</p></div></div>
  <div class="figures">
    <div><b>${fmt(D.creators.length)}</b><span>creator records, ${fmt(passing)} pass screening</span></div>
    <div><b>${fmt(D.brands.length)}</b><span>brand records</span></div>
    <div><b>${fmt(deals.length)}</b><span>contacts in the pipeline</span></div>
    <div><b>${rate}%</b><span>reply rate on outreach</span></div>
  </div>
  <div class="split">
    <section class="panel"><h2>Conversion funnel</h2><p class="sub">Each contact counts in every stage it has reached.</p><div class="funnel">${funnel}</div></section>
    <section class="panel"><h2>Follow-ups due</h2><p class="sub">Open contacts with no touch in two weeks or more.</p>
      <ul class="list">${due.map(d=>`<li><span><button data-open="${d.id}">${esc(title(d))}</button><br><small style="color:var(--muted)">${d.stage}, via ${d.channel}</small></span><span class="late">${daysSince(d.touched)} days</span></li>`).join('')||'<li>Nothing is overdue. Every open contact was touched in the last two weeks.</li>'}</ul></section>
    <section class="panel"><h2>Outreach per week</h2><p class="sub">Last touch on each contact, by week.</p><div class="weeks">${bars}</div><div class="wlabels">${wl}</div></section>
    <section class="panel"><h2>Active creators by niche</h2><p class="sub">Excludes lost contacts.</p><div class="niches">${nl.map(([n,v])=>`<span>${n}</span><i style="width:${100*v/nmax}%"></i><b>${v}</b>`).join('')}</div>
      <p style="margin:14px 0 0;color:var(--muted);font-size:14px">Signed brand value: <b style="color:var(--ink)">${fmt(signedVal)} AED</b></p></section>
  </div>`;
}

/* ---------- pipeline ---------- */
let pf={q:'',kind:'all'},expanded={};
function pipeline(){
  const q=pf.q.toLowerCase();
  const list=S.deals.filter(d=>(pf.kind==='all'||d.kind===pf.kind)&&(!q||title(d).toLowerCase().includes(q)));
  const cols=D.STAGES.map(s=>{
    const items=list.filter(d=>d.stage===s).sort((a,b)=>b.touched.localeCompare(a.touched));
    const lim=expanded[s]?items.length:25;
    return`<section class="col" data-stage="${s}" style="--c:${COLOR[s]}" aria-label="${s}"><h3>${s} <span>${items.length}</span></h3>
      ${items.slice(0,lim).map(d=>`<button class="card" draggable="true" data-id="${d.id}" style="--c:${COLOR[s]}"><span class="kind">${d.kind==='brand'?'Brand':'Creator'}</span><span class="t">${esc(title(d))}</span><span class="m"><span>${esc(subtitle(d))}</span><span>${daysSince(d.touched)}d</span></span></button>`).join('')}
      ${items.length>lim?`<button class="more" data-more="${s}">Show ${items.length-lim} more</button>`:''}
      ${items.length===0?'<p style="color:var(--muted);font-size:13px;margin:6px 4px">Drag a contact here.'+(s==='Screened'?' Or add creators that pass your screening rules.':'')+'</p>':''}
    </section>`}).join('');
  view.innerHTML=`<div class="head"><div><h1>Pipeline</h1><p>Drag a contact to move it to another stage, or open it to log a touch.</p></div>
    <div class="tools"><input class="input" id="pq" type="search" placeholder="Search contacts" value="${esc(pf.q)}" aria-label="Search contacts">
    <select class="input" id="pk" aria-label="Contact type"><option value="all">Creators and brands</option><option value="creator">Creators only</option><option value="brand">Brands only</option></select></div></div>
    <div class="board">${cols}</div>`;
  $('#pk').value=pf.kind;
  $('#pq').oninput=e=>{pf.q=e.target.value;const pos=e.target.selectionStart;pipeline();const i=$('#pq');i.focus();i.setSelectionRange(pos,pos)};
  $('#pk').onchange=e=>{pf.kind=e.target.value;pipeline()};
  view.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{expanded[b.dataset.more]=true;pipeline()});
  view.querySelectorAll('.card').forEach(c=>{
    c.onclick=()=>openDeal(c.dataset.id);
    c.ondragstart=e=>{e.dataTransfer.setData('text/plain',c.dataset.id);c.classList.add('dragging')};
    c.ondragend=()=>c.classList.remove('dragging');
  });
  view.querySelectorAll('.col').forEach(col=>{
    col.ondragover=e=>{e.preventDefault();col.classList.add('over')};
    col.ondragleave=()=>col.classList.remove('over');
    col.ondrop=e=>{e.preventDefault();col.classList.remove('over');moveDeal(e.dataTransfer.getData('text/plain'),col.dataset.stage)};
  });
}
function moveDeal(id,stage){
  const d=S.deals.find(x=>x.id===id);if(!d||d.stage===stage)return;
  if(stage==='Lost'&&['Replied','Negotiating'].includes(d.stage))d.repliedBeforeLost=true;
  d.notes.push({date:todayStr,text:`Moved from ${d.stage} to ${stage}`});
  d.stage=stage;d.touched=todayStr;save();render();toast(`${title(d)} moved to ${stage}`);
}

/* ---------- deal drawer ---------- */
let lastFocus=null;
function openDeal(id){
  const d=S.deals.find(x=>x.id===id),r=byId[d.ref];lastFocus=document.activeElement;
  const info=d.kind==='brand'?[['Industry',r.industry],['Country',r.country],['Budget',r.budget],['Contact',r.contact],['Deal value',fmt(d.value)+' AED']]
    :[['Name',r.name],['Platform',r.platform],['Niche',r.niche],['Country',r.country],['Followers',fmt(r.followers)],['Engagement',r.er+'%'],['Suspected fake',r.fake+'%'],['Est. rate',fmt(r.rate)+' AED']];
  const dr=$('#drawer');dr.hidden=false;
  dr.innerHTML=`<button class="close" id="dClose" aria-label="Close">×</button>
    <p style="margin:0;color:var(--muted);font-weight:700">${d.kind==='brand'?'Brand':'Creator'} contact</p>
    <h2 id="dTitle">${esc(title(d))}</h2>
    <dl>${info.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}<dt>Channel</dt><dd>${d.channel}</dd><dt>Last touch</dt><dd>${d.touched} (${daysSince(d.touched)} days ago)</dd></dl>
    <div class="field"><label for="dStage">Stage</label><select class="input" id="dStage">${D.STAGES.map(s=>`<option ${s===d.stage?'selected':''}>${s}</option>`).join('')}</select></div>
    <div class="field"><label for="dNote">Add a note</label><textarea class="input" id="dNote" rows="3" placeholder="What happened on this touch?"></textarea></div>
    <button class="btn" id="dLog">Log touch today</button>
    <h3 style="margin-top:22px;font-size:16px">History</h3>
    <ul class="notes">${d.notes.slice().reverse().map(n=>`<li><time>${n.date}</time>${esc(n.text)}</li>`).join('')||'<li>No notes yet. Log the next touch above.</li>'}</ul>`;
  const close=()=>{dr.hidden=true;document.removeEventListener('keydown',esc_);lastFocus&&lastFocus.focus()};
  const esc_=e=>{if(e.key==='Escape')close()};
  document.addEventListener('keydown',esc_);
  $('#dClose').onclick=close;$('#dClose').focus();
  $('#dStage').onchange=e=>{moveDeal(d.id,e.target.value);openDeal(d.id)};
  $('#dLog').onclick=()=>{const t=$('#dNote').value.trim();d.notes.push({date:todayStr,text:t||'Touch logged'});d.touched=todayStr;save();render();openDeal(d.id);toast('Touch logged')};
}

/* ---------- screening rules ---------- */
function rules(){
  const R=S.rules;
  const chip=(name,vals,sel)=>vals.map(v=>`<label><input type="checkbox" name="${name}" value="${v}" ${sel.includes(v)?'checked':''}>${v}</label>`).join('');
  view.innerHTML=`<div class="head"><div><h1>Screening rules</h1><p>Records must pass every rule before they can enter the pipeline.</p></div></div>
  <div class="rules">
    <form class="panel" id="rf">
      <div class="field"><label for="minF">Minimum followers</label><input class="input" id="minF" type="number" min="0" step="1000" value="${R.minF}"></div>
      <div class="field"><label for="maxF">Maximum followers</label><input class="input" id="maxF" type="number" min="0" step="10000" value="${R.maxF}"><small>Very large accounts usually sit outside a small brokerage's budget.</small></div>
      <div class="field"><label for="minEr">Minimum engagement rate, %</label><input class="input" id="minEr" type="number" min="0" step="0.1" value="${R.minEr}"></div>
      <div class="field"><label for="maxFake">Maximum suspected fake followers, %</label><input class="input" id="maxFake" type="number" min="0" max="100" step="1" value="${R.maxFake}"></div>
      <div class="field"><label><input type="checkbox" id="needEmail" ${R.needEmail?'checked':''}> Must have a contact email</label></div>
      <div class="field"><label>Niches</label><div class="chips">${chip('niche',D.NICHE,R.niches)}</div></div>
      <div class="field"><label>Countries</label><div class="chips">${chip('country',D.COUNTRY,R.countries)}</div></div>
      <button type="button" class="btn ghost" id="rDef">Restore default rules</button>
    </form>
    <div id="rOut"></div>
  </div>`;
  const read=()=>{S.rules={minF:+$('#minF').value||0,maxF:+$('#maxF').value||1e12,minEr:+$('#minEr').value||0,maxFake:$('#maxFake').value===''?100:+$('#maxFake').value,needEmail:$('#needEmail').checked,
    niches:[...view.querySelectorAll('[name=niche]:checked')].map(i=>i.value),countries:[...view.querySelectorAll('[name=country]:checked')].map(i=>i.value)};save();results()};
  $('#rf').oninput=read;
  $('#rDef').onclick=()=>{S.rules=JSON.parse(JSON.stringify(DEFAULT_RULES));save();rules();toast('Default rules restored')};
  results();
}
function results(){
  const R=S.rules,fails={};let pass=[];
  D.creators.forEach(c=>{const ch=checks(c,R);let ok=true;for(const k in ch)if(ch[k]){fails[k]=(fails[k]||0)+1;ok=false}if(ok)pass.push(c)});
  const ip=inPipeline();const fresh_=pass.filter(c=>!ip.has(c.id)).sort((a,b)=>b.er*Math.log(b.followers)-a.er*Math.log(a.followers));
  const fl=Object.entries(fails).sort((a,b)=>b[1]-a[1]);
  $('#rOut').innerHTML=`<section class="panel"><div class="big">${fmt(pass.length)} <small>of ${fmt(D.creators.length)} creators pass</small></div>
    <h2 style="margin-top:18px">Why records fail</h2><p class="sub">A record can fail more than one rule.</p>
    <div class="fails">${fl.map(([k,v])=>`<span>${k}</span><i style="width:${100*v/D.creators.length}%"></i><b style="text-align:right">${fmt(v)}</b>`).join('')||'<span>No record fails. Your rules let everything through.</span>'}</div></section>
    <section class="panel" style="margin-top:18px"><h2>Best matches not yet in the pipeline</h2><p class="sub">Ranked by engagement weighted by reach.</p>
    <ul class="list">${fresh_.slice(0,8).map(c=>`<li><span><b>${esc(c.handle)}</b> <small style="color:var(--muted)">${c.platform}, ${c.niche}, ${c.country}</small></span><span>${short(c.followers)} · ${c.er}%</span></li>`).join('')||'<li>No new creators pass these rules. Loosen a rule to see more.</li>'}</ul>
    <div style="margin-top:12px"><button class="btn" id="addTop" ${fresh_.length?'':'disabled'}>Add top ${Math.min(20,fresh_.length)} to the pipeline</button></div></section>`;
  const b=$('#addTop');if(b)b.onclick=()=>{fresh_.slice(0,20).forEach(addCreator);save();toast(`${Math.min(20,fresh_.length)} creators added to Screened`);results()};
}
function addCreator(c){S.deals.push({id:'D'+String(++S.seq).padStart(3,'0'),kind:'creator',ref:c.id,stage:'Screened',channel:c.email?'Email':'Instagram DM',touched:todayStr,value:0,notes:[{date:todayStr,text:'Added after passing screening'}]})}

/* ---------- tables ---------- */
let ct={q:'',platform:'',niche:'',country:'',status:'',sort:'followers',dir:-1,page:0};
function creators(){
  const q=ct.q.toLowerCase(),ip=inPipeline();
  let rows=D.creators.filter(c=>(!q||c.handle.includes(q)||c.name.toLowerCase().includes(q))&&(!ct.platform||c.platform===ct.platform)&&(!ct.niche||c.niche===ct.niche)&&(!ct.country||c.country===ct.country)&&(!ct.status||(ct.status==='pass')===passes(c)));
  rows.sort((a,b)=>(a[ct.sort]>b[ct.sort]?1:a[ct.sort]<b[ct.sort]?-1:0)*ct.dir);
  const pages=Math.max(1,Math.ceil(rows.length/50));ct.page=Math.min(ct.page,pages-1);
  const opt=(arr,v,label)=>`<option value="">${label}</option>`+arr.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('');
  const th=(k,l,num)=>`<th class="${num?'num':''}" aria-sort="${ct.sort===k?(ct.dir>0?'ascending':'descending'):'none'}"><button data-sort="${k}">${l}${ct.sort===k?(ct.dir>0?' ▲':' ▼'):''}</button></th>`;
  view.innerHTML=`<div class="head"><div><h1>Creators</h1><p>${fmt(rows.length)} of ${fmt(D.creators.length)} records shown.</p></div>
    <div class="tools"><input class="input" id="cq" type="search" placeholder="Search name or handle" value="${esc(ct.q)}" aria-label="Search creators">
    <select class="input" data-f="platform" aria-label="Platform">${opt(D.PLATFORM,ct.platform,'All platforms')}</select>
    <select class="input" data-f="niche" aria-label="Niche">${opt(D.NICHE,ct.niche,'All niches')}</select>
    <select class="input" data-f="country" aria-label="Country">${opt(D.COUNTRY,ct.country,'All countries')}</select>
    <select class="input" data-f="status" aria-label="Screening result"><option value="">Pass and fail</option><option value="pass" ${ct.status==='pass'?'selected':''}>Passes screening</option><option value="fail" ${ct.status==='fail'?'selected':''}>Fails screening</option></select></div></div>
  <div class="tablewrap"><table><thead><tr>${th('handle','Handle')}${th('platform','Platform')}${th('niche','Niche')}${th('country','Country')}${th('followers','Followers',1)}${th('er','Engagement %',1)}${th('fake','Fake %',1)}${th('rate','Est. rate AED',1)}<th>Screening</th><th></th></tr></thead>
  <tbody>${rows.slice(ct.page*50,ct.page*50+50).map(c=>{const ok=passes(c),has=ip.has(c.id);return`<tr><td><b>${esc(c.handle)}</b><br><small style="color:var(--muted)">${esc(c.name)}</small></td><td>${c.platform}</td><td>${c.niche}</td><td>${c.country}</td><td class="num">${fmt(c.followers)}</td><td class="num">${c.er}</td><td class="num">${c.fake}</td><td class="num">${fmt(c.rate)}</td><td><span class="${ok?'pass':'fail'}">${ok?'Pass':'Fail'}</span></td><td><button class="mini" data-add="${c.id}" ${has||!ok?'disabled':''}>${has?'In pipeline':ok?'Add to pipeline':'Blocked by rules'}</button></td></tr>`}).join('')||'<tr><td colspan="10">No creator matches these filters. Clear a filter to see more.</td></tr>'}</tbody></table>
  <div class="pager"><span>Page ${ct.page+1} of ${pages}</span><button class="btn ghost" id="prev" ${ct.page?'':'disabled'}>Previous</button><button class="btn ghost" id="next" ${ct.page<pages-1?'':'disabled'}>Next</button></div></div>`;
  $('#cq').oninput=e=>{ct.q=e.target.value;ct.page=0;const pos=e.target.selectionStart;creators();const i=$('#cq');i.focus();i.setSelectionRange(pos,pos)};
  view.querySelectorAll('[data-f]').forEach(s=>s.onchange=()=>{ct[s.dataset.f]=s.value;ct.page=0;creators()});
  view.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{const k=b.dataset.sort;ct.dir=ct.sort===k?-ct.dir:(typeof D.creators[0][k]==='number'?-1:1);ct.sort=k;creators()});
  view.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{addCreator(byId[b.dataset.add]);save();toast(byId[b.dataset.add].handle+' added to Screened');creators()});
  $('#prev').onclick=()=>{ct.page--;creators()};$('#next').onclick=()=>{ct.page++;creators()};
}
let bt={q:'',industry:'',budget:'',page:0};
function brands(){
  const q=bt.q.toLowerCase(),ip=inPipeline();
  const rows=D.brands.filter(b=>(!q||b.name.toLowerCase().includes(q))&&(!bt.industry||b.industry===bt.industry)&&(!bt.budget||b.budget===bt.budget));
  const pages=Math.max(1,Math.ceil(rows.length/50));bt.page=Math.min(bt.page,pages-1);
  const stageOf={};S.deals.forEach(d=>{if(d.kind==='brand')stageOf[d.ref]=d.stage});
  view.innerHTML=`<div class="head"><div><h1>Brands</h1><p>${fmt(rows.length)} of ${fmt(D.brands.length)} records shown.</p></div>
    <div class="tools"><input class="input" id="bq" type="search" placeholder="Search brands" value="${esc(bt.q)}" aria-label="Search brands">
    <select class="input" id="bi" aria-label="Industry"><option value="">All industries</option>${D.NICHE.map(n=>`<option ${n===bt.industry?'selected':''}>${n}</option>`).join('')}</select>
    <select class="input" id="bb" aria-label="Budget"><option value="">All budgets</option>${['Under 10k AED','10k to 50k AED','50k+ AED'].map(n=>`<option ${n===bt.budget?'selected':''}>${n}</option>`).join('')}</select></div></div>
  <div class="tablewrap"><table><thead><tr><th>Brand</th><th>Industry</th><th>Country</th><th>Budget</th><th>Contact</th><th>Pipeline</th><th></th></tr></thead><tbody>
  ${rows.slice(bt.page*50,bt.page*50+50).map(b=>`<tr><td><b>${esc(b.name)}</b></td><td>${b.industry}</td><td>${b.country}</td><td>${b.budget}</td><td>${b.contact}</td><td>${stageOf[b.id]?`<span style="color:${COLOR[stageOf[b.id]]};font-weight:700">${stageOf[b.id]}</span>`:'<span style="color:var(--muted)">Not contacted</span>'}</td><td><button class="mini" data-addb="${b.id}" ${ip.has(b.id)?'disabled':''}>${ip.has(b.id)?'In pipeline':'Add to pipeline'}</button></td></tr>`).join('')||'<tr><td colspan="7">No brand matches these filters.</td></tr>'}
  </tbody></table><div class="pager"><span>Page ${bt.page+1} of ${pages}</span><button class="btn ghost" id="prev" ${bt.page?'':'disabled'}>Previous</button><button class="btn ghost" id="next" ${bt.page<pages-1?'':'disabled'}>Next</button></div></div>`;
  $('#bq').oninput=e=>{bt.q=e.target.value;bt.page=0;const pos=e.target.selectionStart;brands();const i=$('#bq');i.focus();i.setSelectionRange(pos,pos)};
  $('#bi').onchange=e=>{bt.industry=e.target.value;bt.page=0;brands()};
  $('#bb').onchange=e=>{bt.budget=e.target.value;bt.page=0;brands()};
  view.querySelectorAll('[data-addb]').forEach(btn=>btn.onclick=()=>{const b=byId[btn.dataset.addb];S.deals.push({id:'D'+String(++S.seq).padStart(3,'0'),kind:'brand',ref:b.id,stage:'Screened',channel:'Email',touched:todayStr,value:{'Under 10k AED':6000,'10k to 50k AED':22000,'50k+ AED':60000}[b.budget],notes:[{date:todayStr,text:'Added from brand list'}]});save();toast(b.name+' added to Screened');brands()});
  $('#prev').onclick=()=>{bt.page--;brands()};$('#next').onclick=()=>{bt.page++;brands()};
}

const VIEWS={overview,pipeline,rules,creators,brands};
function render(){VIEWS[current]();
  view.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openDeal(b.dataset.open));
  document.querySelectorAll('#nav button').forEach(b=>b.toggleAttribute('aria-current',b.dataset.view===current));}
function go(v){current=v;history.replaceState(null,'','#'+v);render();view.focus()}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.view));
$('#reset').onclick=()=>{if(confirm('Reset all demo data? Your pipeline changes and rules will be cleared.')){S=fresh();save();render();toast('Demo data reset')}};
const h=location.hash.slice(1);if(VIEWS[h])current=h;
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(VIEWS[v]&&v!==current){current=v;render()}});
render();
})();
