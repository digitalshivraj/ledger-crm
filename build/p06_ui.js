<script>
/* ===== DOM + icons ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const IC={
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
userplus:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3"/><path d="M3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
network:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5V12m0 0-5.5 5M12 12l5.5 5"/>',
percent:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
megaphone:'<path d="m3 11 18-5v12L3 14z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
bars:'<path d="M3 3v18h18M8 17v-6M13 17V7M18 17v-4"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
news:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>',
gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
lifebuoy:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
checklist:'<path d="M11 18H3M15 6H3M11 12H3M15 18l2 2 4-4M15 12l2 2 4-4"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"/>',
chevR:'<path d="m9 18 6-6-6-6"/>',chevD:'<path d="m6 9 6 6 6-6"/>',chevL:'<path d="m15 18-6-6 6-6"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',
alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
up:'<path d="M7 17 17 7M7 7h10v10"/>',down:'<path d="M17 7 7 17M17 17H7V7"/>',swap:'<path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
filter:'<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
ext:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
server:'<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
tree:'<circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9M12 12v3"/>',
flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M16 13H8M16 17H8M10 9H8"/>',
bank:'<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5"/>',
chart:'<path d="M9 5v4M9 15v4M15 3v2M15 13v6"/><rect x="7" y="9" width="4" height="6" rx="1"/><rect x="13" y="5" width="4" height="8" rx="1"/>',
tag:'<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
arrowR:'<path d="M5 12h14M12 5l7 7-7 7"/>',arrowL:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7"/><circle cx="12" cy="12" r="3"/>',
calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M16 14v4M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
ban:'<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
sparkle:'<path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6zM19 14l.9 2.6L22 17.5l-2.1.9L19 21l-.9-2.6L16 17.5l2.1-.9z"/>',
keyboard:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>',
coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82"/>',
upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const aiIcon=()=>`<svg class="spark-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${'M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6zM19 14l.9 2.6L22 17.5l-2.1.9L19 21l-.9-2.6L16 17.5l2.1-.9z'}"/></svg>`;

/* ===== Small components ===== */
const TONE={Approved:'ok',Approve:'ok',Active:'ok',Success:'ok',Publish:'ok',Published:'ok',connected:'ok',Online:'ok',IN:'ok',Pending:'warn','In progress':'warn',degraded:'warn',Slow:'warn',Medium:'warn',Rejected:'bad',Blocked:'bad',Open:'bad',High:'bad','Failed password':'bad',OUT:'bad',Inactive:'mute',Draft:'mute','Not submitted':'mute',Closed:'mute',Low:'mute'};
const SHOW={Approve:'Active',connected:'Online',degraded:'Slow',Publish:'Published'};
const pill=(s,extra='')=>`<span class="pill ${TONE[s]||'mute'} ${extra}">${esc(SHOW[s]||s)}</span>`;
const av=(name,cls='')=>`<span class="av ${cls}" style="background:${avColor(name)}" aria-hidden="true">${esc(initials(name))}</span>`;
const whoC=c=>`<div class="who">${av(c.name)}<div class="t"><b>${esc(c.name)}</b><span>${esc(c.email)}</span></div></div>`;
const cLink=c=>`<a href="#client.${c.id}" data-client="${c.id}">${esc(c.name)}</a>`;
const ring=(s,lg)=>`<span class="ring ${lg?'lg':''}" style="--p:${s};--rc:${riskColor(s)}" data-v="${s}" role="img" aria-label="Risk score ${s} of 100"></span>`;
const money0=v=>'$'+fmt0(v);
const amtH=(v,signed)=>signed?`<span class="amt ${v>0?'cr':v<0?'dr':''}">${v===0?'$0.00':fmtSigned(v)}</span>`:`<span class="amt">${money(v)}</span>`;
function spark(vals,color='var(--acc)',w=96,h=28){if(!vals.length)return '';const mx=Math.max(...vals),mn=Math.min(...vals);const sp=(mx-mn)||1;const pts=vals.map((v,i)=>`${(i/(vals.length-1||1))*w},${h-2-((v-mn)/sp)*(h-4)}`);return `<svg class="spk" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pts[pts.length-1].split(',')[0]}" cy="${pts[pts.length-1].split(',')[1]}" r="2.5" fill="${color}"/></svg>`}
const field=(id,label,input,{req,help,full}={})=>`<div class="fld ${full?'full':''}" id="f-${id}"><label for="${id}">${label}${req?'<span class="req">*</span>':''}</label>${input}${help?`<span class="help">${help}</span>`:''}</div>`;
const inp=(id,{type='text',ph='',val='',cls=''}={})=>`<input id="${id}" type="${type}" placeholder="${esc(ph)}" value="${esc(val)}" class="${cls}" autocomplete="off">`;
const sel=(id,opts,{ph,val}={})=>`<select id="${id}">${ph!==undefined?`<option value="">${esc(ph)}</option>`:''}${opts.map(o=>{const [v,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${String(v)===String(val)?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
const amtInp=(id,val='')=>`<div class="prefix"><span>USD</span><input id="${id}" inputmode="decimal" placeholder="0.00" value="${esc(val)}" autocomplete="off"></div>`;
const val=id=>{const e=document.getElementById(id);return e?(e.type==='checkbox'?e.checked:e.value):''};
const errBox=errs=>errs.map(e=>`<div class="alert bad" role="alert">${ic('alert')}<div class="body">${e.id&&e.id!=='—'?`<span class="rid">Rule ${e.id}</span><br>`:''}${esc(e.msg)}</div></div>`).join('');
const seg=(name,opts,cur)=>`<div class="seg" role="tablist">${opts.map(([v,l])=>`<button role="tab" aria-selected="${v===cur}" class="${v===cur?'on':''}" data-seg="${name}" data-v="${v}">${l}</button>`).join('')}</div>`;
const tabs=(name,opts,cur)=>`<div class="tabs" role="tablist">${opts.map(([v,l,n])=>`<button role="tab" aria-selected="${v===cur}" class="${v===cur?'on':''}" data-tab="${name}" data-v="${v}">${l}${n!=null?`<span class="n">${n}</span>`:''}</button>`).join('')}</div>`;
const chips=(name,opts,cur)=>opts.map(([v,l,n])=>`<button class="chip ${v===cur?'on':''}" data-chip="${name}" data-v="${v}">${l}${n!=null?`<span class="n">${n}</span>`:''}</button>`).join('');
const chipSel=(name,label,opts,cur)=>`<label class="chip ${cur?'on':''}">${label}<select data-fsel="${name}" aria-label="${esc(label)}"><option value="">All</option>${opts.map(o=>{const [v,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`}).join('')}</select></label>`;
const searchBox=(id,ph,v)=>`<label class="search-in">${ic('search','s')}<input id="${id}" data-search placeholder="${esc(ph)}" value="${esc(v||'')}" aria-label="${esc(ph)}"></label>`;
const kpi=({k,v,d,go,spk,tone,count})=>`<div class="card kpi" ${go?`data-go="${go}" tabindex="0" role="link"`:''}><div class="k">${k}</div><div class="v ${tone||''}" ${count!=null?`data-count="${count}"`:''}>${v}</div>${d?`<div class="d">${d}</div>`:''}${spk||''}</div>`;
const delta=(cur,prev)=>{if(!prev)return '';const p=((cur-prev)/Math.abs(prev))*100;return `<span class="delta ${p>=0?'up':'dn'}">${p>=0?'▲':'▼'} ${Math.abs(p).toFixed(0)}%</span>`};
const empty=(t,s)=>`<div style="padding:40px 20px;text-align:center"><div style="font-weight:600">${t}</div><div class="muted sm" style="margin-top:4px">${s||''}</div></div>`;

/* ===== Page state + table ===== */
const PS={};const ps=(k,d)=>PS[k]||(PS[k]=d);
const TS={},TCFG={};
function table(cfg){TCFG[cfg.key]=cfg;const st=TS[cfg.key]||(TS[cfg.key]={page:1,sort:cfg.sort||null,dir:cfg.dir||-1,sel:new Set()});const size=cfg.size||12;let rows=cfg.rows.slice();
  if(st.sort){const c=cfg.cols.find(c=>c.k===st.sort);if(c){const g=c.raw||(r=>r[c.k]);rows.sort((a,b)=>{const x=g(a),y=g(b);return (x>y?1:x<y?-1:0)*st.dir})}}
  const total=rows.length,pages=Math.max(1,Math.ceil(total/size));if(st.page>pages)st.page=pages;const view=rows.slice((st.page-1)*size,st.page*size);
  const rk=cfg.rowKey||(r=>r.id);const selAll=view.length&&view.every(r=>st.sel.has(String(rk(r))));
  const head=(cfg.select?`<th class="cb"><input type="checkbox" class="chk" data-selall="${cfg.key}" ${selAll?'checked':''} aria-label="Select all on page"></th>`:'')+cfg.cols.map(c=>`<th class="${c.r?'r':''} ${c.sort!==false?'s':''} ${st.sort===c.k?'on':''}" ${c.sort!==false?`data-sort="${c.k}"`:''} scope="col">${c.l}${c.sort!==false?`<span class="ar">${st.sort===c.k?(st.dir>0?'▲':'▼'):'↕'}</span>`:''}</th>`).join('');
  const body=view.length?view.map(r=>{const k=String(rk(r));return `<tr class="${cfg.onRow?'click':''} ${st.sel.has(k)?'sel':''}" data-rk="${esc(k)}">${cfg.select?`<td class="cb"><input type="checkbox" class="chk" data-sel="${esc(k)}" ${st.sel.has(k)?'checked':''} aria-label="Select row"></td>`:''}${cfg.cols.map(c=>`<td class="${c.r?'r':''}">${c.fmt?c.fmt(r):esc(r[c.k])}</td>`).join('')}</tr>`}).join(''):`<tr><td colspan="${cfg.cols.length+(cfg.select?1:0)}" class="empty">${cfg.empty||'Nothing matches these filters.'}</td></tr>`;
  const pg=[];const from=Math.max(1,Math.min(st.page-2,pages-4));for(let p=from;p<=Math.min(pages,from+4);p++)pg.push(`<button data-pg="${p}" class="${p===st.page?'on':''}" aria-label="Page ${p}">${p}</button>`);
  const foot=cfg.foot?`<tfoot><tr>${cfg.select?'<td></td>':''}${cfg.foot}</tr></tfoot>`:'';
  const selRows=cfg.rows.filter(r=>st.sel.has(String(rk(r))));
  return `<div data-t="${cfg.key}"><div class="tbl-wrap"><table class="tbl"><thead><tr>${head}</tr></thead><tbody>${body}</tbody>${foot}</table></div>${total>size?`<div class="pager"><span>${(st.page-1)*size+1}–${Math.min(total,st.page*size)} of ${total}</span><span class="sp"></span><button data-pg="${st.page-1}" ${st.page===1?'disabled':''} aria-label="Previous page">${ic('chevL','s')}</button>${pg.join('')}<button data-pg="${st.page+1}" ${st.page===pages?'disabled':''} aria-label="Next page">${ic('chevR','s')}</button></div>`:`<div class="pager"><span>${total} ${total===1?'row':'rows'}</span></div>`}${cfg.bulk&&selRows.length?`<div class="bulkbar" role="toolbar"><b>${selRows.length}</b> selected<span style="width:8px"></span>${cfg.bulk(selRows)}<button class="btn ghost sm" data-clearsel="${cfg.key}">Clear</button></div>`:''}</div>`}
function bindTables(root){root.querySelectorAll('[data-t]').forEach(w=>{const key=w.dataset.t,cfg=TCFG[key],st=TS[key];if(!cfg)return;const rk=cfg.rowKey||(r=>r.id);
  w.querySelectorAll('[data-sort]').forEach(th=>th.onclick=()=>{const k=th.dataset.sort;if(st.sort===k)st.dir*=-1;else{st.sort=k;st.dir=-1}render()});
  w.querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{st.page=+b.dataset.pg;render()});
  w.querySelectorAll('[data-sel]').forEach(cb=>{cb.onclick=e=>e.stopPropagation();cb.onchange=()=>{cb.checked?st.sel.add(cb.dataset.sel):st.sel.delete(cb.dataset.sel);render()}});
  w.querySelectorAll('[data-selall]').forEach(cb=>cb.onchange=()=>{w.querySelectorAll('[data-sel]').forEach(x=>cb.checked?st.sel.add(x.dataset.sel):st.sel.delete(x.dataset.sel));render()});
  w.querySelectorAll('[data-clearsel]').forEach(b=>b.onclick=()=>{st.sel.clear();render()});
  w.querySelectorAll('.cb').forEach(td=>td.onclick=e=>e.stopPropagation());
  if(cfg.onRow)w.querySelectorAll('tbody tr[data-rk]').forEach(tr=>{tr.tabIndex=0;const go=()=>{const r=cfg.rows.find(x=>String(rk(x))===tr.dataset.rk);if(r)cfg.onRow(r)};tr.onclick=e=>{if(e.target.closest('a,button,input,select'))return;go()};tr.onkeydown=e=>{if(e.key==='Enter')go()}});
  w.querySelectorAll('[data-bulk]').forEach(b=>b.onclick=()=>{const rows=cfg.rows.filter(r=>st.sel.has(String(rk(r))));cfg.onBulk&&cfg.onBulk(b.dataset.bulk,rows,()=>{st.sel.clear();render()})})})}
function exportCSV(name,cols,rows){const csv=[cols.map(c=>c.l).join(',')].concat(rows.map(r=>cols.map(c=>'"'+String(c.csv?c.csv(r):c.raw?c.raw(r):r[c.k]??'').replace(/<[^>]+>/g,'').replace(/"/g,'""')+'"').join(','))).join('\n');
  const done=()=>{toast(`${rows.length} rows of ${name} copied as CSV. Paste into Excel or Sheets.`);audit('export.csv',name,'—',rows.length+' rows')};
  try{navigator.clipboard.writeText(csv).then(done).catch(()=>{showCSV(csv)})}catch(e){showCSV(csv)}}
function showCSV(csv){modal(`<div class="card-h"><h3>CSV export</h3><div class="r"><button class="ibtn sm" data-close aria-label="Close">${ic('x','s')}</button></div></div><div class="card-b"><p class="muted sm" style="margin-bottom:8px">Select all and copy.</p><textarea class="inp mono" style="min-height:260px;font-size:12px" readonly>${esc(csv)}</textarea></div>`)}

/* ===== Overlays ===== */
let sheetCtx=null;
function sheet({title,sub='',body,foot='',wide=false,onBind}){sheetCtx={onBind};$('#sheetTitle').textContent=title;$('#sheetSub').innerHTML=sub;$('#sheetBody').innerHTML=body;$('#sheetFoot').innerHTML=foot;$('#sheet').classList.toggle('wide',wide);$('#scrim').classList.add('on');$('#sheet').classList.add('on');bindCommon($('#sheet'));$('#sheet').querySelectorAll('[data-x]').forEach(b=>b.onclick=closeSheet);onBind&&onBind($('#sheet'));setTimeout(()=>{const f=$('#sheetBody').querySelector('input:not([type=checkbox]):not([readonly]),select,textarea');(f||$('#sheetClose')).focus({preventScroll:true})},60)}
function closeSheet(){$('#sheet').classList.remove('on');if(!$('#cop').classList.contains('on'))$('#scrim').classList.remove('on');sheetCtx=null}
function modal(html,onBind){$('#modalBox').innerHTML=html;$('#modal').classList.add('on');$('#scrim').classList.add('on');$('#modalBox').querySelectorAll('[data-close]').forEach(b=>b.onclick=closeModal);onBind&&onBind($('#modalBox'));setTimeout(()=>{const f=$('#modalBox').querySelector('input,textarea,button.p,button');f&&f.focus()},40)}
function closeModal(){$('#modal').classList.remove('on');if(!$('#sheet').classList.contains('on')&&!$('#cop').classList.contains('on'))$('#scrim').classList.remove('on')}
function confirmBox({title,body,ok='Confirm',tone='p',type}){return new Promise(res=>{modal(`<div class="card-h"><h3>${esc(title)}</h3></div><div class="card-b stack" style="gap:12px">${body}${type?field('cfType',`Type <b class="mono">${esc(type)}</b> to confirm`,inp('cfType'),{}):''}</div><div class="sheet-f"><button class="btn" id="cfNo">Cancel</button><button class="btn ${tone}" id="cfOk" ${type?'disabled':''}>${esc(ok)}</button></div>`,box=>{box.querySelector('#cfNo').onclick=()=>{closeModal();res(false)};box.querySelector('#cfOk').onclick=()=>{closeModal();res(true)};const t=box.querySelector('#cfType');if(t)t.oninput=()=>{box.querySelector('#cfOk').disabled=t.value!==type}})})}
let menuOpen=null;
function openMenu(anchor,items,{align='right',cls=''}={}){const m=$('#menu');m.className='menu on '+cls;m.innerHTML=items.map((it,i)=>it==='sep'?'<div class="sep"></div>':it.head?`<div class="mh eyebrow">${it.head}</div>`:it.html?it.html:`<button class="mi ${it.tone||''}" role="menuitem" data-mi="${i}">${it.icon?ic(it.icon):''}<span>${esc(it.label)}</span>${it.kbd?`<kbd>${it.kbd}</kbd>`:''}</button>`).join('');
  const r=anchor.getBoundingClientRect();m.style.top=Math.min(r.bottom+6,innerHeight-m.offsetHeight-8)+'px';const w=m.offsetWidth;m.style.left=Math.max(8,Math.min(align==='right'?r.right-w:r.left,innerWidth-w-8))+'px';
  m.querySelectorAll('[data-mi]').forEach(b=>b.onclick=()=>{closeMenu();items[+b.dataset.mi].run()});menuOpen=anchor;const first=m.querySelector('.mi');first&&first.focus();
  m.onkeydown=e=>{const list=[...m.querySelectorAll('.mi')];const i=list.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();list[(i+1)%list.length].focus()}if(e.key==='ArrowUp'){e.preventDefault();list[(i-1+list.length)%list.length].focus()}if(e.key==='Escape'){closeMenu();anchor.focus()}};return m}
function closeMenu(){$('#menu').classList.remove('on');menuOpen=null}
document.addEventListener('mousedown',e=>{if(menuOpen&&!e.target.closest('#menu')&&!menuOpen.contains(e.target))closeMenu()});
function toast(m,k='ok'){const t=document.createElement('div');t.className='toast '+k;t.setAttribute('role','status');t.innerHTML=`${ic(k==='ok'?'check':k==='bad'?'alert':'info')}<div>${m}</div>`;$('#toasts').appendChild(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),220)},4200)}
function copyText(t,label='Copied'){try{navigator.clipboard.writeText(t).then(()=>toast(label)).catch(()=>toast('Copy failed. Select the text: '+esc(t),'warn'))}catch(e){toast('Copy failed. Select the text: '+esc(t),'warn')}}

/* ===== Chart ===== */
function areaChart(id,series,labels,{h=240,fmtV=v=>'$'+fmt0(v)}={}){const w=900,pl=56,pr=12,pt=12,pb=26;const all=series.flatMap(s=>s.v);const mx=Math.max(1,...all)*1.12;const n=labels.length;const x=i=>pl+i*(w-pl-pr)/Math.max(1,n-1);const y=v=>pt+(h-pt-pb)*(1-v/mx);
  let g='';[0,.25,.5,.75,1].forEach(f=>{const v=mx*f;g+=`<line x1="${pl}" x2="${w-pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-dasharray="${f?'2 4':''}"/><text x="${pl-8}" y="${y(v)+4}" text-anchor="end" font-size="10.5" fill="var(--muted)" font-family="var(--mono)">${f?fmtV(v).replace('$','$'):'0'}</text>`});
  const step=Math.ceil(n/7);labels.forEach((l,i)=>{if(i%step===0||i===n-1)g+=`<text x="${x(i)}" y="${h-6}" text-anchor="middle" font-size="10.5" fill="var(--muted)" font-family="var(--mono)">${l}</text>`});
  series.forEach((s,si)=>{const pts=s.v.map((v,i)=>[x(i),y(v)]);const d='M'+pts.map(p=>p.join(',')).join(' L');g+=`<defs><linearGradient id="${id}g${si}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity="${s.fill?.22:0}"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient></defs>`;if(s.fill)g+=`<path d="${d} L${x(n-1)},${y(0)} L${x(0)},${y(0)} Z" fill="url(#${id}g${si})"/>`;g+=`<path class="line" d="${d}" fill="none" stroke="${s.c}" stroke-width="${s.w||2}" stroke-linejoin="round" stroke-linecap="round" ${s.dash?`stroke-dasharray="${s.dash}" style="animation:none"`:''}/>`;g+=`<circle cx="${pts[n-1][0]}" cy="${pts[n-1][1]}" r="3.5" fill="${s.c}"/>`});
  g+=`<line id="${id}x" x1="0" x2="0" y1="${pt}" y2="${h-pb}" stroke="var(--line-2)" opacity="0"/><rect id="${id}hit" x="${pl}" y="0" width="${w-pl-pr}" height="${h}" fill="transparent"/>`;
  CHARTS[id]={series,labels,x,w,pl,pr,n,fmtV};
  return `<div class="chart" id="${id}"><svg viewBox="0 0 ${w} ${h}" height="${h}" role="img" aria-label="${esc(series.map(s=>s.name).join(', '))} over ${n} days">${g}</svg><div class="tt" id="${id}tt"></div></div>`}
const CHARTS={};
function bindCharts(root){root.querySelectorAll('.chart').forEach(el=>{const c=CHARTS[el.id];if(!c)return;const svg=el.querySelector('svg'),tt=el.querySelector('.tt'),ln=el.querySelector(`#${el.id}x`);
  const move=e=>{const r=svg.getBoundingClientRect();const sx=(e.clientX-r.left)/r.width*c.w;const i=Math.max(0,Math.min(c.n-1,Math.round((sx-c.pl)/((c.w-c.pl-c.pr)/Math.max(1,c.n-1)))));const px=c.x(i);ln.setAttribute('x1',px);ln.setAttribute('x2',px);ln.setAttribute('opacity',1);
    tt.innerHTML=`<div class="eyebrow" style="margin-bottom:4px">${c.labels[i]}</div>`+c.series.map(s=>`<div class="r"><span><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${s.c};margin-right:6px"></i>${s.name}</span><b class="mono">${c.fmtV(s.v[i])}</b></div>`).join('');tt.classList.add('on');const left=(px/c.w)*r.width;tt.style.left=Math.min(left+12,r.width-tt.offsetWidth-4)+'px';tt.style.top='8px'};
  svg.addEventListener('mousemove',move);svg.addEventListener('mouseleave',()=>{tt.classList.remove('on');ln.setAttribute('opacity',0)})})}

/* ===== Router ===== */
const S={route:'home',params:{}};const ROUTES={};
const route=(name,def)=>{ROUTES[name]=def};
function go(r,p={}){if(!ROUTES[r]){toast('That page does not exist yet','bad');return}closeMenu();if($('#sheet').classList.contains('on'))closeSheet();S.route=r;S.params=p;const h=r+(p.id!=null?'.'+p.id:p.sec?'.'+p.sec:'');try{history.replaceState(null,'','#'+h)}catch(e){}render(true);window.scrollTo(0,0);$('#app').classList.remove('nav-open')}
function render(fresh){const r=ROUTES[S.route];const root=$('#content');const ae=document.activeElement;const fid=ae&&ae.id&&root.contains(ae)?ae.id:null;const selS=fid&&ae.selectionStart!=null?ae.selectionStart:null;
  root.innerHTML=`<div class="${fresh?'reveal':''}" style="display:flex;flex-direction:column;gap:16px;min-width:0">${r.render(S.params)}</div>`;r.bind&&r.bind(root,S.params);bindCommon(root);bindTables(root);bindCharts(root);renderNav();renderCrumbs();if(fresh)countUp(root);
  if(fid){const el=document.getElementById(fid);if(el){el.focus({preventScroll:true});if(selS!=null&&el.setSelectionRange)try{el.setSelectionRange(selS,selS)}catch(e){}}}}
function bindCommon(root){root.querySelectorAll('[data-go]').forEach(b=>{if(b.dataset.bound)return;b.dataset.bound=1;const f=e=>{if(e.type==='keydown'&&e.key!=='Enter')return;e.preventDefault();go(b.dataset.go,b.dataset.p?JSON.parse(b.dataset.p):{})};b.addEventListener('click',f);if(b.tagName!=='BUTTON'&&b.tagName!=='A')b.addEventListener('keydown',f)});
  root.querySelectorAll('[data-client]').forEach(a=>{if(a.dataset.bound)return;a.dataset.bound=1;a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();go('client',{id:+a.dataset.client})})});
  root.querySelectorAll('[data-copy]').forEach(b=>b.onclick=e=>{e.stopPropagation();copyText(b.dataset.copy)});
  root.querySelectorAll('[data-run]').forEach(b=>{if(b.dataset.bound)return;b.dataset.bound=1;b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const [fn,...args]=b.dataset.run.split('|');ACTIONS[fn]&&ACTIONS[fn](...args)})})}
