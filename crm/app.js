(function(){
const D=window.CRMData;
const KEY='reachbook-v2';
const DEFAULT_RULES={minF:10000,maxF:1500000,minEr:1.5,maxFake:20,needEmail:true,niches:[...D.NICHE],countries:['UAE','Saudi Arabia','Kuwait','Qatar','Oman','Bahrain']};
const fresh=()=>({deals:JSON.parse(JSON.stringify(D.deals)),rules:JSON.parse(JSON.stringify(DEFAULT_RULES)),seq:D.deals.length,done:[]});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){S=fresh()}
if(!S.done)S.done=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const byId={};D.creators.forEach(c=>byId[c.id]=c);D.brands.forEach(b=>byId[b.id]=b);
const COLOR={Screened:'var(--s-screened)',Contacted:'var(--s-contacted)',Replied:'var(--s-replied)',Negotiating:'var(--s-negotiating)',Signed:'var(--s-signed)',Lost:'var(--s-lost)'};
const fmt=n=>Math.round(n).toLocaleString('en-US');
const short=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'M':n>=1e3?Math.round(n/1e3)+'k':String(n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const daysSince=d=>Math.round((D.today-new Date(d))/864e5);
const todayStr=D.today.toISOString().slice(0,10);
const median=a=>{if(!a.length)return 0;const s=a.slice().sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const $=s=>document.querySelector(s);
const view=$('#view');
let current='overview';

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2400)}
function title(d){const r=byId[d.ref];return d.kind==='brand'?r.name:r.handle}
function subtitle(d){const r=byId[d.ref];return d.kind==='brand'?r.industry+', '+r.country:r.platform+', '+short(r.followers)}
function copy(text,label){
  const done=()=>toast(label+' copied');
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(done,()=>fallback());else fallback();
  function fallback(){const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){toast('Select the text and copy it')}t.remove()}
}

/* ---------- screening ---------- */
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
const dealFor=ref=>S.deals.find(d=>d.ref===ref);

/* ---------- sponsor mining: which brands already pay qualified creators ---------- */
const spByBrand={},spByCreator={};
D.sponsorships.forEach(s=>{(spByBrand[s.brand]=spByBrand[s.brand]||[]).push(s);(spByCreator[s.creator]=spByCreator[s.creator]||[]).push(s)});
let cache=null;
function intel(){
  const key=JSON.stringify(S.rules);
  if(cache&&cache.key===key)return cache;
  const roster=D.creators.filter(c=>passes(c));const rosterSet=new Set(roster.map(c=>c.id));
  const stats=Object.entries(spByBrand).map(([bid,list])=>{
    const b=byId[bid];const paid=[...new Set(list.map(s=>s.creator))].map(id=>byId[id]);
    const onRoster=paid.filter(c=>rosterSet.has(c.id));
    return{b,list,paid,onRoster,spend:list.reduce((s,x)=>s+x.fee,0),medFee:median(list.map(s=>s.fee)),medF:median(paid.map(c=>c.followers)),
      last:list.reduce((m,s)=>s.date>m?s.date:m,'')};
  });
  const sponsoring=stats.filter(s=>s.onRoster.length>0);
  const hot=sponsoring.filter(s=>s.onRoster.length>=2).sort((a,b)=>b.onRoster.length-a.onRoster.length||b.spend-a.spend);
  hot.forEach((h,i)=>h.rank=i+1);
  const statsById={};stats.forEach(s=>statsById[s.b.id]=s);
  return cache={key,roster,rosterSet,stats,statsById,sponsoring,hot};
}

/* pairing score: how well a roster creator fits a brand, with the reasons shown to the user */
function scorePair(c,st){
  const b=st.b,why=[];let score=0;
  if(c.niche===b.industry){score+=35;why.push(['Same niche: '+c.niche,1])}else why.push(['Different niche ('+c.niche+')',0]);
  if(c.country===b.country){score+=12;why.push(['Based in '+c.country+' like the brand',1])}
  const sizeFit=Math.max(0,1-Math.abs(Math.log10(c.followers/(st.medF||c.followers)))/1.2);
  score+=Math.round(22*sizeFit);
  if(sizeFit>.6)why.push(['Similar size to creators they pay ('+short(st.medF)+')',1]);else if(sizeFit<.25)why.push([c.followers>st.medF?'Bigger than their usual creators':'Smaller than their usual creators',0]);
  const erPts=Math.min(18,c.er*3.2);score+=Math.round(erPts);
  if(c.er>=4)why.push(['Strong engagement, '+c.er+'%',1]);
  if(st.medFee){
    const ratio=c.rate/st.medFee;
    if(ratio<=1.15){score+=13;why.push(['Rate '+fmt(c.rate)+' AED fits their usual '+fmt(st.medFee)+' AED',1])}
    else if(ratio<=1.6){score+=6;why.push(['Rate a little above their usual fee',0])}
    else why.push(['Rate well above their usual fee',0]);
  }
  if(c.fake<=8){score+=Math.round((8-c.fake)/2);}
  return{c,score:Math.min(99,score),why};
}
function pairsFor(st){
  const I=intel();const paid=new Set(st.paid.map(c=>c.id));
  return I.roster.filter(c=>!paid.has(c.id)).map(c=>scorePair(c,st)).sort((a,b)=>b.score-a.score||b.c.er-a.c.er);
}
function alsoFit(st){
  const I=intel();const mine=new Set(st.onRoster.map(c=>c.id));
  return I.sponsoring.filter(o=>o!==st&&(o.b.industry===st.b.industry||o.onRoster.some(c=>mine.has(c.id))))
    .map(o=>({o,shared:o.onRoster.filter(c=>mine.has(c.id)).length})).sort((a,b)=>b.shared-a.shared||b.o.onRoster.length-a.o.onRoster.length).slice(0,6);
}

