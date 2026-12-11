<script>
/* ===== Team, tags, request meta, setup, market ===== */
const ME='Agile Global';
const TEAM=[{name:'Agile Global',role:'Super admin'},{name:'Finance desk',role:'Finance (checker)'},{name:'Compliance',role:'Compliance'},{name:'EVR',role:'Dealing desk'},{name:'Support L1',role:'Support'}];
const AV_COLORS=['#15803D','#2563EB','#9333EA','#B45309','#0E7490','#BE123C','#4D7C0F','#7C3AED','#C2410C','#0F766E'];
const avColor=n=>{let h=0;for(const ch of String(n))h=(h*31+ch.charCodeAt(0))>>>0;return AV_COLORS[h%AV_COLORS.length]};
const initials=n=>String(n).trim().split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase();
const TAG_SET=['VIP','Gold desk','Telegram lead','Callback','High volume'];
CLIENTS.forEach(c=>{c.tags=[];if(rnd()<.28)c.tags.push(pick(TAG_SET));if(rnd()<.08)c.tags.push(pick(TAG_SET));c.tags=[...new Set(c.tags)];c.notes=[]});
CLIENTS.filter(c=>ageDaysFromStr(c.reg)<=7).forEach(c=>{if(!c.tags.includes('New'))c.tags.push('New')});
function ageDaysFromStr(s){return Math.max(0,Math.round((TODAY-new Date(s+'T12:00:00'))/86400000))}
CLIENTS[2].notes.push({who:'Support L1',at:Date.now()-86400000*3,text:'Asked about PRIME+ spreads on gold. Sent the news post link.'});
CLIENTS[5].notes.push({who:'Finance desk',at:Date.now()-86400000*1,text:'Withdrawal delayed: bank record pending, client informed on WhatsApp.'});

const REQ={};
const meta=k=>REQ[k]||(REQ[k]={assignee:'',label:'none',comments:[]});
TX.filter(t=>t.needsChecker).forEach((t,i)=>{const m=meta('tx-'+t.id);m.assignee='Finance desk';m.label=i===2?'red':'amber';m.comments.push({who:'Agile Global',at:t.ts+3600000,text:i===2?'Large one. Please check the last three deposits match before signing.':'Created on client call. Needs a second signature.'})});
TX.filter(t=>t.status==='Pending'&&t.kind==='deposit').slice(0,3).forEach(t=>{meta('tx-'+t.id).assignee='Finance desk'});
const DECIDED=[];

const SETUP={servers:true,groups:true,bank:true,plan:true,team:false,limits:false};
const SETUP_STEPS=[
 {k:'servers',t:'Connect your MT5 servers',d:'Add each trade server with its manager login, then test the connection. Ledger reads balances and groups from here.',go:'settings',p:{sec:'servers'}},
 {k:'groups',t:'Sync trading groups',d:'Pull the group list from each server so new accounts can only be opened in groups that exist.',go:'settings',p:{sec:'groups'}},
 {k:'bank',t:'Add the bank clients pay into',d:'Your deposit bank, UPI ID and USDT address. Clients see these in their portal.',go:'settings',p:{sec:'general'}},
 {k:'plan',t:'Create a commission plan',d:'How much each IB level earns per lot, per group. Ledger stops you from paying more than the group earns.',go:'plans'},
 {k:'team',t:'Invite your team and turn on 2FA',d:'Give each person a role (finance, compliance, support). Anyone without two-factor cannot sign in.',go:'settings',p:{sec:'team'}},
 {k:'limits',t:'Confirm your approval limits',d:'Set the amount above which a withdrawal needs a second person to approve it.',go:'settings',p:{sec:'general'}}
];
const setupDone=()=>SETUP_STEPS.filter(s=>SETUP[s.k]).length;

const MARKET=[{s:'XAUUSD',p:4513.16,o:4494.20,d:2,v:1.6},{s:'EURUSD',p:1.09210,o:1.09302,d:5,v:.00018},{s:'GBPUSD',p:1.27041,o:1.26898,d:5,v:.00021},{s:'USDJPY',p:149.320,o:149.631,d:3,v:.032},{s:'BTCUSD',p:68420,o:67150,d:0,v:42}];

