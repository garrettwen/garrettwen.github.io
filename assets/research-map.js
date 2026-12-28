import data from './research-map-data.js';

const trigger = document.querySelector('.map-toggle');
const host = document.getElementById('research-map');
const root = host.attachShadow({mode:'open'});
const $ = id => root.getElementById(id);
const T = data.topics, W = data.works, featured = data.selected;
let zh=false, list=false, sel='', compact=false;
root.innerHTML=`<div id="surface" lang="en">
 <div class="bar">
  <div id="key" class="key"></div>
  <div class="tools"><div id="modes"></div><button id="lang">中文</button></div>
 </div>
 <div id="map">
  <div id="field"><svg id="wires" preserveAspectRatio="none" aria-hidden="true"></svg><div id="plot"></div></div>
  <div id="earlier"></div>
  <p id="note"></p>
 </div>
 <div id="list" hidden><input id="find" type="search"><div id="entries"></div></div>
 <dialog id="reader" aria-labelledby="heading"><div id="details"></div></dialog>
</div>`;
const css=document.createElement('link');
css.rel='stylesheet';
css.href=new URL('./research-map.css',import.meta.url).href;
root.prepend(css);
const L=x=>x.split('|')[+zh]||x.split('|')[0],e=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),esc=x=>e(L(x)),hub=k=>/^g\d$/.test(k),n=k=>hub(k)?Number(k[1]):W[k].g,name=k=>esc(hub(k)?T[n(k)].name:W[k].name);
const link=(s,u,c='')=>'<a class="'+c+'" href="'+e(u)+'" rel="noopener" target="_blank">'+esc(s)+'</a>';
const wide={
 g0:[530,161,'up'],transfer:[287,46,'left'],spins:[238,183,'left'],
 features:[773,46,'right'],ellipsoids:[813,150,'right'],feedback:[787,213,'right'],
 g1:[345,442],grain:[250,305,'left'],hybrid:[213,422,'left'],collisions:[222,539,'left'],
 g2:[715,442],prize:[810,305,'right'],after:[847,422,'right'],rank:[854,539,'right']};
const phone={
 g0:[195,240,'peak'],transfer:[154,101,'left'],spins:[146,233,'left'],
 features:[235,101,'right'],ellipsoids:[242,164,'right'],feedback:[247,234,'right'],
 g1:[89,448],grain:[75,370,'up'],hybrid:[13,589,'right'],collisions:[13,655,'right'],
 g2:[301,448],prize:[315,370,'up'],rank:[212,655,'right'],after:[212,589,'right']};
