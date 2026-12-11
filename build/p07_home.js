<script>
/* ===== Shared page helpers ===== */
function bindPS(root,key,tkey){const st=PS[key];if(!st)return;const reset=()=>{(tkey?[].concat(tkey):[]).forEach(k=>{if(TS[k]){TS[k].page=1}})};
  root.querySelectorAll('[data-seg],[data-tab],[data-chip]').forEach(b=>{if(b.closest('#sheet'))return;b.addEventListener('click',()=>{const n=b.dataset.seg||b.dataset.tab||b.dataset.chip;st[n]=b.dataset.v;reset();render()})});
  root.querySelectorAll('[data-fsel]').forEach(s=>{if(s.closest('#sheet'))return;s.onchange=()=>{st[s.dataset.fsel]=s.value;reset();render()}});
  root.querySelectorAll('[data-search]').forEach(i=>{if(i.closest('#sheet'))return;i.oninput=()=>{st.q=i.value;reset();render()}})}
const applyParams=(p,st,keys)=>{if(p&&!p._ap){keys.forEach(k=>{if(p[k]!==undefined)st[k]=p[k]});p._ap=1}};
const sumWin=(kind,from,to)=>TX.filter(t=>t.kind===kind&&t.status==='Approved'&&t.ts<Date.now()-from*86400000&&t.ts>=Date.now()-to*86400000).reduce((s,t)=>s+t.amount,0);
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
const ph=(title,sub,acts='')=>`<div class="ph"><div style="min-width:0"><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${acts?`<div class="acts">${acts}</div>`:''}</div>`;
const feedRow=e=>`<div class="fe ${e.isNew?'new':''}" ${e.go?`data-go="${e.go[0]}" ${P(e.go[1]||{})} tabindex="0" role="link" style="cursor:pointer"`:''}><span class="fi ${e.tone||''}">${ic(e.icon||'activity','s')}</span><div style="min-width:0">${e.html}</div><span class="tm" data-ts="${e.ts}">${ageLabel(e.ts)}</span></div>`;
const triage=()=>{const it=inboxItems();let ready=0,blocked=0,warn=0;it.forEach(i=>{const L=checksFor(i);if(L.some(x=>x.state==='fail'))blocked++;else if(L.some(x=>x.state==='warn'))warn++;else ready++});return {all:it.length,ready,blocked,warn}};