const ACTIONS={};
const P=o=>`data-p='${JSON.stringify(o).replace(/'/g,'&#39;')}'`;
function countUp(root){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;root.querySelectorAll('[data-count]').forEach(el=>{const tgt=+el.dataset.count;const txt=el.textContent;const isMoney=txt.trim().startsWith('$')||txt.trim().startsWith('−$')||txt.trim().startsWith('+$');const neg=txt.includes('−');const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/800);const e=1-Math.pow(1-k,3);const v=tgt*e;el.textContent=isMoney?(neg?'−':txt.trim().startsWith('+')?'+':'')+'$'+fmt0(Math.abs(v)):fmt0(v);if(k<1)requestAnimationFrame(tick);else el.textContent=txt};requestAnimationFrame(tick)})}

/* ===== Navigation ===== */
const NAV=[
 [null,[['home','Home','home'],['inbox','Inbox','inbox',()=>pendingCounts().all,true]]],
 ['Book',[['clients','Clients','users'],['accounts','Trading accounts','layers'],['money','Money','wallet']]],
 ['Partners',[['partners','IB network','network'],['plans','Commission plans','percent'],['marketing','Marketing partners','megaphone']]],
 ['Risk',[['compliance','KYC & banks','shield',()=>pendingCounts().kyc+pendingCounts().bank],['risk','Risk monitor','activity'],['audit','Audit trail','history']]],
 ['Grow',[['reports','Reports','bars'],['engage','Campaigns','mail'],['support','Support','lifebuoy',()=>pendingCounts().tickets]]],
 ['Admin',[['settings','Settings','settings']]]];
