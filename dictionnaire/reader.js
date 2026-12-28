'use strict';
const el=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const form=el('#searchForm'),input=el('#query'),results=el('#matches'),entry=el('#entry'),examples=el('#examples');
const endpoint='https://obsfnzehwcfimwccdozp.supabase.co/rest/v1/rpc/delisle_lookup',publicKey='sb_publishable_QaVq1fw20uI_zbUVOs-SgA_AxAcSmub';
const esc=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[^\p{L}\p{N}]+/gu,'');
const pp=(a,b)=>a===b?`p. ${a}`:`p. ${a}–${b}`;
const termURL=id=>'?terme='+encodeURIComponent(DELISLE[id-1][0]);
const makeLink=(id,dual=true)=>`<a class="word" href="${termURL(id)}"><i lang="fr">${esc(DELISLE[id-1][0])}</i>${dual?' <span>'+esc(DELISLE[id-1][1])+'</span>':''}</a>`;
const names=['','翻译学的研究对象','意义与对等','译者的选择','翻译规范','译本的流传与接受','研究问题与方法'];
const ix=DELISLE.map(([f,z],j)=>[j+1,norm(f),norm(z)]);
const dict=new Map(ix.map(([i,f])=>[f,i]));
const bib=SOURCES.map(([p,r],i)=>[i+1,norm(r),norm(r.split('(')[0])]);
// Keep course additions separate from the author’s bibliography and citation counts.
const zhIndex=new Map(), zhBack=new Map();
for(const [key,work] of Object.entries(ZH_BOOKS)){
 const rows=work.uses.map(([term,where,page,type,label,note])=>{
  const id=dict.get(norm(term));
  if(!id)throw Error('Unknown term: '+term);
  const row={id,key,where,type,label,note,url:work.url+(page?'#page='+page:'')};
  if(!zhIndex.has(id))zhIndex.set(id,[]);
  zhIndex.get(id).push(row);
  return row;
 });
 zhBack.set(key,rows);
 bib.push([key,norm(work.cite),norm(work.cite.split('（')[0])]);
}
const evidenceOrder=['法汉对译','中文用例','相关论述','同义词译例','术语辨析'];
for(const rows of zhIndex.values())rows.sort((a,b)=>evidenceOrder.indexOf(a.type)-evidenceOrder.indexOf(b.type));
const zhAliases=new Map();
for(const [id,f] of ix){
 const labels=(zhIndex.get(id)||[]).flatMap(r=>r.label.split('／'));
 if(f==='nivellement')labels.push('削平差异','平整化','抹平差异','风格扁平化','抹平异质性');
 if(f==='projetdetraduction')labels.push('翻译构想');
 zhAliases.set(id,labels.map(norm));
}
const reverse=SOURCES.map(()=>[]);
CITATIONS.forEach((items,j)=>items.forEach(([n])=>reverse[n-1].push(j+1)));
const reading=el('#help');
el('#instructions').onclick=()=>reading.showModal();
el('[data-close]').onclick=()=>reading.close();
let mode='term',hits=[],displayed=0,composing=false;
const params=new URLSearchParams(location.search);
const startMode=params.has('zh')||params.has('ref')||params.get('mode')==='source'?'source':'term';
function hideResults(){results.hidden=true;results.replaceChildren();hits=[];displayed=0;}
function choose(m){
 mode=m;hideResults();
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===m)));
 input.placeholder=m==='term'?'输入法语术语或中文概念':'输入作者、文献题名或年份';
 examples.innerHTML='<span>试一试</span>'+(m==='term'?['重译','belles infidèles','équivalence dynamique']:['刘云虹','Berman 1995','语料库语言学']).map(t=>`<button type="button" data-try="${t}">${t}</button>`).join('');
}
function clearEntry(){
 entry.replaceChildren();entry.hidden=true;document.body.classList.remove('reading');
 el('#origin').hidden=false;
 if(location.search||location.hash)history.replaceState(null,'',location.pathname);
 document.title='翻译史词典 · 翻译概论';
}
all('[data-mode]').forEach(b=>b.onclick=()=>{clearEntry();input.value='';choose(b.dataset.mode);input.focus()});
examples.onclick=e=>{if(e.target.dataset.try){input.value=e.target.dataset.try;lookup(true)}};
function rank(text,q){
 if(text===q)return 0;
 if(text.startsWith(q))return 1;
 return text.includes(q)?2:10;
}
function matchText(inputText){
 const q=norm(inputText),tokens=inputText.trim().split(/\s+/).map(norm).filter(Boolean);
 if(!q||(/^[a-z]$/.test(q)))return [];
 const index=mode==='term'?ix:bib;
 return index.map(([i,t,z])=>{
  let score=Math.min(rank(t,q),rank(z,q));
  if(mode==='term'){
   const labels=zhAliases.get(i);
   if(DELISLE[i-1][1].split('／').some(v=>norm(v)===q))score=0;
   else if(labels.some(w=>w===q))score=Math.min(score,1);
   else if(labels.some(w=>w.includes(q)))score=Math.min(score,3);
  }
  if(score===10&&tokens.length>1&&tokens.every(k=>t.includes(k)||z.includes(k)))score=3;
  return [i,score];
 }).filter(a=>a[1]<10).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
}
function more(){
 el('#showMore')?.remove();
 const next=hits.slice(displayed,displayed+12);
 const list=next.map(id=>{
  if(mode==='term'){
   const [f,z,p,e]=DELISLE[id-1];
   return `<a class="option" href="${termURL(id)}"><div><b lang="fr">${esc(f)}</b><span>${esc(z)}</span></div><small>${pp(p,e)}　↗</small></a>`;
  }
  if(typeof id==='string')return `<a class="option" href="?zh=${id}"><div><span class="bibtext zh-cite">${esc(ZH_BOOKS[id].cite)}</span><small>中文文献　关联 ${zhBack.get(id).length} 个词条</small></div><small>↗</small></a>`;
  return `<a class="option" href="?ref=${id}"><div><span class="bibtext" lang="fr">${esc(SOURCES[id-1][1])}</span><span>相关词条 ${reverse[id-1].length} 项</span></div><small>↗</small></a>`;
 }).join('');
 results.insertAdjacentHTML('beforeend',list);displayed+=next.length;
 if(displayed<hits.length){
  results.insertAdjacentHTML('beforeend','<button id="showMore" class="minor">显示更多匹配结果 ↓</button>');
  el('#showMore').onclick=more;
 }
}
function lookup(submit){
 hideResults();
 const text=input.value.trim();
 if(!text&&!submit)return;
 hits=matchText(text);
 if(submit&&hits.length===1){const id=hits[0];location.href=mode==='term'?termURL(id):typeof id==='string'?'?zh='+id:'?ref='+id;return;}
 const help=!norm(text)?'请输入检索词。':/^[a-z]$/.test(norm(text))?'请至少输入两个拉丁字母。':'暂无匹配。请改用更短的关键词，或切换检索方式。';
 results.hidden=false;
 results.innerHTML=`<div class="count" role="status">${hits.length?'找到 '+hits.length+(mode==='term'?' 个词条':' 项文献'):help}</div>`;
 if(hits.length)more();
 if(submit&&hits.length)results.querySelector('a').focus({preventScroll:true});
}
input.oncompositionstart=()=>composing=true;
input.oncompositionend=()=>{composing=false;lookup(false)};
input.oninput=()=>{if(!composing)lookup(false)};
form.onsubmit=e=>{e.preventDefault();if(!composing)lookup(true)};
document.addEventListener('keydown',e=>{
 if(reading.open)return;
 if(e.key==='Escape'){hideResults();return}
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&document.activeElement!==input){e.preventDefault();input.focus();input.select();return}
 if(!['ArrowUp','ArrowDown'].includes(e.key)||results.hidden)return;
 const nodes=[input,...all('#matches a')],k=nodes.indexOf(document.activeElement);
 if(k>=0){e.preventDefault();nodes[Math.max(0,Math.min(nodes.length-1,k+(e.key==='ArrowDown'?1:-1)))].focus()}
});
function startPage(){
 entry.hidden=false;document.body.classList.add('reading');el('#origin').hidden=true;
}
function sourcePage(n){
 const [page,source]=SOURCES[n-1];
 startPage();document.title=source.split(',')[0]+' · 文献索引 · 翻译概论';
 entry.innerHTML=`<p class="kicker">文献索引　/　Bibliographie</p>
  <h2 class="booktitle" lang="fr">${esc(source)}</h2>
  <p class="subnote">著录位置　Delisle, 2021, p. ${page}</p>
  <section class="block"><h3>引用这项文献的词条 <small>${reverse[n-1].length}</small></h3>
  ${reverse[n-1].length?reverse[n-1].map(id=>`<div class="reverse">${makeLink(id)}<span>${pp(DELISLE[id-1][2],DELISLE[id-1][3])}</span></div>`).join(''):'<p class="subnote">这项书目暂未匹配到正文词条。</p>'}</section>`;
}
function evidenceLabel(id,rows){
 if(DELISLE[id-1][0]==='nivellement')return '中文释义';
 if(!rows.length)return '课程暂译';
 if(rows[0].type==='法汉对译')return '法汉译例';
 if(rows[0].type==='中文用例')return '中文用例';
 return '课程暂译';
}
function cnSourceLink(r){
 const txt=r.url.includes('#page=')?'查看原页':'查看来源';
 return `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${txt} ↗</a>`;
}
function chineseSourcePage(key){
 const rows=zhBack.get(key),book=ZH_BOOKS[key];
 startPage();document.title=book.cite+' · 翻译史词典';
 entry.innerHTML=`<p class="kicker">中文文献　/　课程增补</p>
 <h2 class="booktitle zh-cite">${esc(book.cite)}</h2>
 <p class="subnote">下列词条由课程编者关联。每条所列页码指向这份中文文献。</p>
 <section class="block"><h3>关联词条 <small>${rows.length}</small></h3>
 ${rows.map(r=>`<div class="zh-item">${makeLink(r.id)}
 <div class="loc"><span>${esc(r.where)}</span><span>${esc(r.type)}</span>${cnSourceLink(r)}</div>
 <p>${esc(r.note)}</p></div>`).join('')}</section>`;
}
function chineseNotes(id,rows){
 if(!rows.length)return '';
 const isLevel=DELISLE[id-1][0]==='nivellement';
 return `<section class="block" id="zh"><h3>中文文献 <small>课程增补 · ${rows.length}</small></h3>
 ${isLevel?`<div class="record zh-intro"><strong>释义依据</strong><p>译者或编辑为迎合译入语社会的规范，抹去原作特有的措辞、节奏、文化印记或思想锋芒。Delisle 将这种做法视为文学翻译的缺陷。尚未核得直接为 <i lang="fr">nivellement</i> 定名的中文文献。</p>
 <p class="see">辨析　${makeLink(dict.get('homogeneisation'),false)}　${makeLink(dict.get('normalisation'),false)}</p></div>`:''}
 ${rows.map(r=>`<div class="zh-item"><h4><span>${esc(r.type)}</span>${esc(r.label)}</h4>
 <p>${esc(r.note)}</p><p class="zh-bib">${esc(ZH_BOOKS[r.key].cite)}</p>
 <div class="loc"><span>${esc(r.where)}</span>${cnSourceLink(r)}<a href="?zh=${r.key}">反查词条 ↗</a></div></div>`).join('')}
 </section>`;
}
function bibRows(id,list,go=true){
 return list.map(([n,rows])=>{
  const [p,t]=SOURCES[n-1],locator=LOCATORS[id+':'+n];
  const back=go&&rows.length?rows.map((row,i)=>`<button class="jump" data-row="${row}">原文位置${rows.length>1?' '+(i+1):''} ↑</button>`).join(''):'';
  return `<li><div lang="fr">${esc(t)}</div>
   <div class="loc"><span>${locator?'引文位置　'+esc(locator):'引文页码未定位'}</span><span>书目页　${p}</span>
   ${back}${n===728?'<a target="_blank" rel="noopener noreferrer" href="https://doi.org/10.7202/016726ar">原刊 ↗</a>':''}<a href="?ref=${n}">反查词条 ↗</a></div></li>`;
 }).join('');
}
function pageCites(id){
 const t=DELISLE[id-1],direct=CITATIONS[id-1],main=t[5],borrow=main?CITATIONS[main-1]:[];
 return `<section class="block" id="refs"><h3>文献索引 <em>Références</em></h3>
  <div class="record"><strong>词条出处</strong><p lang="fr">Delisle, Jean (2021). « ${esc(t[0])} ». <i>Notions d’histoire de la traduction</i>. Presses de l’Université Laval, ${pp(t[2],t[3])}.</p></div>
  ${direct.length?`<h4>本条引文及书目　${direct.length}</h4><ol class="refs">${bibRows(id,direct)}</ol>`:''}
  ${borrow.length?`<h4>参见词条的文献　${makeLink(main,false)}</h4><p class="subnote">以下书目由所指词条引出，引用时请核对该词条。</p><ol class="refs">${bibRows(main,borrow,false)}</ol>`:''}
  ${!direct.length&&!borrow.length?`<p class="subnote">本条暂未匹配到书末的独立文献。${main?'可继续查阅 '+makeLink(main,false)+'。':'引述定义可使用上面的词条出处。'}</p>`:''}
 </section>`;
}
function typography(t){
 return esc(t).replaceAll('⟨','<i>').replaceAll('⟩','</i>').replaceAll('⁅','<sup>').replaceAll('⁆','</sup>').replace(/^(Rem\.(?: \d+)?|Syn\. de|Ant\. de|Var\. de|Syn\.|Ant\.|Voir |Var\.|Abrév\.|[0-9]+\.)/,'<b>$1</b>');
}
function renderText(rows,id){
 const block=el('#french');
 const markup=rows.map(([kind,text,p],k)=>{
  const key=['p','ref','rem','verse','cap','note','example'].includes(kind)?kind:'p';
  const term=typography(text);
  let output=term;
  if(kind==='ref'){
   const raw=text.replace(/[⟨⟩⁅⁆]/g,'');
   const m=raw.match(/^(☞|Voir|Ant\. de|Syn\.? de|Var\. de|Syn\.|Ant\.|Var\.|Abrév\.)\s+(.+)/);
   if(m){
    const words=m[2].replace('traduttore, traditore','traduttore§traditore').split(', ');
    output='<b>'+esc(m[1])+'</b> '+words.map(w=>{
     w=w.replace('§',', ');
     const k=dict.get(norm(w.replace(/\([0-9–, \-]+\)/g,'')));
     return k&&k!==id?`<a href="${termURL(k)}">${esc(w)}</a>`:esc(w);
    }).join(', ');
   }
  }
  return `<p class="fr-${key}" id="r${k}">${output}</p>`;
 }).join('');
 block.innerHTML=markup;
}
async function fetchEntry(id){
 const box=el('#french');
 box.innerHTML='<p class="subnote">正在检索此词条…</p>';
 const controller=new AbortController(),limit=setTimeout(()=>controller.abort(),16000);
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:publicKey},body:JSON.stringify({p_terme:DELISLE[id-1][0]}),signal:controller.signal,credentials:'omit'});
  if(!response.ok)throw Error('status');
  const rows=await response.json();
  if(!Array.isArray(rows)||!rows.length||!rows.every(v=>Array.isArray(v)&&typeof v[1]==='string'))throw Error('no results');
  renderText(rows,id);
  if(['#zh','#refs','#related','#study'].includes(location.hash))el(location.hash)?.scrollIntoView();
 }catch{
  box.innerHTML='<p class="subnote">暂时无法载入法文原文。中文译名和书目仍可查阅。</p><button class="minor" id="retry">重新查询</button>';
  el('#retry').onclick=()=>fetchEntry(id);
 }finally{clearTimeout(limit)}
}
function termPage(id){
 const [f,z,p,q,g,main,rel,kind]=DELISLE[id-1],card=LECTURES[id],zhRows=zhIndex.get(id)||[],status=evidenceLabel(id,zhRows);
 startPage();document.title=f+' · '+z+' · 翻译史词典';
 entry.innerHTML=`
 <div class="eyeline"><span class="kicker">词条　/　Entrée</span><button class="minor" id="copy">复制词条链接</button></div>
 <h2 lang="fr">${esc(f)} <small>${esc(g)}</small></h2>
 <div class="zhline">${esc(z)}${zhRows.length?`<a class="zh-status" href="#zh">${status} · 中文文献 ${zhRows.length} ↓</a>`:'<span class="zh-status">课程暂译</span>'}</div>
 <div class="meta"><span>Delisle, 2021</span><span>原书 ${pp(p,q)}</span><span>PDF 第 ${p+8}${p!==q?'–'+(q+8):''} 页</span></div>
 <nav class="anchors" aria-label="词条栏目"><a href="#original">法文原文</a>${zhRows.length?'<a href="#zh">中文文献</a>':''}<a href="#refs">文献索引</a>${main||rel.length?'<a href="#related">关联词条</a>':''}${card?'<a href="#study">课程导读</a>':''}</nav>
 <section id="original" class="block" aria-label="法语正文"><div lang="fr" id="french" aria-live="polite"></div></section>
 ${chineseNotes(id,zhRows)}
 ${pageCites(id)}
 ${main||rel.length?`<section class="block" id="related"><h3>关联词条 <em>Renvois</em></h3>
  ${main?`<div class="mainterm">${esc(kind)}　${makeLink(main)}</div>`:''}
  <div class="links">${rel.map(n=>makeLink(n)).join('')}</div></section>`:''}
 ${card?`<section class="block" id="study"><h3>课程导读 <em>Pour aller plus loin</em></h3>
   <p>${esc(card[0])}</p><p class="think">${esc(card[1])}</p>
   <div class="links">${card[2].map(n=>`<a class="word" href="../#seminar/${n}">专题 0${n}　${names[n]} ↗</a>`).join('')}</div></section>`:''}
 <div class="fineprint">原文据 2021 年法文版转录。中文文献由课程编者增补，引用前请核对原文。<a href="#top">回到检索 ↑</a></div>`;
 el('#copy').onclick=async()=>{
  const url=new URL(termURL(id),location.href).href;
  try{await navigator.clipboard.writeText(url);el('#copy').textContent='已复制链接';setTimeout(()=>el('#copy').textContent='复制词条链接',2200)}
  catch{window.prompt('复制词条链接',url)}
 };
 entry.onclick=e=>{
  const button=e.target.closest('[data-row]');
  if(!button)return;
  const r=document.getElementById('r'+button.dataset.row);
  if(!r){el('#original').scrollIntoView();return}
  all('.pointed').forEach(a=>a.classList.remove('pointed'));r.classList.add('pointed');r.scrollIntoView({block:'center'});
 };
 fetchEntry(id);
}
choose(startMode);
const target=params.get('terme'),bookID=Number(params.get('ref'));
if(target&&dict.has(norm(target)))termPage(dict.get(norm(target)));
else if(zhBack.has(params.get('zh')))chineseSourcePage(params.get('zh'));
else if(Number.isInteger(bookID)&&bookID>0&&bookID<=SOURCES.length)sourcePage(bookID);
else if(params.get('q')||target){input.value=(params.get('q')||target).slice(0,150);lookup(false)}
