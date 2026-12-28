/* ux.js - load AFTER app.js. Replaces the list rendering; app.js sync logic is untouched. */
(()=>{
let usualEditing=false;

/* ---------- Icons: Lucide line icons as inline SVG (the same set React Icons ships as "lu") ---------- */
const ICONS={
  cart:`<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>`,
  wallet:`<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>`,
  grid:`<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`,
  users:`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
  house:`<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`,
  layers:`<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>`,
  shield:`<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`,
  pencil:`<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>`,
  tag:`<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>`,
  trash:`<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>`,
  'check-circle':`<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>`,
  sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`,
  'cloud-sun':`<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>`,
  moon:`<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
  mic:`<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>`,
  fingerprint:`<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>`,
  rotate:`<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>`,
  share:`<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>`,
  search:`<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
  'chevron-left':`<path d="m15 18-6-6 6-6"/>`,
  'chevron-down':`<path d="m6 9 6 6 6-6"/>`,
  ellipsis:`<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>`,
  clipboard:`<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>`,
  dollar:`<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>`,
  basket:`<path d="m15 11-1 9"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="M4.5 15.5h15"/><path d="m5 11 4-7"/><path d="m9 11 1 9"/>`,
  backspace:`<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>`,
  leaf:`<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>`,
  milk:`<path d="M8 2h8"/><path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"/><path d="M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/>`,
  fish:`<path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3z"/><circle cx="8" cy="11" r=".6" fill="currentColor"/>`,
  wheat:`<path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"/><path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"/><path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"/><path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"/>`,
  snowflake:`<line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>`,
  package:`<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>`,
  cup:`<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/><path d="m12 8 1-6h2"/>`,
  sparkles:`<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>`,
  bag:`<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>`
};
const ic=(n,s=20)=>`<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n]||''}</svg>`;
// aisle icons (app.js reads this EMOJI object when it renders aisles)
Object.assign(EMOJI,{'Produce':ic('leaf'),'Dairy':ic('milk'),'Meat and seafood':ic('fish'),'Bakery':ic('wheat'),'Frozen food':ic('snowflake'),'Pantry':ic('package'),'Drinks':ic('cup'),'Household':ic('sparkles'),'Other':ic('bag')});
const list=document.querySelector('#shopping-list');
list.insertAdjacentHTML('beforebegin','<div class="progress" id="list-progress"></div>');
list.insertAdjacentHTML('afterend','<div class="total-bar" id="total-bar" hidden></div>');
document.body.insertAdjacentHTML('beforeend','<dialog class="sheet" id="item-sheet" aria-label="Item options"></dialog>');
const sheet=document.querySelector('#item-sheet');
const hasPrice=i=>i.price!==''&&i.price!=null;

const row=i=>{
  const price=finalPrice(i),old=(Number(i.price)||0)*(Number(i.quantity)||1),saving=old-price;
  const priceHtml=i.alreadyHave?'At home':hasPrice(i)?money(price)+(saving>0?`<span class="old-price">${money(old)}</span>`:''):'';
  const details=[(Number(i.quantity)!==1||i.unit!=='pieces')?`${esc(i.quantity||1)} ${esc(i.unit||'pieces')}`:'',i.notes?esc(i.notes):'',i.alreadyHave?'Already have':'',i.addedBy&&i.addedBy!=='You'?'Added by '+esc(i.addedBy):''].filter(Boolean).join(' · ');
  return `<article class="g-item ${i.bought?'is-bought':''} ${i.alreadyHave?'is-already-have':''}" data-row="${i.id}">
    <input class="check-box" type="checkbox" data-toggle="${i.id}" ${i.bought?'checked':''} aria-label="Mark ${esc(i.name)} as bought">
    <div class="g-main"><div class="item-name">${esc(i.name)}</div><div class="item-details">${details}</div></div>
    <div class="item-price">${priceHtml}</div>
    <button class="more-btn" data-menu="${i.id}" aria-label="Options for ${esc(i.name)}">${ic('ellipsis',22)}</button></article>`;
};

window.renderHome=function(){
  const items=data.items,todo=items.filter(i=>!i.bought),done=items.filter(i=>i.bought);
  const need=items.filter(i=>!i.alreadyHave),doneN=need.filter(i=>i.bought).length;
  const t=totals();
  let html='';
  if(!items.length){
    html='<div class="empty-state">Your list is empty.<br>Type an item above, or tap one of your usual items.</div>';
  }else{
    html=CATEGORIES.map(cat=>{
      const rows=todo.filter(i=>i.category===cat);
      return rows.length?`<div class="aisle"><h3 class="aisle-title"><span>${EMOJI[cat]}</span>${cat}</h3>${rows.map(row).join('')}</div>`:'';
    }).join('');
    if(!todo.length)html=`<div class="all-done"><strong>${ic('check-circle',22)} Everything is in the trolley!</strong><button class="button primary" data-finish-trip>Finish trip</button></div>`;
    if(done.length)html+=`<div class="aisle"><h3 class="aisle-title"><span>${ic('cart',16)}</span>In the trolley (${done.length})</h3>${done.map(row).join('')}</div>`;
  }
  list.innerHTML=html;

  document.querySelector('#list-progress').innerHTML=need.length?`<div class="progress-text"><span>${doneN} of ${need.length} in the trolley</span><span>${Math.round(doneN/need.length*100)}%</span></div><div class="progress-bar"><i style="width:${doneN/need.length*100}%"></i></div>`:'';

  const bar=document.querySelector('#total-bar'),left=(Number(data.budget)||0)-t.after;
  bar.hidden=!items.length;bar.classList.toggle('over',!!data.budget&&left<0);
  bar.innerHTML=`<div><small>Estimated total</small><strong>${money(t.after)}</strong></div><div class="left"><small>${data.budget?(left<0?'Over budget by':'Budget left'):'Items to buy'}</small><strong>${data.budget?money(Math.abs(left)):need.filter(i=>!i.bought).length}</strong></div>`;

  document.querySelector('#total-before').textContent=money(t.before);
  document.querySelector('#total-savings').textContent=money(t.saved);
  document.querySelector('#total-final').textContent=money(t.after);
  document.querySelector('#item-count').textContent=`${items.length} ${items.length===1?'item':'items'}`+(activeHousehold?` · ${activeHousehold.name}`:'');
  document.querySelector('#budget-summary').textContent=data.budget?`${money(Math.max(0,data.budget-t.after))} left from your ${money(data.budget)} budget.`:'Set a budget on the Budget page to see what is left.';

  renderGreeting();
  renderGroupBanner();
  // Usual items: hide ones already on the list; "Edit" shows remove buttons instead of prompt()
  const onList=new Set(todo.map(i=>i.name.toLowerCase()));
  const chips=usualEditing?data.usual:data.usual.filter(x=>!onList.has(x.toLowerCase()));
  document.querySelector('#usual-items').innerHTML=chips.length
    ?chips.map(x=>usualEditing?`<button class="usual-chip editing" data-unusual="${esc(x)}"><span>×</span>${esc(x)}</button>`:`<button class="usual-chip" data-usual="${esc(x)}"><span>+</span>${esc(x)}</button>`).join('')
    :`<span class="hint">${data.usual.length?'All your usual items are on the list':'Items you add will show up here for next time.'}</span>`;
};

const um=document.querySelector('#usual-manage');
um.onclick=()=>{usualEditing=!usualEditing;um.textContent=usualEditing?'Done':'Edit';renderHome()};

function openSheet(id){
  const i=data.items.find(x=>x.id===id);if(!i)return;
  sheet.innerHTML=`<div class="sheet-in"><h3>${esc(i.name)}</h3><p>${esc(i.quantity||1)} ${esc(i.unit||'pieces')}${hasPrice(i)?' · '+money(finalPrice(i)):''}</p>
  <button class="sheet-btn" data-edit="${i.id}">${ic('pencil')}Edit item</button>
  <button class="sheet-btn" data-price="${i.id}">${ic('tag')}${hasPrice(i)?'Edit price':'Add price'}</button>
  <button class="sheet-btn" data-have="${i.id}">${ic('house')}${i.alreadyHave?'I need to buy this':'I already have this'}</button>
  <label class="sheet-move">Move to aisle<select data-move="${i.id}" aria-label="Move ${esc(i.name)} to another aisle">${CATEGORIES.map(c=>`<option ${i.category===c?'selected':''}>${c}</option>`).join('')}</select></label>
  <button class="sheet-btn danger-text" data-delete="${i.id}">${ic('trash')}Delete from list</button>
  <button class="sheet-btn center">Close</button></div>`;
  sheet.showModal();
}
// Close the sheet on any button or backdrop tap. This runs before app.js's own handlers.
sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('button'))sheet.close()});
sheet.addEventListener('change',()=>sheet.close());