function graph(){
const m=compact,pos=m?phone:wide,H=m?693:600,B=m?390:1060;
$('wires').setAttribute('viewBox','0 0 '+B+' '+H)
const colors=T.map(t=>t.color);
let svg='<defs>',edges='';
for(let [i,j] of [[0,1],[0,2],[1,2]]){
 const [x,y]=pos['g'+i],[u,v]=pos['g'+j],id='pair'+i+j
 svg+='<linearGradient gradientUnits="userSpaceOnUse" id="'+id+'" x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'"><stop stop-color="'+colors[i]+'"/><stop offset="100%" stop-color="'+colors[j]+'"/></linearGradient>'
 edges+='<path class="base" style="stroke:url(#'+id+')" d="M'+x+' '+y+' L'+u+' '+v+'"/>'
}
svg+='</defs><polygon points="'+[pos.g0,pos.g1,pos.g2].map(a=>a.slice(0,2).join(',')).join(' ')+'" fill="#4d7097" opacity=".035"/>'+edges;
$('plot').innerHTML=Object.entries(pos).map(([k,[x,y,dir='down']])=>{
 const major=hub(k),type=major?'topic':featured.includes(k)?'feature':'work',c=colors[n(k)]
 let label=name(k)
 if(!major){
  const en={
  transfer:m?'Foundations of<br>Hyperparameter<br>Transfer':'Foundations of<br>Hyperparameter Transfer',
  spins:m?'Dynamical<br>Mean-Field<br>Theory':'Dynamical<br>Mean-Field Theory',
  features:m?'Non-universality<br>of ERM':'Non-universality of ERM',
  ellipsoids:'Ellipsoid Fitting',feedback:'Inference under<br>Performativity',
  grain:m?'textGrain:<br>OpenAI’s Text<br>Watermark':'textGrain: OpenAI’s<br>Text Watermark',
  prize:m?'Peer Review for<br>Best Paper<br>Awards':'Peer Review for<br>Best Paper Awards',
  hybrid:m?'Watermark<br>Proportion Estimation':'Watermark Proportion<br>Estimation',
  collisions:'Watermark Detection<br>with Repetition',
  after:'AI-Generated<br>Research Questions',
  rank:'Author Rankings<br>&amp; Citations'}
  const cn={transfer:'超参数迁移的<br>理论基础',spins:'动力学<br>平均场理论',grain:'textGrain：<br>OpenAI 文本水印',prize:'最佳论文<br>评选机制',features:'ERM 的<br>非普适性'}
  label=zh?(m&&cn[k]||label):en[k]
  if(zh&&k==='feedback')label='反馈下的<br>统计推断'
  if(zh&&k==='grain')label=m?'textGrain：<br>OpenAI<br>文本水印':'textGrain：<br>OpenAI 文本水印'
  if(zh&&k==='rank'&&!m)label='作者排序与<br>论文引用'
 }
 if(!zh&&k==='g0')label='AI Theory &amp;<br>High-Dimensional Probability'
 if(!zh&&k==='g2')label=m?'Mechanism<br>Design &amp; Human–AI<br>Collaboration':'Mechanism Design<br>&amp; Human–AI Collaboration'
 if(zh&&m&&k==='g2')label='机制设计与<br>人机协作'
 if(!major){
   let [a,b]=pos['g'+n(k)];
   const ht=m?{
      transfer:'C194 185 183 121',features:'C196 185 207 121',spins:'Q173 233',ellipsoids:'Q215 177',feedback:'Q217 233',grain:'Q79 417',prize:'Q311 417'
   }:{
      transfer:'C264 161 328 146',features:'C796 161 732 146',spins:'C406 161 352 183',ellipsoids:'C652 173 739 150',feedback:'C642 161 706 213',
      grain:'C316 405 315 305',prize:'C744 405 745 305',hybrid:'Q285 418',after:'Q775 418',rank:'C921 450 845 539',collisions:'C200 457 298 539'
   }
   if(ht[k])svg+='<path style="--c:'+c+'" data-id="'+k+'" d="M'+a+' '+b+' '+ht[k]+' '+x+' '+y+'"/>'
 }
 return '<button aria-haspopup="dialog" aria-label="'+name(k)+'" class="node '+type+'" style="--c:'+c+';top:'+100*y/H+'%;left:'+100*x/B+'%" data-id="'+k+'"><i class="pin"></i><span class="label '+dir+'">'+label+'</span></button>'
}).join('')
$('wires').innerHTML=svg;
 const mini=(k,label)=>'<button class="node inline" data-id="'+k+'" aria-haspopup="dialog" aria-label="'+name(k)+' · '+esc(W[k].tag)+'" style="--c:'+T[n(k)].color+'"><i class="pin"></i><span class="label">'+label+'</span></button>'
 $('plot').insertAdjacentHTML('beforeend','<div class="versions">'+mini('iclr','ICLR 2027')+mini('hild','HiLD 2026')+'</div>')
 $('earlier').innerHTML='<span>'+L('Earlier work|早期工作')+'</span>'+mini('periodic',L('PeriodicSketch|周期性事件检测'))+mini('bloom',name('bloom'))

}
function focusOn(k){
let g=k?n(k):-1
for(let b of root.querySelectorAll('.node')){let id=b.dataset.id;b.classList.toggle('faint',!!k&&n(id)!==g);b.classList.toggle('hot',id===k)}
for(let a of $('wires').children){let id=a.dataset.id;a.classList.toggle('hot',!!k&&!!id&&(id===k||hub(k)&&n(id)===g));a.classList.toggle('quiet',!!k&&(!id||n(id)!==g))}
}
function entry(k,full){
let w=W[k],f=featured.includes(k)
return '<button data-id="'+k+'" class="entry"><em class="'+(f?'sel':'')+'">'+(full?w.ref:(f?'●':'·'))+'</em><span>'+(full?e(w.title):name(k))+'<small>'+(full?e(w.authors)+' · '+esc(w.tag):esc(w.q))+'</small></span></button>'}
function search(){
const q=$('find').value.trim().toLowerCase()
$('entries').innerHTML=T.map((g,i)=>{
let ids=g.ids.filter(k=>([W[k].ref,W[k].title,W[k].authors,W[k].name,W[k].tag,W[k].contributors||''].join(' ')+' '+g.name).toLowerCase().includes(q))
return ids.length?'<section style="--wine:'+g.color+'"><h3>'+name('g'+i)+'</h3>'+ids.map(k=>entry(k,true)).join('')+'</section>':''
}).join('')||'<p>'+L('No matches|没有匹配的论文')+'</p>'
}
function show(k){clearTip();
 sel=k;let g=T[n(k)],w=W[k],h=hub(k);
 let html='<div class="paneltop"><button class="back" '+(h?'data-close':'data-id="g'+n(k)+'"')+'>← '+(h?L('Research map|研究地图'):esc(g.name))+'</button><button class="x" data-close aria-label="'+L('Close|关闭')+'">×</button></div>'
 if(h)html+='<h2 id="heading">'+name(k)+'</h2><p>'+esc(g.txt)+'</p>'+g.ids.map(id=>entry(id,false)).join('')
 else html+='<div class="k">'+name(k)+'　·　'+esc(w.tag)+'</div><h2 id="heading">'+esc(w.q)+'</h2><p>'+esc(w.txt)+'</p><div class="pub"><strong>'+e(w.title)+'</strong><small>'+(k==='after'?L('Core team: |核心团队：')+e(w.authors.replace('Core team: ',''))+'<br>'+L('Contributors: |贡献者：')+e(w.contributors):e(w.authors))+'</small><div class="act">'+link(k==='after'?'Read article ↗|阅读文章 ↗':k==='transfer'?'Full paper ↗|完整稿 ↗':'Read paper ↗|阅读论文 ↗',w.link)+(w.more||[]).map(m=>link(m[+zh]+' ↗',m[2])).join('')+'</div></div>'
 $('reader').style.setProperty('--wine',g.color);$('details').innerHTML=html;if(!$('reader').open)$('reader').showModal();$('reader').scrollTop=0;$('details').querySelector('.x').focus({preventScroll:true});focusOn(k)
}
const tip=document.createElement('aside')
tip.id='tip';tip.role='tooltip';tip.hidden=true;root.append(tip)
let owner=null,delay,exitTimer
function clearTip(){
 clearTimeout(delay);clearTimeout(exitTimer)
 if(owner) owner.removeAttribute('aria-describedby')
 owner=null;tip.hidden=true;if(!sel)focusOn('')
}
function leave(){clearTimeout(delay);clearTimeout(exitTimer);exitTimer=setTimeout(clearTip,70)}
function preview(b,ms,target){
 clearTimeout(exitTimer)
 if(sel||list||$('reader').open)return;
 if(owner===b&&!tip.hidden)return;
 clearTip()
 const k=b.dataset.id;owner=b;focusOn(k);if(hub(k))return;const v=W[k];
 delay=setTimeout(()=>{
 if(sel||owner!==b||!b.isConnected||list)return
 tip.innerHTML='<strong>'+name(k)+'</strong><span>'+esc(v.brief)+'</span>'
 tip.style.setProperty('--accent',T[n(k)].color)
 tip.hidden=false;b.setAttribute('aria-describedby','tip')
 let r=b.querySelector('.label').getBoundingClientRect(),p=b.querySelector('.pin').getBoundingClientRect()
 const t=target==='label'?r:p,mid=(t.left+t.right)/2
 const w=tip.offsetWidth,h=tip.offsetHeight,clamp=(x,l,u)=>Math.max(l,Math.min(x,u))
 const x=clamp(mid-w/2,10,document.documentElement.clientWidth-w-10)
 const obstacles=[...root.querySelectorAll('.node .label,.node .pin')].map(el=>[el.getBoundingClientRect(),b.contains(el)])
 let score=Infinity,side='below',bestY=0
 for(const [pos,y] of [['below',t.bottom+14],['above',t.top-h-14]]){
   let loss=0
   for(const [o,self] of obstacles){
     const area=Math.max(0,Math.min(x+w+3,o.right)-Math.max(x-3,o.left))*Math.max(0,Math.min(y+h+4,o.bottom)-Math.max(y-4,o.top))
     loss+=(self&&area>0?1e7:area)
   }
   loss+=Math.max(0,8-y,y+h+8-innerHeight)*1e8
   if(loss<score){score=loss;side=pos;bestY=y}
 }
 tip.dataset.side=side
 tip.style.left=Math.round(x)+'px'
 tip.style.top=Math.round(clamp(bestY,8,innerHeight-h-8))+'px'
 tip.style.setProperty('--arrow',Math.round(clamp(mid-x,14,w-14))+'px')
 },ms)
}
for(const ev of ['pointerover','focusin'])$('map').addEventListener(ev,e=>{
 const b=e.target.closest('.node');if(!b||e.pointerType==='touch'||(ev==='focusin'&&!b.matches(':focus-visible')))return
 if(ev==='pointerover'&&b.contains(e.relatedTarget))return
 preview(b,ev==='focusin'?0:125,ev==='focusin'||e.target.closest('.label')?'label':'pin')
})
$('map').addEventListener('pointerout',e=>{const b=e.target.closest('.node');if(b&&!b.contains(e.relatedTarget)&&e.pointerType!=='touch')leave()})
$('map').addEventListener('focusout',clearTip)