/* generated emails */
const greet=b=>({'Marketing manager':'Hi marketing team','Brand manager':'Hi brand team','Founder':'Hi','Social media lead':'Hi social team','PR agency':'Hi team'}[b.contact]||'Hi');
function pitchEmail(st){
  const b=st.b,picks=pairsFor(st).slice(0,3).map(p=>p.c),known=st.onRoster.slice(0,2).map(c=>c.handle);
  return `To: ${b.contact}, ${b.name}
Subject: ${picks.length} ${b.industry.toLowerCase()} creators your audience already follows

${greet(b)} at ${b.name},

I saw that ${b.name} has worked with ${known.join(' and ')} this year. I run Reachbook, a small influencer brokerage in the UAE, and we manage ${b.industry.toLowerCase()} creators with very similar audiences.

Three who fit you well:
${picks.map(c=>`- ${c.handle}: ${short(c.followers)} followers on ${c.platform}, ${c.er}% engagement, about ${fmt(c.rate)} AED per post`).join('\n')}

Their rates sit close to what you usually pay, and they are free in the next four weeks. Could we have 15 minutes next week so I can send a short proposal?

Best regards,
Ibrahim Ammar
Reachbook`;
}
function creatorEmail(c,st){
  return `To: ${c.name} (${c.handle})
Subject: Paid ${c.platform} post for ${st.b.name}

Hi ${c.name.split(' ')[0]},

${st.b.name} is planning its next ${st.b.industry.toLowerCase()} campaign in ${st.b.country}, and your content is a close match for the creators they already work with.

They usually pay around ${fmt(st.medFee)} AED for one post from accounts your size. Would you be open to it? If yes, send me your media kit and your free dates in the next month.

Thanks,
Ibrahim, Reachbook`;
}

/* ---------- overview ---------- */
function overview(){
  const I=intel(),deals=S.deals;
  const reached=deals.filter(d=>d.stage!=='Screened');
  const replied=reached.filter(d=>['Replied','Negotiating','Signed'].includes(d.stage)||(d.stage==='Lost'&&d.repliedBeforeLost));
  const rate=reached.length?Math.round(100*replied.length/reached.length):0;
  const signedVal=deals.filter(d=>d.stage==='Signed'&&d.kind==='brand').reduce((s,d)=>s+d.value,0);
  const ip=inPipeline();const drafts=I.hot.filter(h=>!ip.has(h.b.id)).length;
  const order=['Contacted','Replied','Negotiating','Signed'];
  const reachedStage=s=>deals.filter(d=>order.indexOf(d.stage)>=order.indexOf(s)).length;
  const fun=order.map(s=>[s,s==='Contacted'?reached.length:reachedStage(s)]);
  const max=fun[0][1]||1;
  let funnel='';
  fun.forEach(([s,n],i)=>{
    funnel+=`<div class="frow"><span>${s}</span><div class="fbar" style="width:${Math.max(2,100*n/max)}%;background:${COLOR[s]}"></div><span class="num">${n}</span></div>`;
    if(i<fun.length-1&&n)funnel+=`<div class="conv">${Math.round(100*fun[i+1][1]/n)}% move on to ${fun[i+1][0].toLowerCase()}</div>`;
  });
  const weeks=Array(12).fill(0);
  deals.forEach(d=>{const w=Math.floor(daysSince(d.touched)/7);if(w<12)weeks[11-w]++});
  const wmax=Math.max(...weeks,1);
  const bars=weeks.map(v=>`<div style="height:${100*v/wmax}%" title="${v} contacts"><span>${v}</span></div>`).join('');
  const wl=weeks.map((_,i)=>`<span>${i===11?'now':'-'+(11-i)}</span>`).join('');
  const due=deals.filter(d=>['Contacted','Replied','Negotiating'].includes(d.stage)&&daysSince(d.touched)>=14).sort((a,b)=>a.touched.localeCompare(b.touched)).slice(0,7);
  const nm={};deals.filter(d=>d.kind==='creator'&&d.stage!=='Lost').forEach(d=>{const n=byId[d.ref].niche;nm[n]=(nm[n]||0)+1});
  const nl=Object.entries(nm).sort((a,b)=>b[1]-a[1]);const nmax=nl.length?nl[0][1]:1;
  view.innerHTML=`
  <div class="head"><div><h1>Overview</h1><p>Where the brokerage stands on ${D.today.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}.</p></div></div>
  <div class="kpis">
    <div class="kpi"><b>${fmt(I.roster.length)}</b><span>qualified creators on the roster</span><button data-go="creators" data-pass="1">View roster</button></div>
    <div class="kpi amber"><b>${fmt(I.hot.length)}</b><span>hot-lead brands, already paying 2 or more of them</span><button data-go="brands">See the brands</button></div>
    <div class="kpi blue"><b>${fmt(drafts)}</b><span>pitch emails ready to send</span><button data-go="pairings">Open pairings</button></div>
    <div class="kpi ink"><b>${rate}%</b><span>reply rate on outreach so far</span><button data-go="pipeline">Open pipeline</button></div>
  </div>
  <section class="panel"><h2>Your funnel</h2><p class="sub">From every creator found down to emails you can send today.</p>
    <div class="strip">
      <div class="step"><b>${fmt(D.creators.length)}</b><span>creators found</span></div>
      <div class="step"><b>${fmt(I.roster.length)}</b><span>pass your rules</span></div>
      <div class="step"><b>${fmt(I.sponsoring.length)}</b><span>brands already pay them</span></div>
      <div class="step"><b>${fmt(I.hot.length)}</b><span>pay two or more: hot leads</span></div>
      <div class="step"><b>${fmt(drafts)}</b><span>pitches drafted, not yet sent</span></div>
    </div>
    <div class="cta-row"><button class="btn" data-go="playbook">Open the step-by-step playbook</button><p>Twelve steps from finding creators to getting paid. ${S.done.length} of 12 marked done.</p></div>
  </section>
  <div class="split" style="margin-top:16px">
    <section class="panel"><h2>Conversion funnel</h2><p class="sub">Each contact counts in every stage it has reached.</p><div class="funnel">${funnel}</div></section>
    <section class="panel"><h2>Follow-ups due</h2><p class="sub">Open contacts with no touch in two weeks or more.</p>
      <ul class="list">${due.map(d=>`<li><span><button data-open="${d.id}">${esc(title(d))}</button><br><small style="color:var(--muted)">${d.stage}, via ${d.channel}</small></span><span class="late">${daysSince(d.touched)} days</span></li>`).join('')||'<li>Nothing is overdue. Every open contact was touched in the last two weeks.</li>'}</ul></section>
    <section class="panel"><h2>Outreach per week</h2><p class="sub">Last touch on each contact, by week.</p><div class="weeks">${bars}</div><div class="wlabels">${wl}</div></section>
    <section class="panel"><h2>Active creators by niche</h2><p class="sub">Excludes lost contacts.</p><div class="niches">${nl.map(([n,v])=>`<span>${n}</span><i style="width:${100*v/nmax}%"></i><b>${v}</b>`).join('')}</div>
      <p style="margin:14px 0 0;color:var(--muted);font-size:14px">Signed brand value: <b style="color:var(--ink)">${fmt(signedVal)} AED</b></p></section>
  </div>`;
}