/* ===== Derived ===== */
const fmtSigned=v=>(v<0?'−':'+')+'$'+fmt(Math.abs(v));
const ageDays=ts=>Math.max(0,Math.floor((Date.now()-ts)/86400000));
const ageLabel=ts=>{const m=Math.max(0,Math.round((Date.now()-ts)/60000));if(m<60)return m+'m';const h=Math.round(m/60);if(h<48)return h+'h';return Math.round(h/24)+'d'};
const timeLabel=ts=>{const d=new Date(ts);const today=dstr(new Date())===dstr(d);return today?`${pad(d.getHours())}:${pad(d.getMinutes())}`:`${d.getDate()} ${d.toLocaleString('en',{month:'short'})}`};
const dateLabel=ts=>{const d=new Date(ts);return `${d.getDate()} ${d.toLocaleString('en',{month:'short'})} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const approvedTx=(c,kind)=>TX.filter(t=>t.clientId===c.id&&t.kind===kind&&t.status==='Approved');
const clientDep=c=>approvedTx(c,'deposit').reduce((s,t)=>s+t.amount,0);
const clientWd=c=>approvedTx(c,'withdraw').reduce((s,t)=>s+t.amount,0);
const clientEquity=c=>mt5Of(c.id).reduce((s,m)=>s+m.equity,0);
const sumTx=(kind,days,status='Approved')=>TX.filter(t=>t.kind===kind&&t.status===status&&(days==null||t.ts>=Date.now()-days*86400000)).reduce((s,t)=>s+t.amount,0);
const kindLabel={deposit:'Deposit',withdraw:'Withdrawal',ib_withdraw:'IB payout',transfer:'Transfer',bonus_in:'Bonus credit',bonus_out:'Bonus removal'};
const methodLabel={bank:'Bank transfer',upi:'UPI','usdt-trc20':'USDT TRC-20',cash:'Cash',admin:'Manual (admin)',mt5:'To MT5',internal:'Internal',wallet:'Wallet'};

function riskScore(c){const r=[];let s=0;const add=(n,why)=>{s+=n;r.push(why)};const banks=BANKS.filter(b=>b.clientId===c.id);
  if(c.status==='Blocked')add(20,'Account is blocked');
  if(c.kyc!=='Approved')add(c.kyc==='Rejected'?30:c.kyc==='Pending'?15:25,'KYC '+c.kyc.toLowerCase());
  if(banks.some(b=>b.holder!==c.name))add(25,'Bank holder name differs from KYC name');
  if(banks.some(b=>BANKS.some(x=>x.id!==b.id&&x.acct===b.acct)))add(30,'Bank account shared with another client');
  if(!c.twofa)add(8,'Portal 2FA off');
  if(c.lastIp==='127.0.0.1')add(7,'Login IP not captured');
  const big=TX.find(t=>t.clientId===c.id&&t.kind==='withdraw'&&t.status==='Pending'&&t.amount>SETTINGS.checkerThreshold);if(big)add(12,'Large withdrawal pending ('+money(big.amount)+')');
  const dep=clientDep(c),wd=clientWd(c);if(dep>0&&wd>dep*.9&&c.lots<1)add(15,'Deposit-then-withdraw with almost no trading');
  const rej=TX.filter(t=>t.clientId===c.id&&t.status==='Rejected').length;if(rej>=2)add(8,rej+' rejected requests');
  return {score:Math.min(100,s),reasons:r}}
const riskTone=s=>s<30?'ok':s<60?'warn':'bad';
const riskColor=s=>s<30?'var(--pos)':s<60?'var(--warn)':'var(--neg)';

/* ===== Unified request queue ===== */
const typeLabel={withdraw:'Withdrawal',deposit:'Deposit',ib:'IB payout',kyc:'KYC document',bank:'Bank record',ibreq:'IB application'};
function inboxItems(){const out=[];
  TX.filter(t=>t.status==='Pending'&&t.kind!=='transfer').forEach(t=>out.push({key:'tx-'+t.id,type:t.kind==='deposit'?'deposit':t.kind==='withdraw'?'withdraw':'ib',id:t.id,ref:t,clientId:t.clientId,amount:t.amount,ts:t.ts,status:t.status}));
  DOCS.filter(d=>d.status==='Pending').forEach(d=>out.push({key:'doc-'+d.id,type:'kyc',id:d.id,ref:d,clientId:d.clientId,ts:new Date(d.date+'T10:00:00').getTime()-(d.id%7)*3600000,status:'Pending'}));
  BANKS.filter(b=>b.status==='Pending').forEach(b=>out.push({key:'bank-'+b.id,type:'bank',id:b.id,ref:b,clientId:b.clientId,ts:new Date(b.date+'T11:00:00').getTime(),status:'Pending'}));
  IB_REQUESTS.forEach(r=>out.push({key:'ibreq-'+r.id,type:'ibreq',id:r.id,ref:r,clientId:r.clientId,ts:new Date(r.requested+'T09:30:00').getTime(),status:'Pending'}));
  return out.sort((a,b)=>a.ts-b.ts)}
const itemTitle=it=>{const r=it.ref;if(it.type==='withdraw')return `Withdrawal to ${methodLabel[r.to]||r.to}`;if(it.type==='deposit')return `Deposit by ${methodLabel[r.method]||r.method}`;if(it.type==='ib')return `IB payout to ${r.to==='mt5'?'MT5':'bank'}`;if(it.type==='kyc')return r.type;if(it.type==='bank')return `${r.bank} ••••${r.acct.slice(-4)}`;return 'Wants to become an IB'};

function checksFor(it){const c=clientById(it.clientId);const L=[];const add=(rid,label,state,why)=>L.push({rid,label,state,why});const r=it.ref;const risk=riskScore(c);
  const kycCheck=()=>add('R02','KYC approved',c.kyc==='Approved'?'pass':'fail',c.kyc==='Approved'?'Identity and address proof both approved':`KYC is ${c.kyc.toLowerCase()}. Money cannot leave until both documents are approved.`);
  const fourEyes=amt=>{if(amt>SETTINGS.checkerThreshold){if(r.makerBy===ME)add('R04','Second approver','fail',`Above the ${money(SETTINGS.checkerThreshold)} limit. You created this request, so someone else must sign it.`);else add('R04','Second approver','pass',`Above ${money(SETTINGS.checkerThreshold)}. Raised by ${r.makerBy||'the client portal'}; your approval is the second signature.`)}else add('R04','Single approval allowed','pass',`Below the ${money(SETTINGS.checkerThreshold)} four-eyes limit`)};
  const serverCheck=login=>{const m=accountOf(login);const s=m&&SERVERS.find(s=>s.id===m.server);if(s)add('R14','MT5 server will confirm',s.status==='connected'?'pass':'warn',s.status==='connected'?`${s.name} online, ${s.latency} ms`:`${s.name} is slow (${s.latency} ms). The approval waits for the server's confirmation.`)};
  const riskCheck=()=>add('AI','Client risk score',risk.score>=60?'warn':'pass',risk.score>=60?`${risk.score}/100: ${risk.reasons.slice(0,2).join('; ')}`:`${risk.score}/100${risk.reasons.length?': '+risk.reasons[0]:''}`);
  if(it.type==='withdraw'){kycCheck();
    if(r.mt5==='Wallet'){const ok=r.amount<=c.wallet;add('R01','Within free funds',ok?'pass':'fail',ok?`Wallet ${money(c.wallet)} covers it`:`Wallet holds ${money(c.wallet)}; request is ${money(r.amount)}`)}
    else{const m=accountOf(r.mt5);const fm=m?freeMargin(m):0;const ok=m&&r.amount<=fm;add('R01','Within free margin',ok?'pass':'fail',m?`MT5 ${m.login}: free margin ${money(fm)} (equity ${money(m.equity)}, used margin ${money(m.margin)})`:'Account not found')}
    if(r.to==='bank'){const b=BANKS.find(b=>b.clientId===c.id);const ok=b&&b.status==='Approved'&&b.holder===c.name;add('R03','Bank approved, in client\'s name',ok?'pass':'fail',!b?'No bank record on file for this client':ok?`${b.bank} ••••${b.acct.slice(-4)}, holder matches KYC`:`${b.bank} ••••${b.acct.slice(-4)} is ${b.status.toLowerCase()}${b.holder!==c.name?`; holder "${b.holder}" differs from KYC`:''}`)}
    else add('R03','Payout destination',r.to==='usdt-trc20'?'warn':'pass',r.to==='usdt-trc20'?'USDT TRC-20 wallet. Match the address against the one saved in the client portal.':'UPI ID registered to the client');
    fourEyes(r.amount);if(r.mt5!=='Wallet')serverCheck(r.mt5);riskCheck()}
  else if(it.type==='deposit'){add('R13','Client can receive funds',c.status==='Blocked'?'fail':'pass',c.status==='Blocked'?'Client is blocked. Unblock before crediting.':'Client is active');
    add('R10','Proof or reference attached',r.proof||r.method==='admin'?'pass':'warn',r.proof?'Payment screenshot attached':r.method==='admin'?'Manual credit, flagged in the deposit report':'No proof image. Match it against the bank statement before approving.');
    const dup=TX.find(t=>t.id!==r.id&&t.clientId===r.clientId&&t.kind==='deposit'&&Math.abs(t.amount-r.amount)<.01&&Math.abs(t.ts-r.ts)<86400000*2);add('DUP','Not a duplicate',dup?'warn':'pass',dup?`Same amount from this client on ${dstr(new Date(dup.ts))} (#${dup.id})`:'No matching deposit in the last 48 hours');
    if(r.mt5!=='Wallet')serverCheck(r.mt5);riskCheck()}
  else if(it.type==='ib'){kycCheck();const ib=ibByClient(c.id);const pend=TX.filter(t=>t.kind==='ib_withdraw'&&t.clientId===c.id&&t.status==='Pending'&&t.id!==r.id).reduce((s,t)=>s+t.amount,0);const avail=ib?ib.available-pend:0;
    add('R06','Within available commission',ib&&r.amount<=avail?'pass':'fail',ib?`Available ${money(Math.max(0,avail))} of ${money(ib.total)} earned${pend?`, ${money(pend)} already pending`:''}`:'Not an IB');
    if(r.to==='bank'){const b=BANKS.find(b=>b.clientId===c.id);add('R03','Bank approved',b&&b.status==='Approved'?'pass':'fail',b?`${b.bank} ••••${b.acct.slice(-4)} is ${b.status.toLowerCase()}`:'No bank record on file')}
    fourEyes(r.amount)}
  else if(it.type==='kyc'){add('DOC','Image readable','pass','Resolution 1920×1080, all four corners visible');
    const nm=r.id%5!==0;add('DOC','Name matches registration',nm?'pass':'warn',nm?`Reads "${c.name}"`:`Reads "${c.name.split(' ')[0]} ${c.name.split(' ')[1][0]}." Middle or surname shortened; confirm before approving.`);
    if(r.type==='Proof of Address'){const recent=r.id%3!==0;add('DOC','Issued within 3 months',recent?'pass':'warn',recent?'Utility bill dated last month':'Bill date not visible; ask for a newer document if unsure')}else add('DOC','Not expired','pass','Valid until 2031');
    riskCheck()}
  else if(it.type==='bank'){add('R03','Holder matches KYC name',r.holder===c.name?'pass':'fail',r.holder===c.name?`"${r.holder}"`:`"${r.holder}" vs KYC "${c.name}"`);
    const sh=BANKS.find(x=>x.id!==r.id&&x.acct===r.acct);add('R03','Not used by another client',sh?'fail':'pass',sh?`Same account is on file for ${clientById(sh.clientId).name} (#${sh.clientId})`:'Account number is unique');
    add('R02','Client KYC',c.kyc==='Approved'?'pass':'warn',c.kyc==='Approved'?'Approved':'KYC '+c.kyc.toLowerCase()+'; bank can be approved but withdrawals stay blocked')}
  else if(it.type==='ibreq'){add('R26','KYC approved before promotion',c.kyc==='Approved'?'pass':'fail',c.kyc==='Approved'?'IBs receive payouts, identity is verified':'KYC is '+c.kyc.toLowerCase()+'. IBs receive payouts, so identity must be verified first.');
    const refs=CLIENTS.filter(x=>x.marketing&&x.marketing===c.marketing).length;add('INFO','Network signal','pass',`"${r.note}"`);riskCheck()}
  return L}