document.addEventListener('pointerdown',e=>{if(!tip.contains(e.target))clearTip()},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearTip()})
window.addEventListener('resize',clearTip);window.addEventListener('scroll',clearTip,{passive:true})

function render(){
 clearTip()
 $('surface').lang=zh?'zh':'en';
 $('lang').textContent=zh?'English':'中文'
 $('modes').innerHTML=['Map|地图','Index|索引'].map((v,i)=>'<button data-tab="'+i+'" aria-pressed="'+(i===+list)+'">'+L(v)+'</button>').join('')
 $('key').innerHTML='<span><i class="picked"></i>'+L('Selected work|代表作')+'</span><span><i></i>'+L('Other work|其他工作')+'</span>'
 $('note').textContent=matchMedia('(hover: hover)').matches?L('Hover over a paper for a summary. Click for details.|悬停查看论文简介，点击阅读详情。'):L('Tap a paper for details.|点选论文查看详情。')
 $('map').hidden=list; $('list').hidden=!list
 $('find').placeholder=L('Search by title, author, venue or CV number|搜索题目、作者、会刊或 CV 编号')
 $('find').setAttribute('aria-label',$('find').placeholder)
 if(list)search();else graph()
}
root.addEventListener('click',ev=>{
 const el=ev.target.closest('button');
 if(ev.target===$('reader')){let r=ev.target.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)$('reader').close();return}
 if(!el)return
 if(el.dataset.id)show(el.dataset.id)
 else if(el.hasAttribute('data-close'))$('reader').close()
 else if(el.id==='lang'){zh=!zh;render()}
 else if(el.dataset.tab!=null){list=el.dataset.tab==='1';render();$('modes').querySelector('[aria-pressed=true]').focus({preventScroll:true});if(list)$('find').focus({preventScroll:true})}
})
$('reader').onclose=()=>{sel='';focusOn('')}
$('find').oninput=search