/* ---------- playbook ---------- */
const STEPS=[
 {t:'Find right-sized creators',go:'creators',lede:'Start wide: every creator in the Gulf who posts in a niche brands pay for.',
  do:'Pull creators by niche and country, and keep the ones between 10k and 1.5M followers. Smaller accounts rarely get paid, and bigger ones are signed by agencies already.',
  ch:'Follower counts alone lie. Two accounts with 200k followers can be worth ten times different amounts.',
  by:'Record engagement and fake-follower share next to followers from day one, so the next step can filter on them.',
  ai:'Have a model tag each creator\'s niche from their last 12 captions instead of trusting the bio.',
  live:I=>`${fmt(D.creators.length)} creators are in the database.`},
 {t:'Qualify on engagement and fake followers',go:'rules',lede:'Turn a long list into a roster you would put your name behind.',
  do:'Set rules: engagement of at least 1.5%, no more than 20% suspected fake followers, a contact email, and the niches and countries you sell.',
  ch:'Strict rules empty the roster, and loose rules fill it with accounts brands will reject.',
  by:'Watch the "Why records fail" chart while you change one rule at a time, and stop when the biggest failure reason is one you agree with.',
  ai:'Flag sudden follower jumps in the growth history: they are the clearest sign of bought followers.',
  live:I=>`${fmt(I.roster.length)} creators pass your current rules.`},
 {t:'Mine who sponsors them',go:'brands',lede:'The best leads are brands that already pay creators like yours.',
  do:'For every roster creator, record each sponsored post: which brand, when, and the fee where it is known.',
  ch:'Sponsored posts are not always labelled, so some deals stay hidden.',
  by:'Look for discount codes, tagged brand accounts and "#ad" in captions. One labelled post is enough to start a brand record.',
  ai:'Classify captions as sponsored or not, and pull the brand name out of the text.',
  live:I=>`${fmt(D.sponsorships.length)} sponsored posts link ${fmt(I.sponsoring.length)} brands to your roster.`},
 {t:'Rank hot-lead brands',go:'brands',lede:'A brand that pays two of your creators will probably pay a third.',
  do:'Count how many roster creators each brand already pays, and sort by that count, then by total spend.',
  ch:'Big spenders are also chased by every other agency.',
  by:'Prefer brands with recent posts and mid-sized fees. They have a budget and fewer agencies around them.',
  ai:'Predict which brands will post again this quarter from how often they posted before.',
  live:I=>`${fmt(I.hot.length)} brands already pay two or more of your creators.`},
 {t:'Find the right contact',go:'brands',lede:'A good pitch sent to info@ is a pitch nobody reads.',
  do:'Find the person who signs influencer budgets: usually the marketing manager, the brand manager or the founder in smaller companies.',
  ch:'Many Gulf brands route campaigns through a PR agency, so the brand never sees your email.',
  by:'When the contact is a PR agency, pitch the agency. They need creators too, and they renew every quarter.',
  ai:'Draft a short LinkedIn connection note for the contact before you email.',
  live:I=>{const n=I.hot.filter(h=>h.b.contact==='PR agency').length;return `${n} of your hot leads work through a PR agency.`}},
 {t:'Send the pitch',go:'brands',lede:'Lead with creators they already trust, then offer new ones.',
  do:'Name the creators they already paid, offer three similar ones with followers, engagement and rate, and ask for 15 minutes.',
  ch:'Generic pitches read like spam and get no reply.',
  by:'Every pitch here is built from that brand\'s own sponsorship history, so no two pitches are the same.',
  ai:'Rewrite the pitch in Arabic for brands whose posts are mostly in Arabic.',
  live:I=>{const ip=inPipeline();return `${I.hot.filter(h=>!ip.has(h.b.id)).length} pitches are ready to copy.`}},
 {t:'Line up creators and rates',go:'pairings',lede:'Before the brand replies, know who you will offer and at what price.',
  do:'For each hot lead, pick creators in the same niche, of a similar size, with rates near what the brand already pays.',
  ch:'Creators change rates and dates, and a brand that waits a week will not wait two.',
  by:'Message the top three creators the same day you pitch the brand, so you can answer with confirmed names.',
  ai:'Rank creators with a fit score that explains itself, like the one on the Pairings tab.',
  live:I=>`Pairings are scored for ${fmt(I.hot.length)} hot-lead brands.`},
 {t:'Build the proposal',go:'pairings',lede:'One page: who, what, when, how much.',
  do:'List the creators, the deliverables (posts, stories, reels), the dates, and the total with your commission included.',
  ch:'Brands compare your total with what they paid creators directly.',
  by:'Show the creator fees next to your service: briefing, approvals, reporting. Charge 15 to 20% on top.',
  ai:'Generate the proposal PDF from the pairing you picked.',
  live:()=>`Open a brand on the Pairings tab to see the creators and fees for its proposal.`},
 {t:'Agree terms',go:'pipeline',lede:'Write down what "done" means before anything is posted.',
  do:'Agree deliverables, posting dates, usage rights, payment terms and what happens if a post is late.',
  ch:'Usage rights are where most disputes start.',
  by:'Use one short template agreement for every deal, and change only dates and amounts.',
  ai:'Check the signed agreement against the proposal and list any differences.',
  live:()=>`${S.deals.filter(d=>d.stage==='Negotiating').length} contacts are in negotiation.`},
 {t:'Run the campaign',go:'pipeline',lede:'Your job now is to make sure nothing surprises the brand.',
  do:'Send each creator the brief, approve drafts before posting, and confirm every post goes live on its date.',
  ch:'One late or off-brand post can lose the client.',
  by:'Log each step on the contact\'s history in the pipeline, so anyone can see where every post stands.',
  ai:'Check draft captions against the brief for missing hashtags or claims the brand cannot make.',
  live:()=>`${S.deals.filter(d=>d.stage==='Signed').length} contacts are signed.`},
 {t:'Report and get paid',go:'overview',lede:'Numbers, not adjectives.',
  do:'Collect reach, views, engagement and link clicks 7 days after each post, send one report, then invoice.',
  ch:'Creators share screenshots late, and brands pay late without a report.',
  by:'Ask for the insight screenshots in the agreement itself, due 7 days after posting.',
  ai:'Read the numbers off the screenshots and fill the report automatically.',
  live:()=>{const v=S.deals.filter(d=>d.stage==='Signed'&&d.kind==='brand').reduce((s,d)=>s+d.value,0);return `${fmt(v)} AED in signed brand value.`}},
 {t:'Follow up for the next campaign',go:'overview',lede:'The second deal with a brand costs a tenth of the first.',
  do:'Two weeks after the report, send what worked best and suggest the next campaign date.',
  ch:'Busy months pass and the brand books another agency.',
  by:'Keep a follow-up list of contacts with no touch for 14 days, and clear it every Monday.',
  ai:'Draft each follow-up from the campaign report so it opens with their best result.',
  live:()=>`${S.deals.filter(d=>['Contacted','Replied','Negotiating'].includes(d.stage)&&daysSince(d.touched)>=14).length} follow-ups are due now.`},
];
let pbStep=0;
function playbook(){
  const I=intel(),s=STEPS[pbStep],done=S.done.includes(pbStep);
  view.innerHTML=`<div class="head"><div><h1>Playbook</h1><p>How the brokerage turns a list of creators into paid campaigns. Each step links to the tab where you do it.</p></div></div>
  <div class="pb">
    <nav class="panel" aria-label="Playbook steps" style="padding:0">
      <ol class="pb-steps">${STEPS.map((x,i)=>`<li class="${S.done.includes(i)?'done':''}"><button data-step="${i}" ${i===pbStep?'aria-current="step"':''}><span class="n">${S.done.includes(i)?'✓':i+1}</span>${esc(x.t)}</button></li>`).join('')}</ol>
      <p class="pb-progress">${S.done.length} of 12 done</p><div class="progress"><i style="width:${100*S.done.length/12}%"></i></div>
    </nav>
    <article class="panel pb-main">
      <p style="margin:0;color:var(--muted);font-weight:700">Step ${pbStep+1} of 12</p>
      <h2>${esc(s.t)}</h2><p class="lede">${esc(s.lede)}</p>
      <div class="boxes">
        <div class="box wide"><h3>Do this</h3><p>${esc(s.do)}</p></div>
        <div class="box challenge"><h3>The challenge</h3><p>${esc(s.ch)}</p></div>
        <div class="box bypass"><h3>How to get past it</h3><p>${esc(s.by)}</p></div>
        <div class="box ai wide"><h3>Where AI helps</h3><p>${esc(s.ai)}</p></div>
      </div>
      <div class="live"><p>${esc(s.live(I))}</p><button class="btn sm" data-go="${s.go}">Do it in ${s.go[0].toUpperCase()+s.go.slice(1)}</button></div>
      <div class="pb-nav">
        <button class="btn ghost" id="pbPrev" ${pbStep?'':'disabled'}>Previous step</button>
        <button class="btn ghost" id="pbDone">${done?'Mark as not done':'Mark this step done'}</button>
        <button class="btn" id="pbNext" ${pbStep<11?'':'disabled'}>Next step</button>
      </div>
    </article>
  </div>`;
  view.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{pbStep=+b.dataset.step;playbook();wire();view.querySelector('.pb-main h2').scrollIntoView({block:'nearest'})});
  $('#pbPrev').onclick=()=>{pbStep--;playbook();wire()};
  $('#pbNext').onclick=()=>{pbStep++;playbook();wire()};
  $('#pbDone').onclick=()=>{S.done=done?S.done.filter(x=>x!==pbStep):[...S.done,pbStep];save();const was=done;if(!was&&pbStep<11)pbStep++;playbook();wire();toast(was?'Step reopened':'Step marked done')};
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
      ${items.length===0?'<p style="color:var(--muted);font-size:13px;margin:6px 4px">Drag a contact here.</p>':''}
    </section>`}).join('');
  view.innerHTML=`<div class="head"><div><h1>Pipeline</h1><p>Drag a contact to another stage, or open it to log a touch.</p></div>
    <div class="tools"><input class="input" id="pq" type="search" placeholder="Search contacts" value="${esc(pf.q)}" aria-label="Search contacts">
    <select class="input" id="pk" aria-label="Contact type"><option value="all">Creators and brands</option><option value="creator">Creators only</option><option value="brand">Brands only</option></select></div></div>
    <div class="board">${cols}</div>`;
  $('#pk').value=pf.kind;
  $('#pq').oninput=e=>{pf.q=e.target.value;const pos=e.target.selectionStart;pipeline();wire();const i=$('#pq');i.focus();i.setSelectionRange(pos,pos)};
  $('#pk').onchange=e=>{pf.kind=e.target.value;pipeline();wire()};
  view.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{expanded[b.dataset.more]=true;pipeline();wire()});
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
function newDeal(kind,ref,stage,note,value=0,channel='Email'){
  const d={id:'D'+String(++S.seq).padStart(3,'0'),kind,ref,stage,channel,touched:todayStr,value,notes:[{date:todayStr,text:note}]};
  S.deals.push(d);return d;
}
const budgetValue=b=>({'Under 10k AED':6000,'10k to 50k AED':22000,'50k+ AED':60000}[b.budget]);

/* ---------- deal drawer ---------- */
let lastFocus=null;
function openDeal(id){
  const d=S.deals.find(x=>x.id===id),r=byId[d.ref];lastFocus=document.activeElement;
  const info=d.kind==='brand'?[['Industry',r.industry],['Country',r.country],['Budget',r.budget],['Contact',r.contact],['Deal value',fmt(d.value)+' AED']]
    :[['Name',r.name],['Platform',r.platform],['Niche',r.niche],['Country',r.country],['Followers',fmt(r.followers)],['Engagement',r.er+'%'],['Suspected fake',r.fake+'%'],['Est. rate',fmt(r.rate)+' AED'],['Brands paying',String((spByCreator[r.id]||[]).length)]];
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
  const close=()=>{dr.hidden=true;document.removeEventListener('keydown',onKey);lastFocus&&lastFocus.focus()};
  const onKey=e=>{if(e.key==='Escape')close()};
  document.addEventListener('keydown',onKey);
  $('#dClose').onclick=close;$('#dClose').focus();
  $('#dStage').onchange=e=>{moveDeal(d.id,e.target.value);openDeal(d.id)};
  $('#dLog').onclick=()=>{const t=$('#dNote').value.trim();d.notes.push({date:todayStr,text:t||'Touch logged'});d.touched=todayStr;save();render();openDeal(d.id);toast('Touch logged')};
}

/* ---------- screening rules ---------- */
function rules(){
  const R=S.rules;
  const chip=(name,vals,sel)=>vals.map(v=>`<label><input type="checkbox" name="${name}" value="${v}" ${sel.includes(v)?'checked':''}>${v}</label>`).join('');
  view.innerHTML=`<div class="head"><div><h1>Screening rules</h1><p>A creator joins the roster only when it passes every rule. Brands, pairings and pitches update as you change them.</p></div></div>
  <div class="rules">
    <form class="panel" id="rf">
      <div class="field"><label for="minF">Minimum followers</label><input class="input" id="minF" type="number" min="0" step="1000" value="${R.minF}"></div>
      <div class="field"><label for="maxF">Maximum followers</label><input class="input" id="maxF" type="number" min="0" step="10000" value="${R.maxF}"><small>Very large accounts usually sit outside a small brokerage's budget.</small></div>
      <div class="field"><label for="minEr">Minimum engagement rate, %</label><input class="input" id="minEr" type="number" min="0" step="0.1" value="${R.minEr}"></div>
      <div class="field"><label for="maxFake">Maximum suspected fake followers, %</label><input class="input" id="maxFake" type="number" min="0" max="100" step="1" value="${R.maxFake}"></div>
      <div class="field"><label><input type="checkbox" id="needEmail" ${R.needEmail?'checked':''}> Must have a contact email</label></div>
      <div class="field"><label>Niches</label><div class="checks">${chip('niche',D.NICHE,R.niches)}</div></div>
      <div class="field"><label>Countries</label><div class="checks">${chip('country',D.COUNTRY,R.countries)}</div></div>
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
  const ip=inPipeline();const best=pass.filter(c=>!ip.has(c.id)).sort((a,b)=>b.er*Math.log(b.followers)-a.er*Math.log(a.followers));
  const fl=Object.entries(fails).sort((a,b)=>b[1]-a[1]);
  const I=intel();
  $('#rOut').innerHTML=`<section class="panel"><div class="big">${fmt(pass.length)} <small>of ${fmt(D.creators.length)} creators pass</small></div>
    <p style="margin:8px 0 0;color:var(--muted)">That gives ${fmt(I.hot.length)} hot-lead brands.</p>
    <h2 style="margin-top:18px">Why records fail</h2><p class="sub">A record can fail more than one rule.</p>
    <div class="fails">${fl.map(([k,v])=>`<span>${k}</span><i style="width:${100*v/D.creators.length}%"></i><b style="text-align:right">${fmt(v)}</b>`).join('')||'<span>No record fails. Your rules let everything through.</span>'}</div></section>
    <section class="panel" style="margin-top:16px"><h2>Best matches not yet in the pipeline</h2><p class="sub">Ranked by engagement weighted by reach.</p>
    <ul class="list">${best.slice(0,8).map(c=>`<li><span><b>${esc(c.handle)}</b> <small style="color:var(--muted)">${c.platform}, ${c.niche}, ${c.country}</small></span><span>${short(c.followers)}, ${c.er}%</span></li>`).join('')||'<li>No new creators pass these rules. Loosen a rule to see more.</li>'}</ul>
    <div style="margin-top:12px"><button class="btn" id="addTop" ${best.length?'':'disabled'}>Add top ${Math.min(20,best.length)} to the pipeline</button></div></section>`;
  const b=$('#addTop');if(b)b.onclick=()=>{best.slice(0,20).forEach(c=>newDeal('creator',c.id,'Screened','Added after passing screening',0,c.email?'Email':'Instagram DM'));save();toast(`${Math.min(20,best.length)} creators added to Screened`);results()};
}

