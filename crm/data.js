// Generates the demo database. Every record is invented: names and handles are built from word lists.
(function(global){
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const r=rng(20260412);
const pick=a=>a[Math.floor(r()*a.length)];
const weighted=(pairs)=>{let t=pairs.reduce((s,p)=>s+p[1],0),x=r()*t;for(const[v,w]of pairs){if((x-=w)<=0)return v}return pairs[0][0]};

const FIRST=['Noor','Layla','Omar','Hamad','Sara','Yousef','Mariam','Khalid','Dana','Faisal','Huda','Rashid','Aisha','Zayed','Lina','Tariq','Reem','Saeed','Hessa','Majid','Nada','Adel','Jana','Bader','Salma','Nasser','Farah','Ali','Maha','Ziad','Dalia','Karim','Rana','Hind','Saif','Amal','Fahad','Shamma','Yara','Hamdan'];
const NICHE=['Food','Beauty','Fitness','Tech','Travel','Fashion','Family','Gaming','Cars','Finance'];
const NWORD={Food:['kitchen','bites','eats','tables','spoon'],Beauty:['glow','blush','skin','lashes','muse'],Fitness:['lifts','moves','fit','reps','stride'],Tech:['bytes','gadgets','unboxed','circuit','pixels'],Travel:['roams','maps','wander','passport','dunes'],Fashion:['threads','style','closet','fits','abaya'],Family:['mama','house','littles','home','days'],Gaming:['plays','arena','clutch','respawn','lobby'],Cars:['garage','drives','revs','torque','gears'],Finance:['money','saves','dirham','ledger','wallet']};
const PLATFORM=[['Instagram',46],['TikTok',32],['YouTube',12],['Snapchat',10]];
const COUNTRY=[['UAE',34],['Saudi Arabia',27],['Egypt',13],['Kuwait',8],['Qatar',6],['Jordan',5],['Oman',4],['Bahrain',3]];

const creators=[];
for(let i=0;i<5712;i++){
  const niche=pick(NICHE),first=pick(FIRST);
  const followers=Math.round(Math.exp(8.6+r()*5.9));                     // about 5k to 2.2M
  const tierEr=followers<20000?7:followers<100000?4.6:followers<500000?2.8:1.6;
  const er=Math.max(.3,+(tierEr*(.35+r()*1.3)).toFixed(2));
  const fake=+(weighted([[3,5],[9,6],[18,3],[32,1.4]])+r()*9).toFixed(1);
  creators.push({
    id:'C'+String(i+1).padStart(4,'0'),
    name:first+' '+String.fromCharCode(65+Math.floor(r()*26))+'.',
    handle:'@'+first.toLowerCase()+(r()<.5?'.':'_')+pick(NWORD[niche])+(r()<.3?Math.floor(r()*99):''),
    platform:weighted(PLATFORM),niche,country:weighted(COUNTRY),
    followers,er,fake,email:r()<.68,
    rate:Math.round(followers*(.012+r()*.02)/50)*50+300
  });
}

// handles are unique on every platform, so number any repeats
const seen={};creators.forEach(c=>{if(seen[c.handle]){let k=2;while(seen[c.handle+k])k++;c.handle+=k}seen[c.handle]=1});

const B1=['Saf','Najm','Dar','Bahr','Rimal','Qamar','Sahab','Nakhla','Lulu','Murjan','Wadi','Jazeera','Falak','Sidra','Burj','Ghaf','Areej','Zahra','Thuraya','Oud'];
const B2=['Foods','Labs','Studio','Trading','Cosmetics','Motors','Fitness Club','Electronics','Travel','Boutique','Coffee','Bank','Games','Perfumes','Kids','Home'];
const B2N={Foods:'Food',Labs:'Tech',Studio:'Fashion',Trading:'Family',Cosmetics:'Beauty',Motors:'Cars','Fitness Club':'Fitness',Electronics:'Tech',Travel:'Travel',Boutique:'Fashion',Coffee:'Food',Bank:'Finance',Games:'Gaming',Perfumes:'Beauty',Kids:'Family',Home:'Family'};
const brands=[];const used=new Set();
while(brands.length<964){
  const a=pick(B1),b=pick(B2),name=a+' '+b+(r()<.35?' '+pick(['Co.','Group','& Sons','ME','Gulf']):'');
  if(used.has(name))continue;used.add(name);
  brands.push({id:'B'+String(brands.length+1).padStart(3,'0'),name,industry:B2N[b],country:weighted(COUNTRY),
    budget:weighted([['Under 10k AED',35],['10k to 50k AED',40],['50k+ AED',25]]),
    contact:pick(['Marketing manager','Brand manager','Founder','Social media lead','PR agency'])});
}

// sponsorships: which brands already pay which creators (the "sponsor mining" data)
const byNiche={};creators.forEach(c=>{(byNiche[c.niche]=byNiche[c.niche]||[]).push(c)});
const sponsorships=[];
const active=brands.filter(()=>r()<.16);
for(const b of active){
  const count=Math.max(1,Math.round(Math.exp(r()*3.1)));           // a few brands sponsor many creators
  for(let k=0;k<count;k++){
    const pool=r()<.78?byNiche[b.industry]:creators;
    let c=pool[Math.floor(r()*pool.length)];
    for(let t=0;t<4&&(c.followers<20000||c.followers>2500000);t++)c=pool[Math.floor(r()*pool.length)];
    const d=new Date('2026-01-05');d.setDate(d.getDate()+Math.floor(r()*335));
    sponsorships.push({id:sponsorships.length+1,brand:b.id,creator:c.id,date:d.toISOString().slice(0,10),fee:Math.round(c.rate*(.8+r()*.6)/50)*50});
  }
}

const STAGES=['Screened','Contacted','Replied','Negotiating','Signed','Lost'];
const CHANNEL=['Email','Instagram DM','WhatsApp','LinkedIn'];
const deals=[];
const today=new Date('2026-12-13');
const plan=[['Contacted',118],['Replied',66],['Negotiating',41],['Signed',27],['Lost',72]];
let n=0;
for(const[stage,count]of plan)for(let k=0;k<count;k++){
  const isBrand=r()<.42;
  const rec=isBrand?brands[Math.floor(r()*brands.length)]:creators[Math.floor(r()*creators.length)];
  const daysAgo=Math.floor(r()*84);
  const d=new Date(today);d.setDate(d.getDate()-daysAgo);
  deals.push({id:'D'+String(++n).padStart(3,'0'),kind:isBrand?'brand':'creator',ref:rec.id,stage,
    channel:pick(CHANNEL),touched:d.toISOString().slice(0,10),
    value:isBrand?Math.round((2+r()*28))*1000:0,notes:[]});
}
global.CRMData={creators,brands,deals,sponsorships,STAGES,NICHE,COUNTRY:COUNTRY.map(c=>c[0]),PLATFORM:PLATFORM.map(p=>p[0]),today};
})(window);
