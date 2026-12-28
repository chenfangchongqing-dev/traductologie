'use strict';
const $=sel=>document.querySelector(sel);
const $$=sel=>[...document.querySelectorAll(sel)];
const page=$('#page'),landing=$('#landing'), search=$('#searchBox'), about=$('#about');
const icon=n=>`<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const number=id=>String(id).padStart(2,'0');
const getLesson=id=>seminars.find(s=>s.id===Number(id));
const topicName=s=>`${number(s.id)}　${s.title}`;
const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[’'\s.,:·\-‐‑]/g,'');
const dictionary=typeof DELISLE!=='undefined'&&Array.isArray(DELISLE)?DELISLE.map(([fr,zh,start,end],i)=>({
  fr,zh,id:i+1,pages:start===end||!end?String(start):start+'–'+end,frKey:fold(fr),zhKey:fold(zh)
})):[];
const dictionaryCitation=`<a class="dict-citation" href="./dictionnaire/">
  <span lang="fr">Jean Delisle, <i>Notions d’histoire de la traduction</i>. Presses de l’Université Laval, 2021.</span>
  <span class="inline">查阅翻译词典 ${icon('arrow')}</span></a>`;
const panelTitle=(cn,fr,summary)=>`<div class="page-title"><h1>${cn}</h1><em lang="fr">${fr}</em></div><p class="summary">${summary}</p>`;
const linked=(collection,k)=>seminars.filter(s=>s[collection].includes(k));
const topicLinks=(kind,k)=>linked(kind,k).map(s=>`<a class="inline" href="#seminar/${s.id}">${topicName(s)} ${icon('link')}</a>`).join(' ');
const back=`<a href="#seminars" class="back">${icon('back')}全部专题</a>`;
const storagePrefix='traductologie:v1:';
const draft=new Map();
function writeToDevice(k,v){
  draft.set(k,v);
  try{localStorage.setItem(storagePrefix+k,v);return true;}catch{return false;}
}
function readFromDevice(k){
  if(draft.has(k))return draft.get(k);
  try{return localStorage.getItem(storagePrefix+k)||'';}catch{return '';}
}
function setView(view){
  $('#cards').classList.toggle('list',view==='list');
  $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
}
$('#cards').innerHTML=seminars.map(s=>`
  <a class="topic" href="#seminar/${s.id}">
    <div class="topic-main">
      <span class="num">${number(s.id)}</span>
      <h3>${s.title}</h3>
      <i lang="fr">${s.fr}</i>
    </div>
    <img src="assets/${s.id}.webp" width="110" height="110" alt="">
    <div class="topic-bottom">${s.question}${icon('arrow')}</div>
  </a>`).join('');
setView(readFromDevice('view')==='list'?'list':'grid');
$$('[data-view]').forEach(b=>b.onclick=()=>{setView(b.dataset.view);writeToDevice('view',b.dataset.view);});
function resource(key,brief=false){
  const [author,year,title,journal,question,format,url,doi]=readings[key];
  return `<article class="paper" id="book-${key}">
    <div class="paper-info"><span>${author} · ${year}</span><h3>${title}</h3><p class="source">${journal}</p>
    <p class="ask">${question}</p>
    ${brief?'':`<div class="assocs">${topicLinks('refs',key)}</div>`}</div>
    <div class="access"><a class="secondary" rel="noopener noreferrer" target="_blank" href="${url}">${format}${icon('link')}</a>
    ${doi?`<a class="doi" href="https://doi.org/${doi}" target="_blank" rel="noopener noreferrer">DOI ${icon('link')}</a>`:''}</div></article>`;
}
function term(key){
  const [cn,fr,explain]=glossary[key];
  const frKey=fold(fr),match=dictionary.find(item=>item.frKey===frKey);
  const lookup=match?`<a class="inline" href="./dictionnaire/?terme=${encodeURIComponent(match.fr)}">翻译词典 · Delisle, p. ${match.pages} ${icon('link')}</a>`:'';
  return `<details class="entry" id="term-${key}"><summary><strong>${cn}</strong> <i lang="fr">${fr}</i>${icon('plus')}</summary>
   <div class="definition"><p>${explain}</p>${topicLinks('terms',key)}${lookup}</div></details>`;
}
function lesson(s){
  const position=seminars.indexOf(s),prev=seminars[position-1],next=seminars[position+1];
  return `<div class="lesson"><div class="tools">${back}<a href="#notes/${s.id}" class="inline">${icon('note')}本讲笔记</a></div>
    <div class="lesson-hero"><div><div class="eyebrow">专题 ${number(s.id)}　·　Séminaire ${number(s.id)}</div>
    <h1>${s.title}</h1><em lang="fr">${s.fr}</em></div><img width="140" height="140" src="assets/${s.id}.webp" alt=""></div>
    <div class="lesson-layout">
      <aside><div class="toc"><span>本讲目录</span>
       ${['译例研讨','讲义','研究设计','概念辨析','延伸阅读'].map((t,i)=>`<a href="#seminar/${s.id}/${i+1}">${number(i+1)}　${t}</a>`).join('')}
       <a class="primary" href="#notes/${s.id}">${icon('note')}写笔记</a></div></aside>
      <article class="body-text prose">
        <section id="part-1"><h2>${s.question}</h2><p>${s.lead}</p>
          <div class="example"><h3>${s.label}</h3><dl>${s.example.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
          <p>${s.prompt}</p></section>
        <section id="part-2"><div class="overline">讲义　/　Cours</div><h2>${s.focus}</h2>${s.body.map(t=>`<p>${t}</p>`).join('')}</section>
        <section id="part-3"><div class="overline">研究设计　/　Méthode</div><h2>什么材料能回答这个问题？</h2>
          <div class="questions">${s.paths.map(([item,q,r])=>`<details><summary><span>${item}</span>${q}${icon('plus')}</summary><p>${r}</p></details>`).join('')}</div>
          <div class="task"><h3>研讨任务</h3><p>${s.task}</p><a class="inline" href="#notes/${s.id}">记录我的研究设想 ${icon('arrow')}</a></div>
        </section>
        <section id="part-4"><h2>概念辨析 <em lang="fr">Notions</em></h2>${s.terms.map(term).join('')}</section>
        <section id="part-5"><h2>延伸阅读 <em lang="fr">Lectures</em></h2>${s.refs.map(k=>resource(k,true)).join('')}</section>
        <nav class="pager" aria-label="专题翻页">${prev?`<a href="#seminar/${prev.id}">${icon('back')}${prev.title}</a>`:back}${next?`<a href="#seminar/${next.id}">${next.title}${icon('arrow')}</a>`:`<a href="#notes">汇总笔记${icon('arrow')}</a>`}</nav>
      </article>
    </div></div>`;
}
function collection(kind,focus){
  const isTerm=kind==='terms',obj=isTerm?glossary:readings;
  const heading=isTerm?panelTitle('概念索引','Notions clés','按法语词首排列。展开词条，查看中文释义和相关专题。'):panelTitle('文献导读','Lectures guidées','选一个专题，带着问题阅读。原文和书目在新窗口打开。');
  const keys=Object.keys(obj);
  if(isTerm)keys.sort((a,b)=>obj[a][1].localeCompare(obj[b][1],'fr'));
  const type=isTerm?'terms':'refs';
  page.innerHTML=`<section class="collection">${heading}${dictionaryCitation}
    <div class="filters"><input type="search" id="filter" aria-label="筛选${isTerm?'概念':'文献'}" placeholder="${isTerm?'输入中文或法语概念':'按作者、篇名、年份或关键词检索'}"><select aria-label="按专题筛选" id="filterTopic"><option value="">全部专题</option>${seminars.map(s=>`<option value="${s.id}">${topicName(s)}</option>`).join('')}</select></div>
    <div class="count" aria-live="polite"></div>
    <div id="results"></div></section>`;
  const draw=()=>{
    const q=fold($('#filter').value),s=getLesson($('#filterTopic').value);
    const matches=keys.filter(k=>(!s||s[type].includes(k))&&fold(obj[k].join(' ')).includes(q));
    $('.count').textContent=`共 ${matches.length} ${isTerm?'个概念':'项文献'}`;
    $('#results').innerHTML=matches.length?matches.map(k=>isTerm?term(k):resource(k)).join(''):'<p class="empty">没有匹配的条目。请更换关键词或选择全部专题。</p>';
  };
  draw();$('#filter').oninput=draw;$('#filterTopic').onchange=draw;
  if(keys.includes(focus)){
    const el=document.getElementById((isTerm?'term-':'book-')+focus);
    if(isTerm)el.open=true;
    el.classList.add('selected');return el;
  }
}
const noteFields=['我的研究问题','材料与方法','其他可能的解释','阅读摘记与页码'];
const fieldHints=['我想解释什么具体现象？','需要哪些材料？怎样比较？','哪些证据会让我改变原有判断？','记录作者、年份、页码与自己的想法。'];
const notesKey=(s,i)=>'note:'+s.id+':'+i;
const hasNotes=s=>noteFields.some((_,i)=>readFromDevice(notesKey(s,i)).trim());
function notes(s){
  const options=seminars.map(t=>`<option value="${t.id}" ${t===s?'selected':''}>${topicName(t)}</option>`).join('');
  page.innerHTML=`<section class="collection">
    ${panelTitle('我的笔记','Carnet de recherche','笔记仅保存在当前浏览器，不会上传或提交。更换设备或清除浏览器数据前，请导出备份。')}
    <div class="filters"><select aria-label="切换笔记专题" id="switcher">${options}</select><button id="export" class="secondary">${icon('save')}导出全部笔记</button></div>
    <div class="task"><a class="inline" href="#seminar/${s.id}">${s.title}${icon('link')}</a><p>${s.task}</p></div>
    <div class="fields">${noteFields.map((label,i)=>`<label>${label}<textarea data-field="${i}" rows="5" placeholder="${fieldHints[i]}"></textarea></label>`).join('')}</div>
    <div class="tools"><a class="back" href="#seminar/${s.id}">${icon('back')}返回本讲</a><span class="small" id="saveStatus" role="status"></span></div></section>`;
  $('#switcher').onchange=e=>location.hash='notes/'+e.target.value;
  const status=$('#saveStatus'),exportButton=$('#export');
  function refresh(){exportButton.disabled=!seminars.some(hasNotes);}
  refresh();
  $$('textarea[data-field]').forEach(field=>{
    const key=notesKey(s,field.dataset.field);
    field.value=readFromDevice(key);
    field.oninput=()=>{
      const ok=writeToDevice(key,field.value);
      status.textContent=ok?'已保存在此浏览器':'浏览器无法保存，请及时导出。';
      status.classList.toggle('warn',!ok);refresh();
    };
  });
  exportButton.onclick=()=>{
    const text=['# 翻译概论 · 研读笔记',...seminars.filter(hasNotes).map(t=>['## '+topicName(t),t.task,...noteFields.map((label,i)=>{
      const v=readFromDevice(notesKey(t,i));return v.trim()?'### '+label+'\n\n'+v:'';
    }).filter(Boolean)].join('\n\n'))].join('\n\n');
    const url=URL.createObjectURL(new Blob([text+'\n'],{type:'text/markdown;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='翻译概论_研读笔记.md';document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  };
}
function route(){
  const [section,id,part]=location.hash.slice(1).split('/');
  const s=getLesson(id);
  for(const dlg of $$('dialog[open]'))dlg.close();
  let active=section,el,title='';
  page.hidden=false;landing.hidden=true;
  if(section==='seminar'&&s){
    active='seminars';title=s.title;page.innerHTML=lesson(s);
    if(/^[1-5]$/.test(part||''))el=$('#part-'+part);
  }else if(['terms','readings'].includes(section)){
    title=section==='terms'?'概念索引':'文献导读';el=collection(section,id);
  }else if(section==='notes'){
    title='我的笔记';notes(s||seminars.find(hasNotes)||seminars[0]);
  }else{
    page.hidden=true;landing.hidden=false;page.replaceChildren();
    if(section==='seminars'){el=$('#seminars');title='研讨专题';}else active='home';
  }
  $$('header a:not(.brand)').forEach(a=>{
    if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  document.title=(title?title+' · ':'')+'翻译概论 · Introduction à la traductologie';
  $('#main').focus({preventScroll:true});
  if(el)el.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
const index=[
  ...seminars.map(s=>['专题',s.title,s.question,'seminar/'+s.id,JSON.stringify(s)]),
  ...Object.entries(glossary).map(([k,v])=>['概念',v[0],v[1],'terms/'+k,v.join(' ')]),
  ...Object.entries(readings).map(([k,v])=>['文献',v[0]+' · '+v[1],v[2],'readings/'+k,v.join(' ')])
];
function find(){
  const raw=$('#query').value.trim(),q=fold(raw);
  const rec=index.filter(row=>!q?row[0]==='专题':fold(row[4]).includes(q));
  const hits=$('#hits');
  hits.innerHTML=rec.map(([type,t,d,url])=>`<a href="#${url}"><small>${type}</small><div><b>${t}</b><span>${d}</span></div>${icon('next')}</a>`).join('');
  if(!q)return;
  const rank=item=>item.frKey===q||item.zhKey===q?0:item.frKey.startsWith(q)||item.zhKey.startsWith(q)?1:2;
  const matches=dictionary.filter(item=>item.frKey.includes(q)||item.zhKey.includes(q)).sort((a,b)=>rank(a)-rank(b));
  for(const entry of matches.slice(0,10)){
    const a=document.createElement('a');
    a.href='./dictionnaire/?terme='+encodeURIComponent(entry.fr);
    a.innerHTML=`<small>词典</small><div><b lang="fr"></b><span></span></div>${icon('next')}`;
    a.querySelector('b').textContent=entry.fr;
    a.querySelector('span').textContent=entry.zh+' · Delisle, p. '+entry.pages;
    if(rank(entry)===0)hits.prepend(a);else hits.append(a);
  }
  if(matches.length){
    const all=document.createElement('a');
    all.href='./dictionnaire/?'+new URLSearchParams({q:raw});
    all.innerHTML=`<small>词典</small><b>在翻译词典中查看全部匹配词条</b>${icon('arrow')}`;
    hits.append(all);
  }else if(!rec.length){
    hits.innerHTML='<p class="empty">没有匹配的内容。试试“对等”、Gile 或 traduction。</p>';
  }
}
function openSearch(){
  $('#query').value='';find();search.showModal();$('#query').focus();
}
$('#aboutButton').onclick=()=>about.showModal();
$('#searchButton').onclick=openSearch;$('#query').oninput=find;
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select,dialog')&&!$('dialog[open]')){
    e.preventDefault();openSearch();
  }
});
document.addEventListener('click',e=>{
  if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;
  const t=e.target.closest('[data-close],dialog a, a[href^="#"]');
  if(t&&t.closest('dialog'))t.closest('dialog').close();
  if(t?.hash==='#main'){e.preventDefault();$('#main').focus();return;}
  if(t?.hash&&t.hash===location.hash){e.preventDefault();route();}
});
window.addEventListener('hashchange',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';
route();