function copilotRead(it,L){const c=clientById(it.clientId);const f=L.filter(x=>x.state==='fail'),w=L.filter(x=>x.state==='warn');const first=c.name.split(' ')[0];
  if(f.length)return `Hold this one. ${f.length} check${f.length>1?'s':''} fail${f.length>1?'':'s'}: ${f.map(x=>/^[A-Z]{2}/.test(x.label)?x.label:x.label[0].toLowerCase()+x.label.slice(1)).join(', ')}. ${f[0].why}`;
  if(w.length)return `Approvable, with ${w.length} thing${w.length>1?'s':''} to confirm first. ${w.map(x=>x.why).join(' ')}`;
  if(it.type==='withdraw'||it.type==='deposit'){const kind=it.type==='withdraw'?'withdraw':'deposit';const n=TX.filter(t=>t.clientId===c.id&&t.kind===kind&&t.status==='Approved').length;return `All ${L.length} checks pass. ${first} has ${n} earlier approved ${it.type==='withdraw'?'withdrawal':'deposit'}${n===1?'':'s'} and a risk score of ${riskScore(c).score}. Safe to approve.`}
  return `All ${L.length} checks pass. Safe to approve.`}

/* ===== Decisions (rules enforced here, not in the UI) ===== */
function decide(it,action,opt={}){const c=clientById(it.clientId);const r=it.ref;
  if((r.status||'Pending')!=='Pending'&&it.type!=='ibreq')return {ok:false,errs:[R('R05',{ID:it.id,STATUS:String(r.status).toLowerCase(),WHO:r.by||'someone',WHEN:r.decidedAt||'earlier'})]};
  if(action==='reject'){const errs=CHECKS.reject(opt.reason);if(errs.length)return {ok:false,errs}}
  if(action==='approve'){const fails=checksFor(it).filter(x=>x.state==='fail');if(fails.length)return {ok:false,errs:fails.map(f=>({id:f.rid,msg:f.why}))}}
  const at=dateLabel(Date.now());const label=typeLabel[it.type];
  if(['withdraw','deposit','ib'].includes(it.type)){
    if(action==='approve'){const sign=it.type==='deposit'?1:-1;
      if(it.type==='ib'){const ib=ibByClient(c.id);ib.available=+Math.max(0,ib.available-r.amount).toFixed(2);if(r.to==='mt5'&&r.mt5!=='Wallet'){const m=accountOf(r.mt5);if(m){m.balance+=r.amount;m.equity+=r.amount}}}
      else if(r.mt5==='Wallet')c.wallet=+Math.max(0,c.wallet+sign*r.amount).toFixed(2);
      else{const m=accountOf(r.mt5);if(m){m.balance=+(m.balance+sign*r.amount).toFixed(2);m.equity=+(m.equity+sign*r.amount).toFixed(2)}}
      r.status='Approved'}else{r.status='Rejected';r.reason=opt.reason.trim()}
    r.by=ME;r.decidedAt=at}
  else if(it.type==='kyc'){r.status=action==='approve'?'Approved':'Rejected';r.by=ME;r.comment=action==='approve'?'Verified':opt.reason.trim();
    const all=DOCS.filter(d=>d.clientId===c.id);if(action==='approve'&&all.every(d=>d.status==='Approved'))c.kyc='Approved';if(action==='reject')c.kyc='Rejected'}
  else if(it.type==='bank'){r.status=action==='approve'?'Approved':'Rejected';r.comment=action==='reject'?opt.reason.trim():''}
  else if(it.type==='ibreq'){if(action==='approve'){const plan=PLANS.find(p=>p.id===+opt.planId)||PLANS[0];IBS.push({clientId:c.id,planId:plan.id,parentId:opt.parentId?+opt.parentId:null,code:'IB'+pad(c.id,4),total:0,available:0,clients:0,lots:0,approved:dstr(new Date())});plan.ibs++;c.isIB=true}IB_REQUESTS.splice(IB_REQUESTS.indexOf(r),1)}
  audit(`${it.type}.${action}`,`${label} #${it.id}`,'Pending',action==='approve'?'Approved':'Rejected: '+opt.reason.trim());
  DECIDED.unshift({...it,decision:action==='approve'?'Approved':'Rejected',by:ME,at:Date.now(),reason:opt.reason||''});
  pushFeed({icon:action==='approve'?'check':'x',tone:action==='approve'?'pos':'neg',html:`<b>You</b> ${action==='approve'?'approved':'rejected'} ${label.toLowerCase()} #${it.id} for ${esc(c.name)}${it.amount?`, ${money(it.amount)}`:''}`,go:['client',{id:c.id}]});
  return {ok:true}}