document.addEventListener('click',e=>{
  if(e.target.closest('[data-finish-trip]')){openTripSheet();return}
  if(e.target.closest('[data-dismiss-banner]')){localStorage.setItem('fiji-banner-off','1');renderGroupBanner();return}
  const m=e.target.closest('[data-menu]');if(m){openSheet(m.dataset.menu);return}
  const u=e.target.closest('[data-unusual]');
  if(u){data.usual=data.usual.filter(x=>x!==u.dataset.unusual);save();return}
  // Tap anywhere on a row (not a button/checkbox) to tick it
  const r=e.target.closest('.g-item');
  if(r&&!e.target.closest('input,button,select')){
    const i=data.items.find(x=>x.id===r.dataset.row);
    if(i){i.bought=!i.bought;i.updatedAt=Date.now();save()}
  }
});

/* ---------- Friendly greeting ---------- */
document.querySelector('#page-home').insertAdjacentHTML('afterbegin','<div class="greeting" id="greeting"></div>');
function renderGreeting(){
  const el=document.querySelector('#greeting');if(!el)return;
  const h=new Date().getHours(),part=h<12?'Good morning':h<18?'Good afternoon':'Good evening',icon=h<12?'sun':h<18?'cloud-sun':'moon';
  const raw=signedInUser?.user_metadata?.name||signedInUser?.email?.split('@')[0]||'';
  const name=raw?raw.charAt(0).toUpperCase()+raw.slice(1):'';
  const left=data.items.filter(i=>!i.bought&&!i.alreadyHave).length;
  el.innerHTML=`<h1>${part}${name?', '+esc(name):''} <span class="g-ic">${ic(icon,26)}</span></h1><p>${!data.items.length?'Your list is empty. Add what you need below.':left?`${left} ${left===1?'item':'items'} left to buy.`:'All done. Nice shopping!'}</p>`;
}

