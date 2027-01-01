(()=>{
const I={w:'<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0 0 4h13"/>',s:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M9 11h7M9 14h4"/>',n:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${I[k]}</svg>`;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const page=el('div','xp'),nav=el('nav','xn');document.body.append(page,nav);
let D,ID,tab='w',sec=null;
I.i='<path d="M4 5h16v11H9l-5 4zM9 9v3M14 9v3"/>';
I.t='<path d="M4 10c2-3 5-4 8-2 3-2 6-1 8 2-2 6-5 9-8 9s-6-3-8-9zM4 10h16M12 13v4"/>';
const G=[];window.TW.split('\n').forEach(l=>{if(l.includes('|')){const [n,tip]=l.split('|');G.push({n,tip,a:[]})}else G[G.length-1].a.push(l)});
const day=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
function twist(t){const c=card(t,[]),b=el('button','xl','Slow');b.onclick=()=>{say(t);speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.55;speechSynthesis.speak(u)};c.append(b);return c}
function twisters(){page.append(el('h1','','Tongue Twisters'));
  const d=day(),g=G[d%G.length],t=g.a[Math.floor(d/G.length)%g.a.length],h=el('div','xd');
  h.append(el('small','',"Today's practice: "+g.n),twist(t),el('p','',g.tip+' Say it slowly three times, then faster.'));page.append(h);
  G.forEach(x=>{const det=el('details'),sm=el('summary','',x.n+' ('+x.a.length+')');det.append(sm,el('p','',x.tip),...x.a.map(twist));page.append(det)})}
const say=t=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u)};
function card(title,lines,speech){const c=el('div','xc'),h=el('div','xh');h.append(el('b','',title));const b=el('button','xs','🔊');b.setAttribute('aria-label','Pronounce '+title);b.onclick=()=>say(speech||title);h.append(b);c.append(h);lines.filter(Boolean).forEach(l=>c.append(el('p','',l)));return c}
function idioms(){
  const q=el('input','xi'),count=el('p'),list=el('div'),more=el('button','xr','Show more');q.placeholder='Search idioms and meanings';
  page.append(el('h1','','Idioms & Phrases'),q,count,list,more);
  if(!ID){count.textContent='Loading...';more.hidden=true;return}
  let res=[],n=0;
  const add=()=>{res.slice(n,n+=60).forEach(([w,m])=>list.append(card(w,[m])));more.hidden=n>=res.length};
  const fill=()=>{const f=q.value.trim().toLowerCase();res=ID.filter(r=>r.join(' ').toLowerCase().includes(f));n=0;list.replaceChildren();count.textContent=res.length?res.length+' idioms':'No match.';add()};
  q.oninput=fill;more.onclick=add;fill();
}
function draw(){
  page.style.display=tab==='w'?'none':'block';
  [...nav.children].forEach(b=>b.classList.toggle('on',b.dataset.k===tab));
  if(tab==='w')return;
  page.replaceChildren();page.scrollTop=0;
  if(tab==='t'){twisters();return}
  if(tab==='i'){idioms();return}
  if(!D){page.append(el('p','','Loading...'));return}
  const head=el('div','xt');
  if(sec!==null){const b=el('button','xs','‹');b.setAttribute('aria-label','Back');b.onclick=()=>{sec=null;draw()};head.append(b)}
  head.append(el('h1','',sec!==null?D.s[sec].name:tab==='s'?'Spoken English':'World Nations'));
  const q=el('input','xi');q.placeholder=tab==='n'?'Search country or language':'Search words and meanings';
  const list=el('div');page.append(head,q,list);
  const fill=()=>{const f=q.value.trim().toLowerCase();list.replaceChildren();
    if(tab==='n'){D.c.filter(r=>r.join(' ').toLowerCase().includes(f)).forEach(r=>list.append(card(r[0],['Adjective: '+r[1],'Person: '+r[2],'Language: '+r[3]],r[0]+'. '+r[1])));}
    else if(sec===null&&!f){D.s.forEach((s,i)=>{const b=el('button','xr');b.append(el('span','xk',String(i+1)),el('span','',s.name),el('small','',String(s.items.length)));b.onclick=()=>{sec=i;draw()};list.append(b)})}
    else{let last='',n=0;(sec===null?D.s:[D.s[sec]]).forEach(s=>s.items.forEach(([w,m,sub])=>{if(n>199&&sec===null)return;if(f&&!(w+' '+m).toLowerCase().includes(f))return;n++;if(sub&&sub!==last){list.append(el('h2','',sub));last=sub}list.append(card(w,[m]))}))}
    if(!list.children.length)list.append(el('p','','No match.'))};
  q.oninput=fill;fill();
}
for(const [k,n] of [['w','Word Power'],['i','Idioms'],['s','Spoken English'],['n','World Nations'],['t','Twisters']]){const b=el('button');b.dataset.k=k;b.innerHTML=svg(k);b.append(el('span','',n));b.onclick=()=>{tab=k;sec=null;draw()};nav.append(b)}
draw();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tab==='t')draw()});
fetch('./idioms.json').then(r=>r.json()).then(j=>{ID=j;if(tab==='i')draw()});
fetch('./extra.json').then(r=>r.json()).then(j=>{D=j;if(tab==='s'||tab==='n')draw()});
})();