/* ---------- creators ---------- */
let ct={q:'',platform:'',niche:'',country:'',status:'',sort:'followers',dir:-1,page:0};
function creators(){
  const q=ct.q.toLowerCase(),ip=inPipeline();
  const paidBy=c=>(spByCreator[c.id]||[]).length;
  let rows=D.creators.filter(c=>(!q||c.handle.includes(q)||c.name.toLowerCase().includes(q))&&(!ct.platform||c.platform===ct.platform)&&(!ct.niche||c.niche===ct.niche)&&(!ct.country||c.country===ct.country)&&(!ct.status||(ct.status==='pass')===passes(c)));
  const val=(c,k)=>k==='paid'?paidBy(c):c[k];
  rows.sort((a,b)=>{const x=val(a,ct.sort),y=val(b,ct.sort);return(x>y?1:x<y?-1:0)*ct.dir});
  const pages=Math.max(1,Math.ceil(rows.length/50));ct.page=Math.min(ct.page,pages-1);
  const opt=(arr,v,label)=>`<option value="">${label}</option>`+arr.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('');
  const th=(k,l,num)=>`<th class="${num?'num':''}" aria-sort="${ct.sort===k?(ct.dir>0?'ascending':'descending'):'none'}"><button data-sort="${k}">${l}${ct.sort===k?(ct.dir>0?' ▲':' ▼'):''}</button></th>`;
  view.innerHTML=`<div class="head"><div><h1>Creators</h1><p>${fmt(rows.length)} of ${fmt(D.creators.length)} records shown.</p></div>
    <div class="tools"><input class="input" id="cq" type="search" placeholder="Search name or handle" value="${esc(ct.q)}" aria-label="Search creators">
    <select class="input" data-f="platform" aria-label="Platform">${opt(D.PLATFORM,ct.platform,'All platforms')}</select>
    <select class="input" data-f="niche" aria-label="Niche">${opt(D.NICHE,ct.niche,'All niches')}</select>
    <select class="input" data-f="country" aria-label="Country">${opt(D.COUNTRY,ct.country,'All countries')}</select>
    <select class="input" data-f="status" aria-label="Screening result"><option value="">Roster and rejected</option><option value="pass" ${ct.status==='pass'?'selected':''}>On the roster</option><option value="fail" ${ct.status==='fail'?'selected':''}>Rejected by rules</option></select></div></div>
  <div class="tablewrap"><table><thead><tr>${th('handle','Handle')}${th('platform','Platform')}${th('niche','Niche')}${th('country','Country')}${th('followers','Followers',1)}${th('er','Engagement %',1)}${th('fake','Fake %',1)}${th('rate','Est. rate AED',1)}${th('paid','Brands paying',1)}<th>Size</th><th>Screening</th><th></th></tr></thead>
  <tbody>${rows.slice(ct.page*50,ct.page*50+50).map(c=>{const ok=passes(c),has=ip.has(c.id),size=c.followers<100000?'Under 100k':c.followers<1000000?'100k to 1M':'1M to 2M';return`<tr><td><b>${esc(c.handle)}</b><br><small style="color:var(--muted)">${esc(c.name)}</small></td><td>${c.platform}</td><td>${c.niche}</td><td>${c.country}</td><td class="num">${fmt(c.followers)}</td><td class="num">${c.er}</td><td class="num">${c.fake}</td><td class="num">${fmt(c.rate)}</td><td class="num">${paidBy(c)||''}</td><td><span class="badge ${c.followers<100000?'green':c.followers<1000000?'':'amber'}">${size}</span></td><td><span class="${ok?'pass':'fail'}">${ok?'Roster':'Rejected'}</span></td><td><button class="mini" data-add="${c.id}" ${has||!ok?'disabled':''}>${has?'In pipeline':ok?'Add to pipeline':'Blocked by rules'}</button></td></tr>`}).join('')||'<tr><td colspan="12">No creator matches these filters. Clear a filter to see more.</td></tr>'}</tbody></table>
  <div class="pager"><span>Page ${ct.page+1} of ${pages}</span><button class="btn ghost sm" id="prev" ${ct.page?'':'disabled'}>Previous</button><button class="btn ghost sm" id="next" ${ct.page<pages-1?'':'disabled'}>Next</button></div></div>`;
  const re=()=>{creators();wire()};
  $('#cq').oninput=e=>{ct.q=e.target.value;ct.page=0;const pos=e.target.selectionStart;re();const i=$('#cq');i.focus();i.setSelectionRange(pos,pos)};
  view.querySelectorAll('[data-f]').forEach(s=>s.onchange=()=>{ct[s.dataset.f]=s.value;ct.page=0;re()});
  view.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{const k=b.dataset.sort;ct.dir=ct.sort===k?-ct.dir:(k==='paid'||typeof D.creators[0][k]==='number'?-1:1);ct.sort=k;re()});
  view.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const c=byId[b.dataset.add];newDeal('creator',c.id,'Screened','Added from the creator list',0,c.email?'Email':'Instagram DM');save();toast(c.handle+' added to Screened');re()});
  $('#prev').onclick=()=>{ct.page--;re()};$('#next').onclick=()=>{ct.page++;re()};
}

