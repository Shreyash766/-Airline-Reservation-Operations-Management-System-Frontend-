const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[<>&"]/g,c=>`&#${c.charCodeAt(0)};`);
const tag=(t,c=t)=>`<span class="tag ${c}">${t}</span>`;
const kpi=(l,v)=>`<div class="kpi"><span>${l}</span><b>${v}</b></div>`;
const bar=p=>`<div class="bar"><i style="width:${p}%"></i></div>`;
const sel=(k,opts,label)=>`<label>${label} <select data-set="${k}">${opts.map(o=>`<option${o===S[k]?' selected':''}>${o}</option>`).join('')}</select></label>`;
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const MODS=[['book','Booking'],['seats','Seats'],['crew','Crew'],['ops','Operations'],['pax','Passengers'],['revenue','Revenue'],['loyalty','Loyalty'],['airport','Airport']];
const SS=['Scheduled','Boarding','Departed','Landed'];
const CK=['Not checked in','Checked in','Boarded'];
const GS=['Free','Occupied','Maintenance'];
const SEATS=[];
for(let r=1;r<=12;r++)for(const L of 'ABCDEF')SEATS.push(r+L);

const S={from:'Any',to:'Any',q:'',bn:'',msg:'',pick:null,seat:null,
fl:[
{no:'AX101',f:'DEL',t:'BOM',d:'06:40',a:'08:45',fare:118,g:'G4',st:2,dl:0,cap:72},
{no:'AX212',f:'LHR',t:'JFK',d:'09:15',a:'12:30',fare:542,g:'G7',st:1,dl:25,cap:72},
{no:'AX340',f:'DXB',t:'SIN',d:'11:05',a:'19:20',fare:389,g:'G2',st:0,dl:0,cap:72},
{no:'AX455',f:'FRA',t:'DEL',d:'13:30',a:'23:10',fare:612,g:'G9',st:0,dl:0,cap:72},
{no:'AX508',f:'SIN',t:'SYD',d:'15:00',a:'22:40',fare:401,g:'G11',st:0,dl:0,cap:72},
{no:'AX623',f:'JFK',t:'LHR',d:'18:45',a:'07:10',fare:575,g:'G3',st:0,dl:40,cap:72},
{no:'AX731',f:'HKG',t:'DXB',d:'20:10',a:'23:55',fare:344,g:'G6',st:0,dl:0,cap:72},
{no:'AX809',f:'DEL',t:'DXB',d:'22:30',a:'00:50',fare:256,g:'G12',st:0,dl:0,cap:72}
].map(f=>({...f,taken:SEATS.filter(()=>Math.random()<.45)})),
pax:[
{n:'Ananya Rao',pnr:'K7Q2MX',no:'AX101',seat:'4C',cls:'Economy',bags:2,ck:2},
{n:'Daniel Whitfield',pnr:'R3TB9L',no:'AX212',seat:'1A',cls:'Business',bags:1,ck:1},
{n:'Sofia Marin',pnr:'W8HN2D',no:'AX340',seat:'9F',cls:'Economy',bags:1,ck:0},
{n:'Kenji Ito',pnr:'M2XC7P',no:'AX623',seat:'2B',cls:'First',bags:3,ck:1},
{n:'Priya Nair',pnr:'Q5LV8E',no:'AX455',seat:'12D',cls:'Economy',bags:0,ck:0}],
crew:[
{n:'Rahul Menon',r:'Captain',b:'DEL',h:94,a:'AX101'},
{n:'Elena Vasquez',r:'First officer',b:'DEL',h:71,a:'AX101'},
{n:'Marcus Lee',r:'Captain',b:'LHR',h:102,a:'Standby'},
{n:'Hana Sato',r:'First officer',b:'SIN',h:58,a:'AX508'},
{n:'Omar Haddad',r:'Purser',b:'DXB',h:88,a:'AX340'},
{n:'Lucy Brandt',r:'Cabin crew',b:'FRA',h:64,a:'AX455'},
{n:'Ravi Shankar',r:'Cabin crew',b:'JFK',h:41,a:'Standby'},
{n:'Ines Costa',r:'Cabin crew',b:'HKG',h:79,a:'AX731'}],
loy:[
{n:'Ananya Rao',p:62400},{n:'Daniel Whitfield',p:118900},{n:'Sofia Marin',p:31250},
{n:'Kenji Ito',p:9800},{n:'Priya Nair',p:47150},{n:'Tom Adeyemi',p:22600}],
gates:['Occupied','Free','Free','Occupied','Free','Maintenance','Free','Occupied','Free','Free','Occupied','Free'],
sec:[12,18,7,24],
belts:[{n:'Belt 1, domestic',s:'Running'},{n:'Belt 2, international',s:'Running'},{n:'Belt 3, connecting',s:'Stopped'}]
};
S.pax.forEach(p=>{const f=S.fl.find(x=>x.no===p.no);if(f&&!f.taken.includes(p.seat))f.taken.push(p.seat)});

function vBook(){
  const from=[...new Set(S.fl.map(f=>f.f))], to=[...new Set(S.fl.map(f=>f.t))];
  const list=S.fl.map((f,i)=>({f,i})).filter(({f})=>(S.from==='Any'||f.f===S.from)&&(S.to==='Any'||f.t===S.to));
  return `<h2>Flight search and booking</h2><p class="sub">Search by origin and destination, then choose a flight to pick seats.</p>
  <div class="row">${sel('from',['Any',...from],'From')}${sel('to',['Any',...to],'To')}</div>
  <div class="panel wrap" style="padding:0"><table><tr><th>Flight</th><th>From</th><th>To</th><th>Departs</th><th>Arrives</th><th>Fare</th><th>Seats left</th><th></th></tr>
  ${list.map(({f,i})=>`<tr><td class="code">${f.no}</td><td>${f.f}</td><td>${f.t}</td><td class="code">${f.d}</td><td class="code">${f.a}</td><td>${money(f.fare)}</td><td>${f.cap-f.taken.length}</td><td><button data-pick="${i}">Choose seats</button></td></tr>`).join('')||'<tr><td colspan="8">No flights match this route.</td></tr>'}</table></div>`;
}

function vSeats(){
  if(S.pick==null)return `<h2>Seat selection</h2><p class="sub">Pick a flight on the booking page to see its seat map.</p><p><a href="#book">Go to flight search</a></p>`;
  const f=S.fl[S.pick], rows=[];
  for(let r=1;r<=12;r++){
    let row=`<span class="rn">${r}</span>`;
    for(const L of 'ABCDEF'){
      if(L==='D')row+='<span></span>';
      const id=r+L, tk=f.taken.includes(id);
      row+=`<button class="seat${tk?' taken':''}${S.seat===id?' on':''}" data-seat="${id}"${tk?' disabled':''} aria-label="Seat ${id}${tk?', taken':''}">${L}</button>`;
    }
    rows.push(`<div class="srow">${row}</div>`);
  }
  return `<h2>Seat selection</h2><p class="sub">${f.no}, ${f.f} to ${f.t}, departs ${f.d}. ${f.cap-f.taken.length} seats free.</p>
  <div class="two" style="margin-top:0"><div class="panel">${rows.join('')}<div class="row"><span class="legend">Free</span><span class="legend on">Selected</span><span class="legend taken">Taken</span></div></div>
  <div class="panel"><h3>Confirm booking</h3>
  <div class="row" style="margin:0 0 12px"><input data-set="bn" placeholder="Passenger name" value="${esc(S.bn)}" aria-label="Passenger name"></div>
  <p style="margin:0 0 14px">Seat: <span class="code">${S.seat||'none chosen'}</span></p>
  <button class="pri" data-act="confirm"${S.seat&&S.bn.trim()?'':' disabled'}>Confirm booking</button>
  ${S.msg?`<p style="margin:14px 0 0">${esc(S.msg)}</p>`:''}</div></div>`;
}

function vCrew(){
  const opts=['Standby',...S.fl.map(f=>f.no)];
  return `<h2>Crew management</h2><p class="sub">Roster, monthly duty hours and flight assignments. Reassign crew with the dropdown.</p>
  <div class="kpis">${kpi('Crew on roster',S.crew.length)}${kpi('On standby',S.crew.filter(c=>c.a==='Standby').length)}${kpi('Near or over duty limit',S.crew.filter(c=>c.h>=90).length)}</div>
  <div class="panel wrap" style="padding:0;margin-top:16px"><table><tr><th>Name</th><th>Role</th><th>Base</th><th>Duty hours</th><th>Duty status</th><th>Assignment</th></tr>
  ${S.crew.map((c,i)=>`<tr><td>${esc(c.n)}</td><td>${c.r}</td><td class="code">${c.b}</td><td>${c.h} of 100${bar(c.h)}</td><td>${c.h>=100?tag('Over limit','Critical'):c.h>=90?tag('Near limit','Medium'):tag('Within limit','Low')}</td><td><select data-crew="${i}">${opts.map(o=>`<option${o===c.a?' selected':''}>${o}</option>`).join('')}</select></td></tr>`).join('')}</table></div>`;
}

function vOps(){
  const ot=Math.round(S.fl.filter(f=>!f.dl).length/S.fl.length*100);
  return `<h2>Flight operations dashboard</h2><p class="sub">Departure board. Advance each flight through its stages and log delays in 15 minute steps.</p>
  <div class="kpis">${kpi('On-time departures',ot+'%')}${kpi('Delayed flights',S.fl.filter(f=>f.dl>0).length)}${kpi('Airborne',S.fl.filter(f=>f.st===2).length)}${kpi('Landed',S.fl.filter(f=>f.st===3).length)}</div>
  <div class="board wrap" style="margin-top:16px"><table><tr><th>Flight</th><th>Route</th><th>Departs</th><th>Gate</th><th>Status</th><th>Delay</th><th></th></tr>
  ${S.fl.map((f,i)=>`<tr><td class="code">${f.no}</td><td>${f.f} to ${f.t}</td><td class="code">${f.d}</td><td class="code">${f.g}</td><td class="code">${SS[f.st]}</td><td>${f.dl?'+'+f.dl+' min':'On time'}</td><td><button data-adv="${i}">Advance</button> <button data-dly="${i}">+15 min</button></td></tr>`).join('')}</table></div>`;
}

function vPax(){
  const q=S.q.toLowerCase(), rows=S.pax.filter(p=>(p.n+' '+p.pnr+' '+p.no).toLowerCase().includes(q));
  return `<h2>Passenger management</h2><p class="sub">Look up by name, booking reference or flight. Select check-in status to move it to the next stage.</p>
  <div class="kpis">${kpi('Passengers',S.pax.length)}${kpi('Checked in',S.pax.filter(p=>p.ck>=1).length)}${kpi('Boarded',S.pax.filter(p=>p.ck===2).length)}${kpi('Bags tagged',S.pax.reduce((a,p)=>a+p.bags,0))}</div>
  <div class="row"><input type="search" data-set="q" placeholder="Name, reference or flight" value="${esc(S.q)}" aria-label="Search passengers"></div>
  <div class="panel wrap" style="padding:0"><table><tr><th>Passenger</th><th>Reference</th><th>Flight</th><th>Seat</th><th>Class</th><th>Bags</th><th>Check-in</th></tr>
  ${rows.map(p=>`<tr><td>${esc(p.n)}</td><td class="code">${p.pnr}</td><td class="code">${p.no}</td><td class="code">${p.seat}</td><td>${p.cls}</td><td>${p.bags}</td><td><button data-pax="${p.pnr}">${CK[p.ck]}</button></td></tr>`).join('')||'<tr><td colspan="7">No passengers match.</td></tr>'}</table></div>`;
}

function vRev(){
  const rows=S.fl.map(f=>({no:f.no,route:f.f+' to '+f.t,sold:f.taken.length,cap:f.cap,rev:f.taken.length*f.fare,lf:Math.round(f.taken.length/f.cap*100)}));
  const total=rows.reduce((a,r)=>a+r.rev,0), avgLf=Math.round(rows.reduce((a,r)=>a+r.lf,0)/rows.length), mx=Math.max(...rows.map(r=>r.rev),1);
  return `<h2>Revenue analytics</h2><p class="sub">Ticket revenue from seats sold. The ancillary share is an estimate.</p>
  <div class="kpis">${kpi('Ticket revenue',money(total))}${kpi('Average load factor',avgLf+'%')}${kpi('Average fare',money(S.fl.reduce((a,f)=>a+f.fare,0)/S.fl.length))}${kpi('Ancillary share, estimate','14%')}</div>
  <div class="two"><div class="panel"><h3>Revenue by flight</h3>${rows.map(r=>`<div style="margin-bottom:12px"><div class="row" style="margin:0;justify-content:space-between"><span><span class="code">${r.no}</span> ${r.route}</span><span>${money(r.rev)}</span></div>${bar(r.rev/mx*100)}</div>`).join('')}</div>
  <div class="panel wrap" style="padding:0"><table><tr><th>Flight</th><th>Seats sold</th><th>Load factor</th></tr>${rows.map(r=>`<tr><td class="code">${r.no}</td><td>${r.sold} of ${r.cap}</td><td>${r.lf}%${bar(r.lf)}</td></tr>`).join('')}</table></div></div>`;
}

const tierOf=p=>p>=100000?'Platinum':p>=50000?'Gold':p>=25000?'Silver':'Blue';
const nextAt=p=>p>=100000?0:p>=50000?100000:p>=25000?50000:25000;
function vLoy(){
  const tot=S.loy.reduce((a,m)=>a+m.p,0);
  return `<h2>Loyalty program</h2><p class="sub">Blue is the entry tier. Silver starts at 25,000 points, Gold at 50,000 and Platinum at 100,000. A redemption costs 5,000 points.</p>
  <div class="kpis">${kpi('Members',S.loy.length)}${kpi('Points outstanding',tot.toLocaleString('en-US'))}${kpi('Platinum members',S.loy.filter(m=>m.p>=100000).length)}</div>
  <div class="panel wrap" style="padding:0;margin-top:16px"><table><tr><th>Member</th><th>Tier</th><th>Points</th><th>Progress to next tier</th><th></th></tr>
  ${S.loy.map((m,i)=>{const n=nextAt(m.p);return `<tr><td>${esc(m.n)}</td><td>${tierOf(m.p)}</td><td class="code">${m.p.toLocaleString('en-US')}</td><td>${n?(n-m.p).toLocaleString('en-US')+' points to go'+bar(m.p/n*100):'Top tier'}</td><td><button data-red="${i}"${m.p<5000?' disabled':''}>Redeem 5,000</button></td></tr>`}).join('')}</table></div>`;
}

function vAir(){
  const free=S.gates.filter(g=>g==='Free').length, longest=Math.max(...S.sec), run=S.belts.filter(b=>b.s==='Running').length;
  return `<h2>Airport operations</h2><p class="sub">Gate status, security waits and baggage belts. Select a gate to change its state.</p>
  <div class="kpis">${kpi('Gates free',free+' of 12')}${kpi('Longest security wait',longest+' min')}${kpi('Belts running',run+' of '+S.belts.length)}</div>
  <div class="two"><div class="panel"><h3>Gates</h3><div class="gates">${S.gates.map((g,i)=>`<button class="gate ${g}" data-gate="${i}" aria-label="Gate G${i+1}, ${g}">G${i+1}<small>${g}</small></button>`).join('')}</div></div>
  <div class="panel"><h3>Security checkpoints</h3>${S.sec.map((m,i)=>`<p style="margin:0 0 12px">Checkpoint ${i+1}, ${m} min wait${bar(m/30*100)}</p>`).join('')}<button data-act="sec">Refresh waits</button>
  <h3 style="margin-top:22px">Baggage belts</h3>${S.belts.map((b,i)=>`<p class="row" style="margin:0 0 10px"><button data-belt="${i}">${b.n}</button>${tag(b.s,b.s==='Running'?'Low':'Critical')}</p>`).join('')}</div></div>`;
}

const V={book:vBook,seats:vSeats,crew:vCrew,ops:vOps,pax:vPax,revenue:vRev,loyalty:vLoy,airport:vAir};
let cur='book';

function render(){
  const a=document.activeElement, k=a&&a.dataset&&a.dataset.set, pos=a&&a.selectionStart;
  $('#'+cur).innerHTML=V[cur]();
  if(k){const el=$(`[data-set="${k}"]`);if(el){el.focus();if(pos!=null)el.setSelectionRange(pos,pos)}}
}
function go(){
  const h=location.hash.slice(1);
  cur=Object.hasOwn(V,h)?h:'book';
  document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===cur));
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));
  render();
}

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-pick],[data-seat],[data-act],[data-adv],[data-dly],[data-pax],[data-red],[data-gate],[data-belt]');
  if(!t)return;
  const d=t.dataset;
  if(d.pick!=null){S.pick=+d.pick;S.seat=null;S.msg='';location.hash='#seats'}
  else if(d.seat){S.seat=S.seat===d.seat?null:d.seat}
  else if(d.act==='confirm'){
    const n=S.bn.trim(), f=S.fl[S.pick], pnr=Math.random().toString(36).slice(2,8).toUpperCase();
    S.pax.push({n,pnr,no:f.no,seat:S.seat,cls:'Economy',bags:0,ck:0});
    f.taken.push(S.seat);
    S.msg=`Booked ${n} on ${f.no}, seat ${S.seat}. Reference ${pnr}.`;
    S.seat=null;S.bn='';
  }
  else if(d.act==='sec'){S.sec=S.sec.map(()=>5+Math.floor(Math.random()*25))}
  else if(d.adv!=null){const f=S.fl[+d.adv];f.st=Math.min(3,f.st+1)}
  else if(d.dly!=null){S.fl[+d.dly].dl+=15}
  else if(d.pax){const p=S.pax.find(x=>x.pnr===d.pax);p.ck=(p.ck+1)%3}
  else if(d.red!=null){const m=S.loy[+d.red];if(m.p>=5000)m.p-=5000}
  else if(d.gate!=null){const i=+d.gate;S.gates[i]=GS[(GS.indexOf(S.gates[i])+1)%3]}
  else if(d.belt!=null){const b=S.belts[+d.belt];b.s=b.s==='Running'?'Stopped':'Running'}
  render();
});
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{
  const t=e.target, k=t.dataset&&t.dataset.set, c=t.dataset&&t.dataset.crew;
  if(k){S[k]=t.value;render()}
  else if(c!=null){S.crew[+c].a=t.value;render()}
}));

$('nav').innerHTML=MODS.map(m=>`<a href="#${m[0]}">${m[1]}</a>`).join('');
$('main').innerHTML=MODS.map(m=>`<section id="${m[0]}"></section>`).join('');
addEventListener('hashchange',go);
$('#clock').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
go();