/* ===== Home ===== */
ps('home',{days:30});
route('home',{title:'Home',render(){const st=PS.home;const pc=pendingCounts();const tr=triage();
  const net7=sumTx('deposit',7)-sumTx('withdraw',7)-sumTx('ib_withdraw',7);
  const oldKyc=DOCS.filter(d=>d.status==='Pending'&&ageDaysFromStr(d.date)>3).length;
  const brief=`${pc.all} requests are open. Copilot pre-checked them: <b class="pos">${tr.ready} ready to approve</b>, <b class="neg">${tr.blocked} blocked by a rule</b>${pc.checker?`, ${pc.checker} waiting for a second approver`:''}. Net deposit this week is <b class="${net7>=0?'pos':'neg'}">${fmtSigned(net7)}</b>.`;
  const flow=moneyFlow(30);
  const dep30=sumTx('deposit',30),wd30=sumTx('withdraw',30),ib30=sumTx('ib_withdraw',30),net30=dep30-wd30-ib30;
  const win=k=>TX.filter(t=>t.kind===k&&t.status==='Approved'&&t.ts>=Date.now()-30*86400000).length;const nDep=win('deposit'),nWd=win('withdraw');
  const eq=MT5.reduce((s,m)=>s+m.equity,0);let cum=0;const cumNet=flow.map(d=>cum+=d.dep-d.wd-d.ib);
  const ff=moneyFlow(st.days);
  const needs=[
    {t:'Ready to approve',m:'Every rule check passes. Approve in one pass.',n:tr.ready,tone:'ok',icon:'check',go:'inbox',p:{f:'ready'}},
    {t:'Blocked by a rule',m:'A check fails. Open to see which rule and why.',n:tr.blocked,tone:'bad',icon:'ban',go:'inbox',p:{f:'blocked'}},
    {t:'Second approver needed',m:`Withdrawals above ${money(SETTINGS.checkerThreshold)} that you raised.`,n:pc.checker,tone:'warn',icon:'shield',go:'inbox',p:{tab:'withdraw'}},
    {t:'KYC & bank records',m:`${oldKyc} document${oldKyc===1?'':'s'} older than 3 days.`,n:pc.kyc+pc.bank,tone:'info',icon:'file',go:'inbox',p:{tab:'kyc'}}];
  const ins=aiInsights();const ibs=[...IBS].sort((a,b)=>b.total-a.total).slice(0,5);const ibMax=ibs[0]?ibs[0].total:1;
  const d=setupDone();const next=SETUP_STEPS.find(s=>!SETUP[s.k]);
  return `${ph(`${greet()}, Agile`,brief,`<button class="btn" data-run="cop">${aiIcon()}Ask Copilot</button><button class="btn p" data-go="inbox">${ic('inbox')}Open Inbox<span class="mono" style="opacity:.75">${pc.all}</span></button>`)}
  <div class="ticker" id="ticker" aria-label="Market prices">${MARKET.map((m,i)=>{const ch=(m.p-m.o)/m.o*100;return `<div class="tk-i"><b>${m.s}</b><span class="px" data-tk="${i}">${m.p.toFixed(m.d)}</span><span class="ch ${ch>=0?'pos':'neg'}" data-tkc="${i}">${ch>=0?'+':''}${ch.toFixed(2)}%</span></div>`}).join('')}</div>
  <div class="grid g4">${needs.map(n=>`<div class="card need" data-go="${n.go}" ${P(n.p)} tabindex="0" role="link"><div class="top"><span class="ico ${n.tone}">${ic(n.icon)}</span><span class="n" data-count="${n.n}">${n.n}</span></div><div><div class="t">${n.t}</div><div class="m">${n.m}</div></div><div class="go">Open${ic('arrowR','s')}</div></div>`).join('')}</div>
  <div class="grid g4">
    ${kpi({k:'Deposits · 30 days',v:money0(dep30),count:Math.round(dep30),d:`${nDep} approved · avg ${money0(nDep?dep30/nDep:0)}`,go:'money',spk:spark(flow.map(x=>x.dep),'var(--pos)')})}
    ${kpi({k:'Withdrawals · 30 days',v:money0(wd30),count:Math.round(wd30),d:`${nWd} paid · avg ${money0(nWd?wd30/nWd:0)}`,go:'money',spk:spark(flow.map(x=>x.wd),'var(--neg)')})}
    ${kpi({k:'Net deposit · 30 days',v:(net30<0?'−':'')+money0(Math.abs(net30)),count:Math.round(Math.abs(net30)),tone:net30>=0?'pos':'neg',d:`after ${money0(ib30)} paid to IBs`,go:'reports',spk:spark(cumNet,'var(--acc)')})}
    ${kpi({k:'Client equity on MT5',v:money0(eq),count:Math.round(eq),d:`${MT5.length} live accounts · ${CLIENTS.length} clients`,go:'accounts'})}
  </div>
  <div class="grid g-2-1">
    <div class="card"><div class="card-h"><h3>Money flow</h3><span class="sub">Approved only</span><div class="r">${seg('days',[[7,'7D'],[30,'30D'],[90,'90D']].map(([a,b])=>[String(a),b]),String(st.days))}</div></div>
      <div class="card-b tight"><div class="legend" style="padding:8px 4px 0"><span><i style="background:var(--pos)"></i>Deposits ${money0(ff.reduce((s,x)=>s+x.dep,0))}</span><span><i style="background:var(--neg)"></i>Withdrawals ${money0(ff.reduce((s,x)=>s+x.wd,0))}</span><span><i style="background:var(--warn)"></i>IB payouts ${money0(ff.reduce((s,x)=>s+x.ib,0))}</span></div>
      ${areaChart('flowChart',[{name:'Deposits',c:'var(--pos)',v:ff.map(x=>x.dep),fill:1},{name:'Withdrawals',c:'var(--neg)',v:ff.map(x=>x.wd),fill:1},{name:'IB payouts',c:'var(--warn)',v:ff.map(x=>x.ib),w:1.5,dash:'4 4'}],ff.map(x=>x.label),{h:250})}</div></div>
    <div class="ai-card"><div class="in" style="display:flex;flex-direction:column"><div class="card-h"><span class="ai-label">${aiIcon()}Copilot brief</span><div class="r"><span class="sub">Read the ledger just now</span></div></div>
      <div style="flex:1">${ins.map(i=>`<div class="ins" data-go="${i.go[0]}" ${P(i.go[1])} tabindex="0" role="link"><span class="sv ${i.sev}"></span><div style="min-width:0"><b>${esc(i.t)}</b><span>${esc(i.b)}</span></div>${ic('chevR')}</div>`).join('')}</div>
      <div style="padding:12px 16px;border-top:1px solid var(--line)"><button class="btn sm" data-run="cop" style="width:100%">${aiIcon()}Ask a question about your desk</button></div></div></div>
  </div>
  <div class="grid g-2-1">
    <div class="card"><div class="card-h"><h3>Live activity</h3><span class="live" style="height:24px"><i></i>Streaming</span><div class="r"><button class="btn ghost sm" data-go="audit">Audit trail${ic('arrowR','s')}</button></div></div><div class="feed" id="homeFeed">${FEED.slice(0,9).map(feedRow).join('')}</div></div>
    <div class="stack">
      ${d<SETUP_STEPS.length?`<div class="card"><div class="card-h"><h3>Finish setting up</h3><div class="r"><span class="mono sm muted">${d} of ${SETUP_STEPS.length}</span></div></div><div class="card-b stack" style="gap:10px"><div class="bar"><i style="width:${d/SETUP_STEPS.length*100}%"></i></div><div><b style="font-size:14px">Next: ${esc(next.t)}</b><div class="muted sm" style="margin-top:2px">${esc(next.d)}</div></div><div class="row"><button class="btn p sm" data-go="${next.go}" ${P(next.p||{})}>Do this step${ic('arrowR','s')}</button><button class="btn ghost sm" data-go="setup">See all steps</button></div></div></div>`:''}
      <div class="card"><div class="card-h"><h3>MT5 servers</h3><div class="r"><button class="btn ghost sm" data-go="settings" ${P({sec:'servers'})}>Manage</button></div></div><div class="card-b tight">${SERVERS.map(s=>`<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap"><span class="pill ${s.status==='connected'?'ok':'warn'} plain" style="width:8px;height:8px;padding:0;border-radius:50%;background:${s.status==='connected'?'var(--pos)':'var(--warn)'}"></span><div style="min-width:0;flex:1"><div style="font-weight:500;font-size:13px">${esc(s.name)}</div><div class="sm muted">${MT5.filter(m=>m.server===s.id).length} accounts</div></div><span class="mono sm ${s.latency>200?'warn-t':'muted'}">${s.latency} ms</span></div>`).join('')}</div></div>
      <div class="card"><div class="card-h"><h3>Top IBs</h3><span class="sub">Commission earned</span><div class="r"><button class="btn ghost sm" data-go="partners">All</button></div></div><div class="card-b tight">${ibs.map(i=>{const c=clientById(i.clientId);return `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="row" style="flex-wrap:nowrap">${av(c.name,'xs')}<a href="#client.${c.id}" data-client="${c.id}" style="flex:1;min-width:0;color:var(--ink);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.name)}</a><span class="amt sm">${money0(i.total)}</span></div><div class="bar" style="margin-top:6px;height:4px"><i style="width:${i.total/ibMax*100}%"></i></div></div>`}).join('')}</div></div>
    </div>
  </div>`},
 bind(root){bindPS(root,'home')}});
ACTIONS.cop=()=>openCop();

/* ===== Setup guide ===== */
route('setup',{title:'Setup guide',render(){const d=setupDone();
  return `${ph('Set up your brokerage',`Six steps, in order. Each one opens the exact screen and says what to type. No IT background needed: if you can fill a bank form, you can do this.`,`<button class="btn" data-run="cop">${aiIcon()}Ask Copilot for help</button>`)}
  <div class="grid g-2-1">
    <div class="card"><div class="card-h"><h3>${d===SETUP_STEPS.length?'All done. Your desk is ready.':`${d} of ${SETUP_STEPS.length} steps done`}</h3><div class="r" style="width:180px"><div class="bar" style="flex:1"><i style="width:${d/SETUP_STEPS.length*100}%"></i></div></div></div>
      <div class="steps">${SETUP_STEPS.map((s,i)=>`<div class="step ${SETUP[s.k]?'done':''}"><span class="sn">${SETUP[s.k]?ic('check','s'):i+1}</span><div style="min-width:0"><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div><div class="row" style="flex-wrap:nowrap">${SETUP[s.k]?`<span class="pill ok">Done</span>`:`<button class="btn ${SETUP_STEPS.findIndex(x=>!SETUP[x.k])===i?'p':''} sm" data-go="${s.go}" ${P(s.p||{})}>Open${ic('arrowR','s')}</button>`}</div></div>`).join('')}</div></div>
    <div class="stack">
      <div class="card"><div class="card-h"><h3>Keep these ready</h3></div><div class="card-b"><ul style="margin:0;padding-left:18px;display:grid;gap:8px;font-size:13px;color:var(--ink-2)">
        <li>MT5 <b>manager login</b> and server address from your MT5 provider (one per server)</li><li>The bank account, UPI ID and USDT address clients pay into</li><li>Your commission sheet: what each IB level earns per lot</li><li>Email addresses of the people who will approve money</li></ul></div></div>
      <div class="card"><div class="card-h"><h3>How approvals work here</h3></div><div class="card-b stack" style="gap:10px;font-size:13px;color:var(--ink-2)">
        <div class="row" style="flex-wrap:nowrap;align-items:flex-start">${ic('inbox')}<span>Every deposit, withdrawal, KYC file and IB request lands in one <b>Inbox</b>, oldest first.</span></div>
        <div class="row" style="flex-wrap:nowrap;align-items:flex-start">${ic('checklist')}<span>Before you click, Ledger runs the business rules and shows pass or fail with the reason.</span></div>
        <div class="row" style="flex-wrap:nowrap;align-items:flex-start">${ic('shield')}<span>Above your limit, a second person must approve. Nobody can sign their own request.</span></div>
        <div class="row" style="flex-wrap:nowrap;align-items:flex-start">${ic('history')}<span>Every change is written to the audit trail with before and after values.</span></div></div></div>
    </div>
  </div>`}});
</script>