/* ---------- brands ---------- */
let bt={mode:'hot',q:'',industry:'',budget:'',page:0,shown:12};
function brands(){
  const I=intel(),ip=inPipeline();
  const seg=`<div class="seg" role="group" aria-label="Brand list"><button data-mode="hot" aria-pressed="${bt.mode==='hot'}">Hot leads (${I.hot.length})</button><button data-mode="all" aria-pressed="${bt.mode==='all'}">All brands (${fmt(D.brands.length)})</button></div>`;
  if(bt.mode==='hot'){
    const q=bt.q.toLowerCase();
    const list=I.hot.filter(h=>(!q||h.b.name.toLowerCase().includes(q))&&(!bt.industry||h.b.industry===bt.industry));
    view.innerHTML=`<div class="head"><div><h1>Brands</h1><p>Ranked by how many roster creators each brand already pays. Each card has a pitch built from that brand's own history.</p></div>
      <div class="tools">${seg}<input class="input" id="bq" type="search" placeholder="Search brands" value="${esc(bt.q)}" aria-label="Search brands">
      <select class="input" id="bi" aria-label="Industry"><option value="">All industries</option>${D.NICHE.map(n=>`<option ${n===bt.industry?'selected':''}>${n}</option>`).join('')}</select></div></div>
      <div class="leads">${list.slice(0,bt.shown).map(h=>{const d=dealFor(h.b.id);return`<article class="lead">
        <div class="lead-top"><div><h3>${esc(h.b.name)}</h3><p class="meta" style="margin:0">${h.b.industry}, ${h.b.country}. Contact: ${h.b.contact}. Budget ${h.b.budget}.</p></div><span class="rank">Rank ${h.rank}</span></div>
        <div class="stat-row"><span><b>${h.onRoster.length}</b>roster creators paid</span><span><b>${fmt(h.spend)} AED</b>spent on creators</span><span><b>${fmt(h.medFee)} AED</b>usual fee</span><span><b>${h.last}</b>last post</span></div>
        <div class="chips">${h.onRoster.slice(0,5).map(c=>`<span class="chip">${esc(c.handle)}</span>`).join('')}${h.onRoster.length>5?`<span class="chip">and ${h.onRoster.length-5} more</span>`:''}</div>
        <div class="mail-head"><span>Pitch email</span><button class="btn ghost sm" data-copy="${h.b.id}">Copy email</button></div>
        <pre class="mail">${esc(pitchEmail(h))}</pre>
        <div class="actions"><button class="btn sm" data-pitch="${h.b.id}" ${d?'disabled':''}>${d?'In pipeline: '+d.stage:'Mark pitch sent'}</button><button class="btn ghost sm" data-pair="${h.b.id}">See pairing</button></div>
      </article>`}).join('')||'<p class="panel">No hot leads match. Clear the search, or loosen the rules so more creators join the roster.</p>'}</div>
      ${list.length>bt.shown?`<div style="text-align:center;margin-top:16px"><button class="btn ghost" id="moreLeads">Show ${Math.min(12,list.length-bt.shown)} more of ${list.length-bt.shown}</button></div>`:''}`;
    view.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(pitchEmail(I.statsById[b.dataset.copy]),'Pitch email'));
    view.querySelectorAll('[data-pitch]').forEach(b=>b.onclick=()=>{const h=I.statsById[b.dataset.pitch];newDeal('brand',h.b.id,'Contacted','Pitch email sent: '+h.onRoster.length+' roster creators named',budgetValue(h.b));save();toast(h.b.name+' moved to Contacted');brands();wire()});
    view.querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>{pairSel=b.dataset.pair;go('pairings')});
    const m=$('#moreLeads');if(m)m.onclick=()=>{bt.shown+=12;brands();wire()};
    $('#bq').oninput=e=>{bt.q=e.target.value;bt.shown=12;const pos=e.target.selectionStart;brands();wire();const i=$('#bq');i.focus();i.setSelectionRange(pos,pos)};
    $('#bi').onchange=e=>{bt.industry=e.target.value;bt.shown=12;brands();wire()};
  }else{
    const q=bt.q.toLowerCase();
    const rows=D.brands.filter(b=>(!q||b.name.toLowerCase().includes(q))&&(!bt.industry||b.industry===bt.industry)&&(!bt.budget||b.budget===bt.budget));
    const pages=Math.max(1,Math.ceil(rows.length/50));bt.page=Math.min(bt.page,pages-1);
    const stageOf={};S.deals.forEach(d=>{if(d.kind==='brand')stageOf[d.ref]=d.stage});
    view.innerHTML=`<div class="head"><div><h1>Brands</h1><p>${fmt(rows.length)} of ${fmt(D.brands.length)} records shown.</p></div>
      <div class="tools">${seg}<input class="input" id="bq" type="search" placeholder="Search brands" value="${esc(bt.q)}" aria-label="Search brands">
      <select class="input" id="bi" aria-label="Industry"><option value="">All industries</option>${D.NICHE.map(n=>`<option ${n===bt.industry?'selected':''}>${n}</option>`).join('')}</select>
      <select class="input" id="bb" aria-label="Budget"><option value="">All budgets</option>${['Under 10k AED','10k to 50k AED','50k+ AED'].map(n=>`<option ${n===bt.budget?'selected':''}>${n}</option>`).join('')}</select></div></div>
    <div class="tablewrap"><table><thead><tr><th>Brand</th><th>Industry</th><th>Country</th><th>Budget</th><th>Contact</th><th class="num">Roster creators paid</th><th>Pipeline</th><th></th></tr></thead><tbody>
    ${rows.slice(bt.page*50,bt.page*50+50).map(b=>{const st=I.statsById[b.id];return`<tr><td><b>${esc(b.name)}</b></td><td>${b.industry}</td><td>${b.country}</td><td>${b.budget}</td><td>${b.contact}</td><td class="num">${st&&st.onRoster.length?st.onRoster.length:''}</td><td>${stageOf[b.id]?`<span style="color:${COLOR[stageOf[b.id]]};font-weight:700">${stageOf[b.id]}</span>`:'<span style="color:var(--muted)">Not contacted</span>'}</td><td><button class="mini" data-addb="${b.id}" ${ip.has(b.id)?'disabled':''}>${ip.has(b.id)?'In pipeline':'Add to pipeline'}</button></td></tr>`}).join('')||'<tr><td colspan="8">No brand matches these filters.</td></tr>'}
    </tbody></table><div class="pager"><span>Page ${bt.page+1} of ${pages}</span><button class="btn ghost sm" id="prev" ${bt.page?'':'disabled'}>Previous</button><button class="btn ghost sm" id="next" ${bt.page<pages-1?'':'disabled'}>Next</button></div></div>`;
    const re=()=>{brands();wire()};
    $('#bq').oninput=e=>{bt.q=e.target.value;bt.page=0;const pos=e.target.selectionStart;re();const i=$('#bq');i.focus();i.setSelectionRange(pos,pos)};
    $('#bi').onchange=e=>{bt.industry=e.target.value;bt.page=0;re()};
    $('#bb').onchange=e=>{bt.budget=e.target.value;bt.page=0;re()};
    view.querySelectorAll('[data-addb]').forEach(btn=>btn.onclick=()=>{const b=byId[btn.dataset.addb];newDeal('brand',b.id,'Screened','Added from the brand list',budgetValue(b));save();toast(b.name+' added to Screened');re()});
    $('#prev').onclick=()=>{bt.page--;re()};$('#next').onclick=()=>{bt.page++;re()};
  }
  view.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{bt.mode=b.dataset.mode;bt.page=0;brands();wire()});
}