function resize(){
 if(host.hidden)return
 const narrow=host.clientWidth<650
 if(narrow!==compact){
  compact=narrow
  $('surface').classList.toggle('compact',compact)
  if(!list)graph()
 }
}
new ResizeObserver(resize).observe(host)
function toggle(){
 clearTip()
 host.hidden=!host.hidden
 trigger.setAttribute('aria-expanded',String(!host.hidden))
 if(host.hidden){
  if(location.hash==='#research-map')history.replaceState(history.state,'',location.pathname+location.search)
  return
 }
 compact=host.clientWidth<650
 $('surface').classList.toggle('compact',compact)
 render()
 const top=trigger.getBoundingClientRect().top
 if(top<0 || host.getBoundingClientRect().bottom>innerHeight)
  trigger.scrollIntoView({block:'start',behavior:'instant'})
}
trigger.addEventListener('click',toggle)
root.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&!$('reader').open && !$('find').value){
  toggle();trigger.focus({preventScroll:true})
 }
})
trigger.hidden=false
function revealLinkedMap() {
 if(location.hash !== '#research-map')return
 if(host.hidden)toggle()
 trigger.scrollIntoView({block:'start',behavior:'instant'})
}
window.addEventListener('hashchange',revealLinkedMap)
if(document.readyState==='complete')revealLinkedMap()
else window.addEventListener('load',revealLinkedMap,{once:true})