/* ---------- Group / invite visibility ---------- */
document.querySelector('#page-home').insertAdjacentHTML('afterbegin','<div class="group-banner" id="group-banner"></div>');
function renderGroupBanner(){
  const b=document.querySelector('#group-banner');
  let html='',sub='';
  if(!signedInUser){sub='Sign in to share your list';html='<div><strong>Shopping with family?</strong><span>Sign in to share this list.</span></div><button class="button primary" data-goto="household">Set up sharing</button><button class="text-button" data-dismiss-banner>Not now</button>'}
  else if(!activeHousehold){sub='Create a group or join one';html='<div><strong>Share your list</strong><span>Create a group, or join one with a code.</span></div><button class="button primary" data-goto="household">Set up group</button><button class="text-button" data-dismiss-banner>Not now</button>'}
  else sub=`${activeHousehold.name} · Code ${activeHousehold.invite_code}`;
  const off=localStorage.getItem('fiji-banner-off')==='1';
  b.innerHTML=off?'':html;b.hidden=off||!html;
  const ms=document.querySelector('#menu-group-sub');if(ms)ms.textContent=sub;
  const lg=document.querySelector('#leave-group'),sw=document.querySelector('#household-switch');
  if(lg)lg.hidden=!activeHousehold;
  if(sw)sw.hidden=!activeHousehold;
}
// Bottom menu: 3 tabs, current tab clearly highlighted
const nav=document.querySelector('.bottom-nav');
nav.innerHTML=[['home','cart','List'],['budget','wallet','Budget'],['settings','grid','More']]
  .map(([p,i,l])=>`<button class="nav-link" data-page="${p}"><span aria-hidden="true">${ic(i,24)}</span>${l}</button>`).join('');