/* ---------- pairings ---------- */
let pairSel=null,pairCreator=null;
function pairings(){
  const I=intel();
  if(!I.hot.length){view.innerHTML=`<div class="head"><div><h1>Pairings</h1></div></div><p class="panel">No hot-lead brands with your current rules. Loosen the screening rules so more creators join the roster.</p>`;return}
  if(!pairSel||!I.statsById[pairSel]||!I.hot.includes(I.statsById[pairSel]))pairSel=I.hot[0].b.id;
  const st=I.statsById[pairSel],b=st.b,pairs=pairsFor(st),top=pairs.slice(0,6);
  if(!pairCreator||!top.some(p=>p.c.id===pairCreator))pairCreator=top[0]&&top[0].c.id;
  const pc=byId[pairCreator];const also=alsoFit(st);
  view.innerHTML=`<div class="head"><div><h1>Pairings</h1><p>For each hot-lead brand: why to approach it, which roster creators to offer, and the emails to send both sides.</p></div></div>
  <div class="pair">
    <nav class="panel pair-list" aria-label="Hot-lead brands" style="padding:8px">${I.hot.map(h=>`<button data-b="${h.b.id}" ${h.b.id===pairSel?'aria-current="true"':''}><span>${esc(h.b.name)}</span><small>${h.onRoster.length} paid</small></button>`).join('')}</nav>
    <div>
      <section class="panel">
        <div class="lead-top"><div><h2 style="font-size:26px;margin:0">${esc(b.name)}</h2><p class="meta" style="margin:4px 0 0;color:var(--muted)">${b.industry}, ${b.country}. Contact: ${b.contact}. Budget ${b.budget}.</p></div><span class="rank">Rank ${st.rank} of ${I.hot.length}</span></div>
        <h3 style="font-size:16px;margin:14px 0 6px">Why partner with them</h3>
        <ul class="why">
          <li>They already paid <b>${st.onRoster.length} creators on your roster</b>: ${st.onRoster.slice(0,4).map(c=>esc(c.handle)).join(', ')}${st.onRoster.length>4?' and more':''}.</li>
          <li>They spent <b>${fmt(st.spend)} AED</b> on ${st.list.length} sponsored posts, usually about <b>${fmt(st.medFee)} AED</b> each.</li>
          <li>Their last sponsored post was on <b>${st.last}</b>${daysSince(st.last)<60?', so the budget is active now':''}.</li>
          <li>The creators they pick have around <b>${short(st.medF)}</b> followers, so you know which size to offer.</li>
        </ul>
        <p style="margin:12px 0 0;font-size:14px;color:var(--muted)">Suggested contact: the ${b.contact.toLowerCase()} at ${esc(b.name)}. Check the address on their own website before you send anything.</p>
      </section>
      <div class="pair-grid">
        <section class="panel"><h2>Connect these creators</h2><p class="sub">Roster creators they have not paid yet, scored out of 99.</p>
          ${top.map(p=>`<div class="match"><div><h4>${esc(p.c.handle)}</h4><span class="meta">${p.c.platform}, ${p.c.niche}, ${p.c.country}. ${short(p.c.followers)} followers, ${p.c.er}% engagement, ${fmt(p.c.rate)} AED</span></div>
            <div class="score">${p.score}<small>fit score</small></div>
            <div class="reasons">${p.why.map(([w,good])=>`<span class="${good?'':'minus'}">${esc(w)}</span>`).join('')}</div>
            <div style="grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost sm" data-ce="${p.c.id}" ${p.c.id===pairCreator?'aria-pressed="true"':''}>Write to this creator</button>${dealFor(p.c.id)?`<span class="badge green">In pipeline: ${dealFor(p.c.id).stage}</span>`:`<button class="btn ghost sm" data-addc="${p.c.id}">Add to pipeline</button>`}</div></div>`).join('')}
        </section>
        <div style="display:flex;flex-direction:column;gap:16px">
          <section class="panel"><div class="mail-head"><h2 style="margin:0">Pitch to ${esc(b.name)}</h2><button class="btn ghost sm" id="cpB">Copy email</button></div><pre class="mail" style="margin-top:10px">${esc(pitchEmail(st))}</pre></section>
          ${pc?`<section class="panel"><div class="mail-head"><h2 style="margin:0">Message to ${esc(pc.handle)}</h2><button class="btn ghost sm" id="cpC">Copy message</button></div><pre class="mail" style="margin-top:10px">${esc(creatorEmail(pc,st))}</pre></section>`:''}
          <section class="panel"><h2>Brands that also fit</h2><p class="sub">Same industry, or they pay the same creators.</p>
            <div class="chips">${also.map(a=>`<button class="chip" data-b="${a.o.b.id}" ${I.hot.includes(a.o)?'':'disabled'}>${esc(a.o.b.name)}${a.shared?`, ${a.shared} shared`:''}</button>`).join('')||'<span style="color:var(--muted)">No close matches.</span>'}</div></section>
        </div>
      </div>
    </div>
  </div>`;
  const re=()=>{pairings();wire()};
  view.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{pairSel=x.dataset.b;pairCreator=null;re();view.scrollIntoView({block:'start'})});
  view.querySelectorAll('[data-ce]').forEach(x=>x.onclick=()=>{pairCreator=x.dataset.ce;re()});
  view.querySelectorAll('[data-addc]').forEach(x=>x.onclick=()=>{const c=byId[x.dataset.addc];newDeal('creator',c.id,'Screened','Lined up for '+b.name,0,c.email?'Email':'Instagram DM');save();toast(c.handle+' added to Screened');re()});
  $('#cpB').onclick=()=>copy(pitchEmail(st),'Pitch email');
  const cc=$('#cpC');if(cc)cc.onclick=()=>copy(creatorEmail(pc,st),'Creator message');
}

/* ---------- routing ---------- */
const VIEWS={overview,playbook,pipeline,rules,creators,brands,pairings};
function wire(){
  view.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openDeal(b.dataset.open));
  view.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{if(b.dataset.pass){ct.status='pass';ct.page=0}go(b.dataset.go)});
}
function render(){VIEWS[current]();wire();
  document.querySelectorAll('#nav button').forEach(b=>b.toggleAttribute('aria-current',b.dataset.view===current));}
function go(v){current=v;history.replaceState(null,'','#'+v);render();view.focus({preventScroll:true});scrollTo(0,0)}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.view));
$('#reset').onclick=()=>{if(confirm('Reset all demo data? Your pipeline changes, rules and playbook progress will be cleared.')){S=fresh();cache=null;save();render();toast('Demo data reset')}};
const h=location.hash.slice(1);if(VIEWS[h])current=h;
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(VIEWS[v]&&v!==current){current=v;render()}});
render();
})();