const NAV_PARENT={client:'clients'};
function navLabel(r){for(const [sec,items] of NAV)for(const it of items)if(it[0]===r)return {sec,label:it[1]};return null}
function renderNav(){const cur=NAV_PARENT[S.route]||S.route;$('#nav').innerHTML=NAV.map(([sec,items])=>`<div class="nav-sec">${sec?`<span class="eyebrow">${sec}</span>`:''}${items.map(([k,l,icn,cnt,hot])=>{const n=cnt?cnt():0;return `<button class="nav-i ${cur===k?'on':''}" data-nav="${k}" ${cur===k?'aria-current="page"':''}>${ic(icn)}<span>${l}</span>${n?`<span class="cnt ${hot?'hot':''}">${n}</span>`:''}</button>`}).join('')}</div>`).join('');
  $$('#nav [data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));
  const d=setupDone();$('#setupMini').innerHTML=d<SETUP_STEPS.length?`<div class="row"><span style="font-weight:600">${ic('checklist','s')} Setup guide</span><span class="mono muted">${d}/${SETUP_STEPS.length}</span></div><div class="bar"><i style="width:${d/SETUP_STEPS.length*100}%"></i></div>`:`<div class="row" style="margin:0"><span style="font-weight:600">${ic('check','s')} Setup complete</span></div>`;
  $('#bellDot').classList.toggle('hidden',!pendingCounts().unread);
  const deg=SERVERS.filter(s=>s.status!=='connected').length;$('#liveChip').classList.toggle('deg',deg>0);$('#liveTxt').textContent=`Live · ${SERVERS.length} MT5 servers${deg?` · ${deg} slow`:''}`}
function renderCrumbs(){const r=ROUTES[S.route];const n=navLabel(NAV_PARENT[S.route]||S.route);const parts=[];if(n&&n.sec)parts.push(`<span>${n.sec}</span>`);if(NAV_PARENT[S.route]){const pn=navLabel(NAV_PARENT[S.route]);parts.push(`<a href="#${NAV_PARENT[S.route]}" data-go="${NAV_PARENT[S.route]}">${pn.label}</a>`)}parts.push(`<b>${esc(r.crumb?r.crumb(S.params):(n?n.label:r.title||''))}</b>`);$('#crumbs').innerHTML=parts.join(ic('chevR'));bindCommon($('#crumbs'))}

/* ===== Command palette ===== */
const CMDS=[['New deposit','down',()=>ACTIONS.newTx('deposit')],['New withdrawal','up',()=>ACTIONS.newTx('withdraw')],['New internal transfer','swap',()=>ACTIONS.newTx('transfer')],['Pay an IB','coins',()=>ACTIONS.newTx('ib')],['Add a client','userplus',()=>ACTIONS.newClient()],['Open an MT5 account','layers',()=>ACTIONS.newMT5()],['Give or remove bonus','gift',()=>ACTIONS.newTx('bonus')],['Send an email campaign','mail',()=>go('engage',{tab:'email'})],['Ask Copilot','sparkle',()=>openCop()],['Switch theme','sun',()=>toggleTheme()]];
let palSel=0,palItems=[];
function openPalette(){$('#palette').classList.add('on');$('#palIn').value='';palRender('');setTimeout(()=>$('#palIn').focus(),20)}
function closePalette(){$('#palette').classList.remove('on')}
function palRender(q){q=q.trim().toLowerCase();const out=[];
  const pages=Object.entries(ROUTES).filter(([k,r])=>r.title&&!['client'].includes(k)).map(([k,r])=>({g:'Pages',l:r.title,s:'',i:'arrowR',run:()=>go(k)}));
  const cmds=CMDS.map(([l,i,run])=>({g:'Actions',l,i,run,s:''}));
  if(!q){out.push(...cmds.slice(0,6),...pages.slice(0,8))}else{
    CLIENTS.filter(c=>c.name.toLowerCase().includes(q)||c.email.includes(q)||c.phone.replace(/\s/g,'').includes(q.replace(/\s/g,''))).slice(0,6).forEach(c=>out.push({g:'Clients',l:c.name,s:c.email,i:'user',run:()=>go('client',{id:c.id})}));
    MT5.filter(m=>String(m.login).includes(q)).slice(0,5).forEach(m=>out.push({g:'MT5 accounts',l:'MT5 '+m.login,s:clientById(m.clientId).name+' · '+m.group,i:'layers',run:()=>ACTIONS.account(m.login)}));
    TICKETS.filter(t=>t.tid.toLowerCase().includes(q)||t.title.toLowerCase().includes(q)).forEach(t=>out.push({g:'Tickets',l:t.title,s:t.tid,i:'lifebuoy',run:()=>go('support',{sel:t.id})}));
    cmds.filter(c=>c.l.toLowerCase().includes(q)).forEach(c=>out.push(c));pages.filter(p=>p.l.toLowerCase().includes(q)).forEach(p=>out.push(p));
    out.push({g:'Copilot',l:`Ask Copilot: "${q}"`,s:'',i:'sparkle',run:()=>{openCop();copAsk(q)}})}
  palItems=out;palSel=0;let lastG='';$('#palRes').innerHTML=out.length?out.map((it,i)=>{const h=it.g!==lastG?`<div class="grp eyebrow">${it.g}</div>`:'';lastG=it.g;return h+`<div class="it ${i===0?'on':''}" data-pi="${i}" role="option">${ic(it.i)}<div style="min-width:0;flex:1">${esc(it.l)} ${it.s?`<span>· ${esc(it.s)}</span>`:''}</div></div>`}).join(''):empty('No matches','Try a client name, email, MT5 login or ticket ID.');
  $$('#palRes [data-pi]').forEach(el=>{el.onclick=()=>{closePalette();palItems[+el.dataset.pi].run()};el.onmousemove=()=>{palSel=+el.dataset.pi;palHi()}})}
function palHi(){$$('#palRes [data-pi]').forEach(el=>el.classList.toggle('on',+el.dataset.pi===palSel));const on=$('#palRes .it.on');on&&on.scrollIntoView({block:'nearest'})}
$('#palIn').addEventListener('input',e=>palRender(e.target.value));
$('#palIn').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();palSel=Math.min(palItems.length-1,palSel+1);palHi()}if(e.key==='ArrowUp'){e.preventDefault();palSel=Math.max(0,palSel-1);palHi()}if(e.key==='Enter'&&palItems[palSel]){closePalette();palItems[palSel].run()}if(e.key==='Escape')closePalette()});
$('#palette').addEventListener('mousedown',e=>{if(e.target.id==='palette')closePalette()});