nav.querySelectorAll('.nav-link').forEach(b=>b.onclick=()=>showPage(b.dataset.page));
const TAB={home:'home',budget:'budget',settings:'settings',pantry:'settings',categories:'settings',household:'settings',privacy:'settings'};
window.showPage=name=>{
  document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id==='page-'+name));
  document.querySelector('#voice-button').hidden=name!=='home';
  nav.hidden=name==='welcome';
  nav.querySelectorAll('.nav-link').forEach(b=>{const on=b.dataset.page===TAB[name];b.classList.toggle('selected',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  localStorage.setItem('fiji-last-page',name);
  window.scrollTo(0,0);
};
showPage(document.querySelector('.page.active').id.replace('page-',''));
// Sub-pages opened from More get a Back link
['pantry','categories','household','privacy'].forEach(p=>document.querySelector('#page-'+p+' .page-head').insertAdjacentHTML('afterbegin','<button class="text-button back-link" data-goto="settings">'+ic('chevron-left',16)+' More</button>'));

/* ---------- Undo instead of confirm() ---------- */
let toastTimer;
document.body.insertAdjacentHTML('beforeend','<div class="toast" id="toast" hidden role="status"></div>');
function toast(msg,undo){
  const t=document.querySelector('#toast');
  t.innerHTML=`<span>${esc(msg)}</span>`+(undo?'<button type="button">Undo</button>':'');
  t.hidden=false;clearTimeout(toastTimer);
  if(undo)t.querySelector('button').onclick=()=>{undo();t.hidden=true};
  toastTimer=setTimeout(()=>{t.hidden=true},6000);
}
window.deleteListItem=function(id){
  const item=data.items.find(i=>i.id===id);if(!item)return;
  data.items=data.items.filter(i=>i.id!==id);
  document.querySelector('#item-dialog').close();save();
  toast(`Deleted ${item.name}`,()=>{data.items.push({...item,updatedAt:Date.now()});save()});
};

/* ---------- Show / hide password ---------- */
['#auth-password','#new-password','#new-password-confirm'].forEach(sel=>{
  const input=document.querySelector(sel);if(!input)return;
  const wrap=document.createElement('span');wrap.className='pw-wrap';
  input.parentNode.insertBefore(wrap,input);wrap.appendChild(input);
  const btn=document.createElement('button');
  btn.type='button';btn.className='pw-toggle';btn.textContent='Show';
  btn.setAttribute('aria-label','Show password');btn.setAttribute('aria-pressed','false');
  btn.onclick=e=>{
    e.preventDefault();
    const show=input.type==='password';
    input.type=show?'text':'password';
    btn.textContent=show?'Hide':'Show';
    btn.setAttribute('aria-label',show?'Hide password':'Show password');
    btn.setAttribute('aria-pressed',String(show));
  };
  wrap.appendChild(btn);
});
// Always go back to hidden when a dialog closes
document.querySelectorAll('#auth-dialog,#password-reset-dialog').forEach(d=>d.addEventListener('close',()=>{
  d.querySelectorAll('.pw-wrap input').forEach(i=>{i.type='password'});
  d.querySelectorAll('.pw-toggle').forEach(b=>{b.textContent='Show';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Show password')});
}));

/* ---------- Simpler list screen ---------- */
{
  const acts=document.createElement('div');acts.className='list-actions';
  const rep=document.querySelector('#repeat-button'),sh=document.querySelector('#share-button'),clr=document.querySelector('#clear-bought');
  rep.innerHTML=ic('rotate',16)+' Repeat';sh.innerHTML=ic('share',16)+' Share';clr.textContent='Clear bought';
  acts.append(rep,sh,clr);document.querySelector('.list-heading').append(acts);
  document.querySelector('.action-row')?.remove();
  document.querySelector('.estimate-note')?.remove();
  document.querySelector('#open-add-item').textContent='Add with price or notes';
  const q=document.querySelector('#quick-name');q.setAttribute('enterkeyhint','done');q.setAttribute('autocapitalize','sentences');
  document.querySelector('#quick-form').addEventListener('submit',()=>setTimeout(()=>q.focus(),0)); // keep typing items
}
// Tap the total bar for the full breakdown
document.querySelector('#total-bar').onclick=()=>{
  const t=totals();
  sheet.innerHTML=`<div class="sheet-in"><h3>Trip total</h3><p>Prices are estimates and may change.</p>
  <div class="sheet-row"><span>Before discounts</span><strong>${money(t.before)}</strong></div>
  <div class="sheet-row"><span>You save</span><strong>${money(t.saved)}</strong></div>
  <div class="sheet-row big"><span>Estimated total</span><strong>${money(t.after)}</strong></div>
  <div class="sheet-row"><span>Budget</span><strong>${data.budget?money(data.budget):'Not set'}</strong></div>
  <button class="sheet-btn" data-finish-trip>${ic('check-circle')}Finish trip</button>
  <button class="sheet-btn" data-goto="budget">${ic('wallet')}${data.budget?'Change budget':'Set a budget'}</button>
  <button class="sheet-btn center">Close</button></div>`;
  sheet.showModal();
};

/* ---------- Leave a group ---------- */
const lg=document.createElement('button');
lg.className='button danger full';lg.id='leave-group';lg.textContent='Leave this group';lg.hidden=true;
document.querySelector('#current-households').insertAdjacentElement('afterend',lg);
lg.onclick=async()=>{
  if(!activeHousehold||!signedInUser)return;
  const h=activeHousehold,uid=signedInUser.id;
  if(!confirm(`Leave "${h.name}"? You will lose access to its shared list. If you own it, ownership passes to another member (or the group is deleted if you are the last one).`))return;
  lg.disabled=true;
  const {error}=await authClient.rpc('leave_household',{p_household_id:h.id});
  lg.disabled=false;
  if(error){showMessage('Could not leave group',authErrorText(error));return}
  if(syncChannel)authClient.removeChannel(syncChannel);
  if(stateChannel)authClient.removeChannel(stateChannel);
  syncChannel=null;stateChannel=null;syncReady=false;stateReady=false;statePending=false;
  pendingChanges.clear();lastServerItems.clear();
  [`fiji-active-${uid}`,`fiji-list-${uid}-${h.id}`,`${KEY}-${uid}-${h.id}`,`fiji-sync-${uid}-${h.id}`,`fiji-server-${uid}-${h.id}`,`fiji-state-${uid}-${h.id}`].forEach(k=>localStorage.removeItem(k));
  activeHousehold=null;activeListId=null;data=blank();
  await loadHouseholds();
  showMessage('You left the group',`You are no longer in ${h.name}.`);
};

/* ---------- PIN lock (keypad + optional fingerprint) ---------- */
const LK='fiji-lock-pin',BK='fiji-lock-bio';
const lockEl=document.createElement('div');lockEl.id='lock-screen';lockEl.hidden=true;
lockEl.innerHTML=`<div class="lock-in"><button class="lock-cancel" id="lock-cancel" aria-label="Cancel" hidden>×</button>
<span class="landing-mark" aria-hidden="true">F</span><h2 id="lock-title">Enter PIN</h2><p id="lock-msg" role="alert"></p>
<div class="lock-dots" id="lock-dots"><i></i><i></i><i></i><i></i></div>
<div class="lock-pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-k="${n}">${n}</button>`).join('')}<span></span><button type="button" data-k="0">0</button><button type="button" class="ghost" data-k="back" aria-label="Delete">${ic('backspace',26)}</button></div>
<button type="button" class="button secondary" id="lock-bio" hidden>${ic('fingerprint',20)} Use fingerprint</button>
<button type="button" class="text-button" id="lock-forgot" hidden>Forgot PIN?</button></div>`;
document.body.appendChild(lockEl);
let buf='',handler=null,fails=0,until=0,hiddenAt=0;
const dots=()=>lockEl.querySelectorAll('#lock-dots i').forEach((d,i)=>d.classList.toggle('on',i<buf.length));
function askPin(title,opt,cb){
  buf='';handler=cb;dots();
  lockEl.querySelector('#lock-title').textContent=title;
  lockEl.querySelector('#lock-msg').textContent=opt.msg||'';
  lockEl.querySelector('#lock-cancel').hidden=!opt.cancel;
  lockEl.querySelector('#lock-bio').hidden=!opt.bio;
  lockEl.querySelector('#lock-forgot').hidden=!opt.forgot;
  lockEl.hidden=false;document.documentElement.classList.add('locked');
}
const hideLock=()=>{lockEl.hidden=true;buf='';handler=null;document.documentElement.classList.remove('locked')};
function wrong(msg){
  lockEl.querySelector('#lock-msg').textContent=msg;
  const d=lockEl.querySelector('#lock-dots');d.classList.add('shake');setTimeout(()=>d.classList.remove('shake'),400);
  buf='';dots();navigator.vibrate?.(120);
}
lockEl.addEventListener('click',e=>{
  const k=e.target.closest('[data-k]')?.dataset.k;if(!k||!handler)return;
  if(k==='back'){buf=buf.slice(0,-1);dots();return}
  if(buf.length>=4)return;
  buf+=k;dots();
  if(buf.length===4){const p=buf,h=handler;setTimeout(()=>h(p),120)}
});
async function hashPin(pin,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+pin));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const getLock=()=>{try{return JSON.parse(localStorage.getItem(LK)||'null')}catch{return null}};
const checkPin=async pin=>{const l=getLock();return !!l&&await hashPin(pin,l.salt)===l.hash};
const savePin=async pin=>{const salt=crypto.randomUUID();localStorage.setItem(LK,JSON.stringify({salt,hash:await hashPin(pin,salt)}))};
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function enableBio(){
  if(!window.PublicKeyCredential){toast('Fingerprint is not available on this device');return false}
  try{
    const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Fiji Grocery List'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'grocery-user',displayName:'Grocery list'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}});
    localStorage.setItem(BK,b64(c.rawId));return true;
  }catch{toast('Could not set up fingerprint');return false}
}
async function bioUnlock(){
  const id=localStorage.getItem(BK);if(!id)return;
  try{await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64(id),transports:['internal']}],userVerification:'required',timeout:60000}});hideLock()}catch{}
}
function showUnlock(){
  askPin('Enter PIN',{bio:!!localStorage.getItem(BK),forgot:true},async pin=>{
    if(Date.now()<until)return wrong('Too many tries. Wait a moment.');
    if(await checkPin(pin)){fails=0;hideLock();return}
    if(++fails>=5){fails=0;until=Date.now()+30000;wrong('Too many tries. Wait 30 seconds.')}else wrong('Wrong PIN. Try again.');
  });
  if(localStorage.getItem(BK))setTimeout(bioUnlock,300);
}
function setPinFlow(msg=''){
  askPin('Choose a 4-digit PIN',{cancel:true,msg},p1=>askPin('Enter it again',{cancel:true},async p2=>{
    if(p1!==p2)return setPinFlow('PINs did not match. Try again.');
    await savePin(p1);hideLock();renderLockPanel();toast('PIN is on');
  }));
}
lockEl.querySelector('#lock-cancel').onclick=hideLock;
lockEl.querySelector('#lock-bio').onclick=bioUnlock;
lockEl.querySelector('#lock-forgot').onclick=async()=>{
  if(!confirm('Remove the PIN and sign out on this device? You can sign in again with your email and password.'))return;
  localStorage.removeItem(LK);localStorage.removeItem(BK);
  try{await authClient?.auth.signOut({scope:'local'})}catch{}
  hideLock();renderLockPanel();
};
const lp=document.createElement('div');lp.className='panel';lp.id='lock-panel';
document.querySelector('#page-settings .page-head').insertAdjacentElement('afterend',lp);
function renderLockPanel(){
  const on=!!getLock(),bio=!!localStorage.getItem(BK);
  lp.innerHTML=`<h2>App lock</h2><p class="subtle">${on?'A PIN is needed to open the app on this device.':'Add a PIN so only you can open your list on this phone.'}</p>`+
  (on?`<button class="button secondary full" data-lock="change">Change PIN</button><button class="button secondary full" data-lock="bio">${bio?'Turn off fingerprint':'Use fingerprint to unlock'}</button><button class="button danger full" data-lock="off">Turn off PIN</button>`
     :`<button class="button primary full" data-lock="set">Set a PIN</button>`);
}
lp.addEventListener('click',async e=>{
  const a=e.target.closest('[data-lock]')?.dataset.lock;if(!a)return;
  if(a==='set')setPinFlow();
  if(a==='change')askPin('Enter current PIN',{cancel:true},async p=>{if(await checkPin(p))setPinFlow();else wrong('Wrong PIN.')});
  if(a==='off')askPin('Enter your PIN',{cancel:true},async p=>{if(await checkPin(p)){localStorage.removeItem(LK);localStorage.removeItem(BK);hideLock();renderLockPanel();toast('PIN turned off')}else wrong('Wrong PIN.')});
  if(a==='bio'){if(localStorage.getItem(BK)){localStorage.removeItem(BK);toast('Fingerprint turned off')}else if(await enableBio())toast('Fingerprint is on');renderLockPanel()}
});
// Lock again after the app has been in the background for 30 seconds
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)hiddenAt=Date.now();
  else if(getLock()&&hiddenAt&&Date.now()-hiddenAt>30000&&lockEl.hidden)showUnlock();
});
renderLockPanel();
if(getLock())showUnlock();

/* ---------- Dark mode ---------- */
const THEME_KEY='fiji-theme',mq=matchMedia('(prefers-color-scheme: dark)');
const themePref=()=>localStorage.getItem(THEME_KEY)||'auto';
const topActions=document.createElement('div');topActions.className='top-actions';
const themeBtn=document.createElement('button');themeBtn.className='icon-button';themeBtn.id='theme-button';themeBtn.type='button';
const voiceBtn=document.querySelector('#voice-button');
voiceBtn.parentNode.insertBefore(topActions,voiceBtn);topActions.append(themeBtn,voiceBtn);
function applyTheme(){
  const dark=themePref()==='dark'||(themePref()==='auto'&&mq.matches);
  document.documentElement.dataset.theme=dark?'dark':'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#1a130e':'#9c5a2c');
  themeBtn.innerHTML=ic(dark?'sun':'moon',20);
  themeBtn.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
}
const tp=document.createElement('div');tp.className='panel';tp.id='theme-panel';
document.querySelector('#page-settings .page-head').insertAdjacentElement('afterend',tp);
function renderThemePanel(){
  const p=themePref();
  tp.innerHTML='<h2>Appearance</h2><div class="seg">'+[['auto','Auto'],['light','Light'],['dark','Dark']].map(([v,l])=>`<button type="button" class="${p===v?'on':''}" data-theme-set="${v}">${l}</button>`).join('')+'</div>';
}
function setTheme(v){localStorage.setItem(THEME_KEY,v);applyTheme();renderThemePanel()}
tp.onclick=e=>{const v=e.target.closest('[data-theme-set]')?.dataset.themeSet;if(v)setTheme(v)};
themeBtn.onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
mq.addEventListener('change',()=>{if(themePref()==='auto')applyTheme()});
applyTheme();renderThemePanel();

/* ---------- Stay signed in, and keep working offline ---------- */
// Supabase keeps the session in localStorage. If it cannot be read over the network
// (offline, or the SDK failed to load) fall back to the saved session instead of "signed out".
function storedSession(){
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
    if(/^sb-.+-auth-token$/.test(k)){const s=JSON.parse(localStorage.getItem(k)||'null');if(s?.user)return s}}}catch{}
  return null;
}
const origPaint=paintAuth;
window.paintAuth=user=>{
  const u=user||storedSession()?.user||null;
  const guest=localStorage.getItem('fiji-guest')==='1';
  if(u)localStorage.removeItem('fiji-guest');
  origPaint(u,false);                       // never send a signed-in user to the landing page
  const last=localStorage.getItem('fiji-last-page');
  if((u||guest)&&last&&last!=='welcome'&&document.querySelector('#page-'+last))showPage(last);
  else if(!u&&guest)showPage('home');
};
document.querySelector('.landing-actions [data-goto="home"]')?.addEventListener('click',()=>localStorage.setItem('fiji-guest','1'));
const origErr=authErrorText;
window.authErrorText=e=>(!navigator.onLine||/fetch|network|connection|failed to/i.test(String(e?.message||'')))
  ?"You're offline. Connect to the internet to sign in. If you were already signed in, you stay signed in."
  :origErr(e);
const origLoad=loadHouseholds;
window.loadHouseholds=()=>navigator.onLine?origLoad():Promise.resolve();
window.addEventListener('online',()=>{if(signedInUser)loadHouseholds()});
if(!authClient)window.paintAuth(null);      // Supabase SDK not available (offline first load)

/* ---------- Simpler: finish trip in one step ---------- */
function openTripSheet(){
  const t=totals(),est=t.after>0?t.after.toFixed(2):'';
  sheet.innerHTML=`<div class="sheet-in"><h3>Finish your trip</h3><p>How much did you spend? The trip is saved to your history and the list is cleared.</p>
  <label class="sheet-move">Amount spent (FJD)<input id="trip-amount" type="number" inputmode="decimal" min="0.01" step="0.01" value="${est}" placeholder="0.00"></label>
  <button class="button primary full" id="trip-save" style="margin-top:14px">Save trip</button>
  <button class="sheet-btn center">Not now</button></div>`;
  sheet.showModal();
  sheet.querySelector('#trip-save').onclick=e=>{
    const input=sheet.querySelector('#trip-amount'),v=Number(input.value);
    if(!(v>0)){e.stopPropagation();input.focus();return}   // keep the sheet open
    document.querySelector('#spent-input').value=v;
    document.querySelector('#spent-form').requestSubmit();
  };
}

/* ---------- Simpler: friendly status text in the top bar ---------- */
{
  const el=document.querySelector('#sync-label');
  const friendly=t=>/waiting to sync|Syncing/i.test(t)?'Saving…':/Synced|loaded|Checking/i.test(t)?'Up to date':/Offline/i.test(t)?'Offline · saved on this phone':/Saved on this device/i.test(t)?'Saved on this phone':t;
  new MutationObserver(()=>{const n=friendly(el.textContent);if(n!==el.textContent)el.textContent=n}).observe(el,{childList:true,characterData:true,subtree:true});
  el.textContent=friendly(el.textContent);
}

/* ---------- Simpler: add-item form shows only the basics ---------- */
{
  const form=document.querySelector('#item-form'),grid=form.querySelector('.form-grid');
  const d=document.createElement('details');d.className='more-opts';
  d.innerHTML='<summary>More options (discount, aisle, notes)</summary><div class="form-grid"></div>';
  const inner=d.querySelector('.form-grid');
  ['discountType','discountValue','category','notes'].forEach(n=>inner.append(form.elements[n].closest('label')));
  grid.after(d);
  const oi=openItem;
  window.openItem=(item,focus)=>{oi(item,focus);d.open=!!(item&&(item.notes||(item.discountType&&item.discountType!=='none')))};
}

/* ---------- Simpler: "More" is a clean menu ---------- */
{
  const head=document.querySelector('#page-settings .page-head');
  head.querySelector('h1').textContent='More';head.querySelector('.eyebrow').textContent='MENU';head.querySelector('.subtle')?.remove();
  moreTools.className='menu-list';
  moreTools.innerHTML=[['household','users','Group & sharing','menu-group-sub','Create or join a group'],['pantry','house','Pantry','','What you have at home'],['categories','layers','Aisles','','Shop one aisle at a time'],['privacy','shield','Privacy','','What this app saves']]
    .map(([p,i,t,id,sub])=>`<button class="menu-row" data-goto="${p}"><span class="mi" aria-hidden="true">${ic(i,22)}</span><span class="mt"><strong>${t}</strong><small${id?` id="${id}"`:''}>${sub}</small></span></button>`).join('');
  head.after(moreTools);
  document.querySelector('#privacy-button')?.closest('.panel')?.remove();
  const acct=document.querySelector('#account-state').closest('.panel');
  acct.after(tp);tp.after(lp);
  renderGroupBanner();
}

// Warm touches: basket logo, safe-area aware viewport
document.querySelectorAll('.brand-icon,.landing-mark').forEach(e=>{e.innerHTML=ic('basket',e.classList.contains('landing-mark')?(e.closest('#lock-screen')?28:32):22)});
voiceBtn.innerHTML=ic('mic',20);
document.querySelector('.search-wrap>span').innerHTML=ic('search',20);
document.querySelectorAll('.landing-feature>span').forEach((e,i)=>{e.innerHTML=ic(['clipboard','users','dollar'][i]||'clipboard',20)});
const origAisles=renderAisles;
window.renderAisles=()=>{origAisles();document.querySelectorAll('.aisle-chevron').forEach(e=>{e.innerHTML=ic('chevron-down',18)})};
const vp=document.querySelector('meta[name="viewport"]');
if(vp&&!/viewport-fit/.test(vp.content))vp.content+=', viewport-fit=cover';

renderAll();
})();