const audit=(action,entity,before,after)=>{const d=new Date();AUDIT.unshift({id:AUDIT.length+1,when:`${dstr(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,who:ME,action,entity,before,after,ip:'94.58.172.28'})};

/* ===== Ledger, flow, feed ===== */
function ledgerRows(){const rows=TX.map(t=>({key:'tx-'+t.id,id:t.id,kind:t.kind,clientId:t.clientId,acct:t.kind==='transfer'?`${t.from} → ${t.to}`:t.mt5,method:t.kind==='transfer'?'internal':t.kind==='withdraw'||t.kind==='ib_withdraw'?t.to:t.method,amount:t.amount,signed:t.kind==='deposit'?t.amount:t.kind==='transfer'?0:-t.amount,status:t.status,ts:t.ts,by:t.by,note:t.note,reason:t.reason,ref:t}));
  BONUS.forEach(b=>rows.push({key:'bn-'+b.id,id:'B'+b.id,kind:b.type==='IN'?'bonus_in':'bonus_out',clientId:b.clientId,acct:b.mt5,method:'credit',amount:b.amount,signed:b.type==='IN'?b.amount:-b.amount,status:'Approved',ts:new Date(b.date+'T13:00:00').getTime(),by:b.by,note:b.comment,ref:b}));
  return rows.sort((a,b)=>b.ts-a.ts)}
function moneyFlow(days){const out=[];for(let i=days-1;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=dstr(d);const day=TX.filter(t=>t.status==='Approved'&&t.date===k);out.push({k,label:`${d.getDate()} ${d.toLocaleString('en',{month:'short'})}`,dep:day.filter(t=>t.kind==='deposit').reduce((s,t)=>s+t.amount,0),wd:day.filter(t=>t.kind==='withdraw').reduce((s,t)=>s+t.amount,0),ib:day.filter(t=>t.kind==='ib_withdraw').reduce((s,t)=>s+t.amount,0)})}return out}
const pendingCounts=()=>{const it=inboxItems();return {all:it.length,withdraw:it.filter(i=>i.type==='withdraw').length,deposit:it.filter(i=>i.type==='deposit').length,ib:it.filter(i=>i.type==='ib').length,kyc:it.filter(i=>i.type==='kyc').length,bank:it.filter(i=>i.type==='bank').length,ibreq:it.filter(i=>i.type==='ibreq').length,checker:it.filter(i=>i.ref.needsChecker).length,tickets:TICKETS.filter(t=>t.status!=='Closed').length,unread:NOTIFS.filter(n=>!n.read).length}};

const FEED=[];
function pushFeed(e){e.ts=e.ts||Date.now();FEED.unshift(e);if(FEED.length>40)FEED.pop();if(typeof onFeed==='function')onFeed(e)}
TX.slice(0,10).reverse().forEach(t=>{const c=clientById(t.clientId);const k=kindLabel[t.kind].toLowerCase();FEED.unshift({ts:t.ts,icon:t.kind==='deposit'?'down':t.kind==='transfer'?'swap':'up',tone:t.status==='Pending'?'warn':t.kind==='deposit'?'pos':'neg',html:t.status==='Pending'?`<b>${esc(c.name)}</b> requested a ${k} of ${money(t.amount)}`:`${esc(t.by||'Portal')} ${t.status==='Approved'?'approved':'rejected'} a ${k} of ${money(t.amount)} for <b>${esc(c.name)}</b>`,go:t.status==='Pending'?['inbox',{sel:'tx-'+t.id}]:['client',{id:c.id}]})});
FEED.sort((a,b)=>b.ts-a.ts);

/* Simulated live arrivals so the desk feels live (sample data only) */
let liveN=0;
function liveTick(){if(liveN>=8)return;liveN++;const c=pick(CLIENTS.filter(x=>x.status!=='Blocked'));const roll=rnd();let e;
  if(roll<.45){const accs=mt5Of(c.id);const t={id:TX.length+1,kind:'deposit',clientId:c.id,mt5:accs.length?accs[0].login:'Wallet',amount:ri(5,60)*50,method:pick(['upi','bank','usdt-trc20']),note:'UPI ref '+ri(100000000,999999999),comment:'',status:'Pending',date:dstr(new Date()),ts:Date.now(),by:'',proof:rnd()<.7,marketing:c.marketing,to:'',from:'',reason:''};TX.unshift(t);
    NOTIFS.unshift({id:NOTIFS.length+1,t:dstr(new Date())+' '+pad(new Date().getHours())+':'+pad(new Date().getMinutes()),kind:'deposit',read:false,m:`<b>${esc(c.name)}</b> requested a deposit of <b>${money(t.amount)}</b>.`,txId:t.id});
    e={icon:'down',tone:'warn',html:`<b>${esc(c.name)}</b> requested a deposit of ${money(t.amount)}`,go:['inbox',{sel:'tx-'+t.id}],fresh:'tx-'+t.id}}
  else if(roll<.7){const accs=mt5Of(c.id);const t={id:TX.length+1,kind:'withdraw',clientId:c.id,mt5:accs.length?accs[0].login:'Wallet',amount:ri(2,18)*25,method:'bank',to:pick(['bank','upi']),note:'Profit booking',comment:'',status:'Pending',date:dstr(new Date()),ts:Date.now(),by:'',proof:false,marketing:c.marketing,from:'',reason:''};TX.unshift(t);
    NOTIFS.unshift({id:NOTIFS.length+1,t:dstr(new Date())+' '+pad(new Date().getHours())+':'+pad(new Date().getMinutes()),kind:'withdraw',read:false,m:`<b>${esc(c.name)}</b> requested a withdrawal of <b>${money(t.amount)}</b>.`,txId:t.id});
    e={icon:'up',tone:'warn',html:`<b>${esc(c.name)}</b> requested a withdrawal of ${money(t.amount)}`,go:['inbox',{sel:'tx-'+t.id}],fresh:'tx-'+t.id}}
  else{const sym=pick(MARKET);e={icon:'chart',tone:'info',html:`<b>${esc(c.name)}</b> opened ${pick(['0.10','0.50','1.00','0.25'])} lots ${sym.s} on MT5 ${mt5Of(c.id)[0]?.login||'—'}`,go:['client',{id:c.id}]};c.lots=+(c.lots+.5).toFixed(2)}
  pushFeed(e)}

/* ===== Copilot: insights and answers ===== */
function aiInsights(){const out=[];
  const chk=TX.filter(t=>t.needsChecker&&t.status==='Pending');if(chk.length)out.push({sev:'bad',t:`${chk.length} withdrawal${chk.length>1?'s':''} over ${money(SETTINGS.checkerThreshold)} need a second approver`,b:`${money(chk.reduce((s,t)=>s+t.amount,0))} in total. You raised them, so Finance desk or Compliance must sign.`,go:['inbox',{tab:'withdraw'}]});
  const m={};BANKS.forEach(b=>{(m[b.acct]=m[b.acct]||[]).push(b)});const sh=Object.values(m).filter(a=>a.length>1);if(sh.length)out.push({sev:'bad',t:`A bank account is shared by two clients`,b:sh.map(a=>a.map(b=>clientById(b.clientId).name).join(' and ')).join('; ')+'. Payouts to it are blocked until you decide.',go:['risk',{tab:'shared'}]});
  const over=COMM_GROUPS.filter(g=>{const gr=GROUPS.find(x=>x.mt5Group===g.group);return gr&&g.unit==='$/lot'&&g.levels.reduce((a,b)=>a+b,0)>gr.rebateCap});if(over.length)out.push({sev:'bad',t:`A commission plan pays more than the group earns`,b:`${over.map(g=>g.group).join(', ')} pays $${over[0].levels.reduce((a,b)=>a+b,0)}/lot against a $${GROUPS.find(x=>x.mt5Group===over[0].group).rebateCap} cap.`,go:['plans',{}]});
  const old=DOCS.filter(d=>d.status==='Pending'&&ageDaysFromStr(d.date)>3);if(old.length)out.push({sev:'warn',t:`${old.length} KYC documents waiting more than 3 days`,b:'Each one blocks a withdrawal for that client.',go:['inbox',{tab:'kyc'}]});
  const deg=SERVERS.find(s=>s.status!=='connected');if(deg)out.push({sev:'warn',t:`${deg.name} is slow (${deg.latency} ms)`,b:`${MT5.filter(x=>x.server===deg.id).length} accounts sit on it. Approvals to them wait for the server.`,go:['settings',{sec:'servers'}]});
  const net=sumTx('deposit',7)-sumTx('withdraw',7)-sumTx('ib_withdraw',7);out.push({sev:net<0?'warn':'ok',t:`Net deposit this week: ${fmtSigned(net)}`,b:`${money(sumTx('deposit',7))} in, ${money(sumTx('withdraw',7)+sumTx('ib_withdraw',7))} out.`,go:['reports',{r:'management'}]});
  const ord={bad:0,warn:1,ok:2};return out.sort((a,b)=>ord[a.sev]-ord[b.sev])}

function findClient(q){q=q.toLowerCase().trim().replace(/[?.!]+$/,'');if(!q)return null;const m=MT5.find(x=>String(x.login)===q);if(m)return clientById(m.clientId);return CLIENTS.find(c=>c.name.toLowerCase()===q)||CLIENTS.find(c=>c.name.toLowerCase().includes(q)||c.email.includes(q))||CLIENTS.find(c=>q.split(' ').some(w=>w.length>3&&c.name.toLowerCase().includes(w)))}
function aiAnswer(q){const l=q.toLowerCase();const acts=[];let lead='',html='';const tbl=(head,rows)=>`<div class="tbl-wrap"><table class="tbl"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const cm=l.match(/(?:risk(?: check| score)?|check|tell me about|who is|find|open|about)\s+(?:on|for|of)?\s*(.+)/);
  if(/second approver|checker|four.?eyes/.test(l)){const rows=TX.filter(t=>t.needsChecker&&t.status==='Pending');lead=rows.length?`${rows.length} withdrawal${rows.length>1?'s':''} over ${money(SETTINGS.checkerThreshold)} need a second approver, ${money(rows.reduce((s,t)=>s+t.amount,0))} in total.`:'Nothing is waiting for a second approver.';if(rows.length)html=tbl(['#','Client','Amount','Age'],rows.map(t=>`<tr><td class="mono">${t.id}</td><td>${esc(clientById(t.clientId).name)}</td><td class="amt dr">${money(t.amount)}</td><td class="mono">${ageLabel(t.ts)}</td></tr>`));acts.push(['Open in Inbox','inbox',{tab:'withdraw'}])}
  else if(/shared bank|same bank|mule/.test(l)){const m={};BANKS.forEach(b=>{(m[b.acct]=m[b.acct]||[]).push(b)});const sh=Object.values(m).filter(a=>a.length>1);lead=sh.length?`${sh.length} bank account${sh.length>1?'s are':' is'} on file for more than one client: `+sh.map(a=>`••••${a[0].acct.slice(-4)} (${a.map(b=>clientById(b.clientId).name).join(' and ')})`).join('; ')+'.':'No bank account is shared between clients.';acts.push(['Risk monitor','risk',{tab:'shared'}])}
  else if(/top ib|best ib|ib.*(earn|commission)/.test(l)){const rows=[...IBS].sort((a,b)=>b.total-a.total).slice(0,5);lead=`${clientById(rows[0].clientId).name} leads with ${money(rows[0].total)} earned from ${rows[0].clients} clients.`;html=tbl(['IB','Clients','Earned'],rows.map(i=>`<tr><td>${esc(clientById(i.clientId).name)}</td><td class="mono">${i.clients}</td><td class="amt cr">${money(i.total)}</td></tr>`));acts.push(['Partners','partners',{}])}
  else if(/kyc/.test(l)){const rows=DOCS.filter(d=>d.status==='Pending');const old=rows.filter(d=>ageDaysFromStr(d.date)>3);lead=`${rows.length} KYC documents are pending, ${old.length} for more than 3 days.`;acts.push(['Review KYC','inbox',{tab:'kyc'}])}
  else if(/pending withdraw|withdrawals? (pending|waiting)/.test(l)){const rows=TX.filter(t=>t.kind==='withdraw'&&t.status==='Pending');lead=`${rows.length} withdrawals are pending, ${money(rows.reduce((s,t)=>s+t.amount,0))}. ${rows.filter(t=>clientById(t.clientId).kyc!=='Approved').length} are blocked by KYC and ${rows.filter(t=>t.needsChecker).length} need a second approver.`;acts.push(['Open withdrawals','inbox',{tab:'withdraw'}])}
  else if(/pending deposit|deposits? (pending|waiting)/.test(l)){const rows=TX.filter(t=>t.kind==='deposit'&&t.status==='Pending');lead=`${rows.length} deposits are pending, ${money(rows.reduce((s,t)=>s+t.amount,0))}. ${rows.filter(t=>!t.proof&&t.method!=='admin').length} have no proof image.`;acts.push(['Open deposits','inbox',{tab:'deposit'}])}
  else if(/net deposit|inflow|outflow|this week|this month/.test(l)){const d=/30|month/.test(l)?30:7;const n=sumTx('deposit',d)-sumTx('withdraw',d)-sumTx('ib_withdraw',d);lead=`Net deposit over the last ${d} days is ${fmtSigned(n)}: ${money(sumTx('deposit',d))} in, ${money(sumTx('withdraw',d))} client withdrawals, ${money(sumTx('ib_withdraw',d))} IB payouts.`;acts.push(['Management report','reports',{r:'management'}])}
  else if(/server|latency|mt5 connection/.test(l)){lead=SERVERS.map(s=>`${s.name}: ${s.status==='connected'?'online':'slow'}, ${s.latency} ms`).join('. ')+'.';acts.push(['MT5 servers','settings',{sec:'servers'}])}
  else if(/\br\s?0?(\d{1,2})\b|rule/.test(l)){const n=(l.match(/(\d{1,2})/)||[])[1];const r=n&&ruleById('R'+pad(+n));if(r){lead=`${r.id}: ${r.t}. ${r.rule}`;html=`<div class="ai-read" style="margin-top:8px"><div class="eyebrow">Message shown</div><span class="mono sm">${esc(r.msg)}</span></div>`}else lead='There are 32 rules, R01 to R32. Ask for one by number, for example "rule 23".';acts.push(['All rules','settings',{sec:'rules'}])}
  else if(/bonus/.test(l)){const rows=MT5.filter(m=>m.credit>0&&m.balance<m.credit);lead=`${rows.length} account${rows.length===1?'':'s'} trade mostly on bonus credit (credit larger than balance).`;acts.push(['Bonus abuse report','risk',{tab:'bonus'}])}
  else if(/ticket|support/.test(l)){const rows=TICKETS.filter(t=>t.status!=='Closed');lead=`${rows.length} tickets are open; ${rows.filter(t=>t.age>3).length} are older than 3 days.`;acts.push(['Support','support',{}])}
  else if(/risk(iest|y)|highest risk|top risk/.test(l)){const rows=CLIENTS.map(c=>({c,r:riskScore(c)})).sort((a,b)=>b.r.score-a.r.score).slice(0,5);lead=`Highest risk is ${rows[0].c.name} at ${rows[0].r.score}/100: ${rows[0].r.reasons.join('; ')}.`;html=tbl(['Client','KYC','Risk'],rows.map(x=>`<tr><td><a href="#" data-client="${x.c.id}">${esc(x.c.name)}</a></td><td>${esc(x.c.kyc)}</td><td class="mono" style="color:${riskColor(x.r.score)}">${x.r.score}</td></tr>`));acts.push(['Open client','client',{id:rows[0].c.id}])}
  else{const c=(cm&&findClient(cm[1]))||findClient(q);if(c){const r=riskScore(c);lead=`${c.name}: risk ${r.score}/100, KYC ${c.kyc.toLowerCase()}, ${mt5Of(c.id).length} MT5 account${mt5Of(c.id).length===1?'':'s'}, ${money(clientDep(c))} deposited, ${money(clientWd(c))} withdrawn, equity ${money(clientEquity(c))}.`;if(r.reasons.length)html=`<div class="ai-read" style="margin-top:8px"><div class="ai-label">Risk read</div>${r.reasons.map(x=>`<div>• ${esc(x)}</div>`).join('')}</div>`;acts.push(['Open client','client',{id:c.id}])}
    else{lead='I answer from the ledger. Try one of these, or type a client name or MT5 login.';['Who needs a second approver?','Riskiest clients','Shared bank accounts','Net deposit this month','Top IBs','Rule 23'].forEach(s=>acts.push([s,'__q']))}}
  return {lead,html,acts}}
</script>