/* ===== Copilot ===== */
const COP={log:[],busy:false};
function openCop(){$('#cop').classList.add('on');$('#scrim').classList.add('on');if(!COP.log.length)COP.log.push({who:'bot',lead:`Ready. ${pendingCounts().all} requests are open and ${aiInsights().filter(i=>i.sev==='bad').length} need attention. Ask me about approvals, a client, an IB or a rule.`,html:'',acts:[],done:true});copRender();$('#copSugg').innerHTML=['Who needs a second approver?','Riskiest clients','Shared bank accounts','Net deposit this month','Top IBs','Rule 23'].map(s=>`<button type="button">${s}</button>`).join('');$$('#copSugg button').forEach(b=>b.onclick=()=>copAsk(b.textContent));setTimeout(()=>$('#copIn').focus(),80)}
function closeCop(){$('#cop').classList.remove('on');if(!$('#sheet').classList.contains('on'))$('#scrim').classList.remove('on')}
function copRender(){const b=$('#copBody');b.innerHTML=COP.log.map(m=>m.who==='me'?`<div class="msg me">${esc(m.text)}</div>`:`<div class="msg bot"><div class="lead ${m.done?'':'caret'}">${esc(m.lead)}</div>${m.done?m.html+(m.acts.length?`<div class="acts">${m.acts.map(a=>`<button class="btn sm" data-cg="${a[1]}" ${P(a[2]||{})} data-q="${esc(a[0])}">${esc(a[0])}${a[1]!=='__q'?ic('arrowR','s'):''}</button>`).join('')}</div>`:''):''}</div>`).join('')+(COP.busy?'<div class="msg bot"><span class="typing"><i></i><i></i><i></i></span></div>':'');b.scrollTop=b.scrollHeight;
  b.querySelectorAll('[data-cg]').forEach(x=>x.onclick=()=>{if(x.dataset.cg==='__q'){copAsk(x.dataset.q);return}closeCop();go(x.dataset.cg,JSON.parse(x.dataset.p||'{}'))});b.querySelectorAll('[data-client]').forEach(a=>a.onclick=e=>{e.preventDefault();closeCop();go('client',{id:+a.dataset.client})})}
function copAsk(q){q=String(q||'').trim();if(!q||COP.busy)return;COP.log.push({who:'me',text:q});COP.busy=true;copRender();$('#copIn').value='';
  setTimeout(()=>{const a=aiAnswer(q);COP.busy=false;const m={who:'bot',lead:'',html:a.html,acts:a.acts,done:false};COP.log.push(m);copRender();const el=$('#copBody .msg.bot:last-child .lead');const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=0;const step=()=>{i+=rm?a.lead.length:4;m.lead=a.lead.slice(0,i);el.textContent=m.lead;if(i<a.lead.length)setTimeout(step,14);else{m.done=true;copRender()}};step()},420)}
$('#copForm').addEventListener('submit',e=>{e.preventDefault();copAsk($('#copIn').value)});

/* ===== Notifications ===== */
function openNotifs(anchor){const items=NOTIFS.slice(0,14);const m=openMenu(anchor,[{html:`<div class="nh"><b style="font-size:14px">Notifications</b><span class="sp"></span><button class="btn ghost xs" id="nAll">Mark all read</button></div><div class="nl">${items.map(n=>`<div class="nn ${n.read?'read':''}" data-n="${n.id}"><i></i><div><div>${n.m}</div><div class="tm">${esc(n.t)}</div></div></div>`).join('')}</div>`}],{cls:'notif-pop'});
  m.querySelector('#nAll').onclick=()=>{NOTIFS.forEach(n=>n.read=true);closeMenu();renderNav()};m.querySelectorAll('[data-n]').forEach(el=>el.onclick=()=>{const n=NOTIFS.find(x=>x.id==el.dataset.n);n.read=true;closeMenu();if(n.txId)go('inbox',{sel:'tx-'+n.txId});else renderNav()})}

/* ===== Theme ===== */
function setTheme(t){if(t==='light')document.documentElement.setAttribute('data-theme','light');else document.documentElement.removeAttribute('data-theme');try{localStorage.setItem('ledger-theme',t)}catch(e){}$('#themeBtn').innerHTML=ic(t==='light'?'moon':'sun','s');$('#themeBtn').setAttribute('aria-label',t==='light'?'Switch to dark theme':'Switch to light theme')}
function toggleTheme(){setTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light');render()}
</script>
