const $=(id)=>document.getElementById(id);const esc=(s)=>String(s??'').replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const store={get(k){try{return localStorage.getItem(k);}catch{return null;}},set(k,v){try{localStorage.setItem(k,v);}catch{}},};function merge(base,over){if(over===undefined)return base;if(Array.isArray(base)&&Array.isArray(over))return base.map((b,i)=>merge(b,over[i]));if(base&&typeof base==='object'&&over&&typeof over==='object'&&!Array.isArray(over)){const out={...base};for(const k of Object.keys(over))out[k]=merge(base[k],over[k]);return out;}
return over;}
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;let lang=store.get('lang')==='en'?'en':'ko';let P=null;let U=null;const ICON={arrow:'<svg class="i-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 16 8M9.5 8H16v6.5"/></svg>',mail:'<svg class="i-line" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',linkedin:'<svg class="i-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.65 22 11.2 22 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H10V9Z"/></svg>',right:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',check:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3 3 7-7"/></svg>',chev:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>',sun:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.5"/><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4"/></svg>',moon:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9Z"/></svg>',};const contactIcons=(links)=>links.map((l)=>{const icon=/linkedin/i.test(l.href)?ICON.linkedin:ICON.mail;const tgt=l.href.startsWith('mailto:')?'':' target="_blank" rel="noopener"';return`<a class="icon-link" href="${esc(l.href)}"${tgt} aria-label="${esc(l.label)}" title="${esc(l.text || l.label)}">${icon}</a>`;}).join('');const todo=(t)=>(t?`<span class="ui-tag amber todo">${esc(U.todo)} · ${esc(t)}</span>`:'');const list=(items)=>(items?.length?`<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`:'');const ext=(l)=>(l?`<a class="ext" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.text)} ${ICON.arrow}</a>`:'');const emph=(text)=>esc(text).replace(/\[\[(.*?)\]\]/g,'<strong>$1</strong>');const sechead=(num,key,note)=>`
  <div class="ui-sechead">
    <h2 class="ui-sectitle sec-en">${esc(SECTION_EN[key])}</h2>
    ${lang === 'ko' ? `<span class="sec-ko">${esc(U.sections[key])}</span>` : ''}
    ${note ? `<span class="ui-secnote">${esc(note)}</span>` : ''}
  </div>`;const SECTION_EN={career:'CAREER',strengths:'STRENGTHS',projects:'PROJECTS',more:'MORE'};function renderTop(){document.documentElement.lang=lang;document.title=`${P.profile.name} · ${P.profile.role}`;$('brand').textContent=U.brand;document.querySelectorAll('#nav a').forEach((a)=>{a.textContent=U.nav[a.dataset.sec||a.dataset.page];});document.querySelectorAll('#langSeg span').forEach((b)=>b.classList.toggle('on',b.dataset.lang===lang));renderThemeBtn();}
function renderHero(){const p=P.profile;$('hero').innerHTML=`
    <div class="hero-text">
      <h1 class="ui-title">${esc(p.headline)}</h1>
      <p class="hero-intro">${esc(p.intro)}</p>
      ${todo(p.introTodo)}
    </div>
    <aside class="ui-card profile">
      <img src="${esc(p.photo)}" alt="${esc(p.name)}">
      <div class="profile-who"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></div>
      <div class="icon-links">${contactIcons(p.links)}</div>
    </aside>`;}
function timeline(list){return`<div class="ctl">
    ${sechead('01', 'career')}
    <ol class="ctl-list">${list.map((c) => {
      const projs = (c.groups || []).filter((g) => g.project);
      return `<li class="ctl-item c-${esc(c.color || 'blue')}"><div class="ctl-side"><div class="ctl-head"><span class="beat-logo"><img src="${esc(c.logo)}"alt="${esc(c.company)}"></span><span class="ctl-period">${esc(c.period)}</span></div><div class="ctl-team">${esc(c.team)}</div></div><div class="ctl-main"><p class="ctl-line">${esc(c.line||plain(c.story))}</p><ul class="ctl-stats">${c.stats.slice(0,2).map((st)=>`<li><b>${esc(st.value)}${st.unit ? `<small>${esc(st.unit)}</small>` : ''}</b><span>${esc(st.label)}</span></li>`).join('')}</ul><details class="ctl-more"><summary>${esc(U.careerMore)}</summary><p class="ctl-story">${emph(c.story)}</p>${projs.length?`<div class="ctl-projs">${projs.map((g) => `<a href="projects/${esc(g.project)}/">${esc(g.label||g.title)}${ICON.arrow}</a>`).join('')}</div>`:''}
${c.footnote?`<div class="footnote">* ${esc(c.footnote)}</div>`:''}</details></div></li>`;
    }).join('')}</ol>
  </div>`;}
function renderCareer(){$('career').innerHTML=timeline(P.careers);}
const plain=(t)=>String(t??'').replace(/\[\[|\]\]/g,'');function renderStrengths(){$('strengths').innerHTML=sechead('02','strengths')+`
    <div class="str-cols">
      ${P.strengths.map((st, i) => `<article class="ui-card str-col"><div class="str-num"><b>${String(i+1).padStart(2,'0')}</b>${st.tag?`<span>${esc(st.tag)}</span>`:''}</div><div class="str-body"><h3>${esc(st.title)}</h3><p>${esc(st.short||st.desc)}</p><div class="str-links">${st.projects.map((pr)=>`
              <a class="str-link${pr.wide ? ' wide' : ''}" href="projects/${esc(pr.project)}/">
                <span class="str-thumb"><img src="${esc(pr.img)}" alt="" loading="lazy"></span>
                <span class="str-link-text"><b>${esc(pr.title)}</b><small>${esc(pr.company)} · ${esc(pr.period)}</small></span>
                ${ICON.arrow}
              </a>`).join('')}</div></div></article>`).join('')}
    </div>`;}
let INDEX={projects:[],posts:[]};const loadIndex=fetch('data/index.json').then((r)=>r.json()).then((j)=>{INDEX=j;}).catch(()=>{});const fmtDate=(d)=>(d||'').replace(/^(\d{4})-(\d{2})-(\d{2}).*/,'$1.$2.$3');const draftTag=(m)=>(m.draft?'<span class="ui-tag amber">초안</span>':'');const ICON_PREV='<svg class="i-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6"/></svg>';const ICON_NEXT='<svg class="i-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>';const RAIL_MAX=10;function renderProjects(){const all=INDEX.projects;const picked=all.filter((m)=>m.featured);const list=picked.length?picked:all.slice(0,RAIL_MAX);$('projects').innerHTML=`
    <div class="rail-head">
      ${sechead('03', 'projects', U.projectsNote)}
      <div class="rail-btns">
        <button type="button" class="rail-btn" data-dir="-1" aria-label="이전 프로젝트">${ICON_PREV}</button>
        <button type="button" class="rail-btn" data-dir="1" aria-label="다음 프로젝트">${ICON_NEXT}</button>
      </div>
    </div>
    <div class="rail" id="projRail">
      ${list.slice(0, RAIL_MAX).map((m) => `<a class="ui-card pcard rail-card"href="projects/${esc(m.slug)}/"><div class="pcard-thumb">${m.thumb?`<img src="${esc(m.thumb)}" alt="" loading="lazy">`:''}<span class="pcard-go">${ICON.arrow}</span></div><div class="pcard-body"><div class="kicker">${esc([m.category,m.company,m.year].filter(Boolean).join(' · '))}${draftTag(m)}</div><h3>${esc(m.title)}</h3><p>${esc(m.short||m.summary)}</p></div></a>`).join('')}
      ${all.length > list.length ? `<a class="rail-more"href="projects/"aria-label="${esc(U.moreProjects)}"><span class="rail-more-btn">${ICON_NEXT}</span><b>${esc(U.moreProjects)}</b></a>` : ''}
    </div>`;const rail=$('projRail');rail.querySelectorAll('.pcard-thumb img').forEach((img)=>{const mark=()=>{const r=img.naturalWidth/img.naturalHeight;if(r>1.9)img.closest('.pcard').classList.add('wide');else if(r>=1.5)img.closest('.pcard').classList.add('fill');};if(img.complete)mark();else img.addEventListener('load',mark,{once:true});});const btns=[...document.querySelectorAll('#projects .rail-btn')];const sync=()=>{btns[0].disabled=rail.scrollLeft<4;btns[1].disabled=rail.scrollLeft+rail.clientWidth>rail.scrollWidth-4;};btns.forEach((b)=>b.addEventListener('click',()=>{const card=rail.querySelector('.rail-card');const step=card?card.getBoundingClientRect().width+16:rail.clientWidth*0.8;rail.scrollBy({left:Number(b.dataset.dir)*step,behavior:'smooth'});}));rail.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);sync();}
const KIND_TAG={활동:'gray',자격:'blue',수상:'amber',Activity:'gray',Program:'gray',Research:'gray',Certification:'blue',Award:'amber'};function renderMore(){const titleOf=(a)=>(a.href?`<a class="tl-link" href="${esc(a.href)}" target="_blank" rel="noopener"><b>${esc(a.title)}</b> ${ICON.arrow}</a>`:`<b>${esc(a.title)}</b>`);const inlineList=(items)=>`<ul class="tl-list">${items.map((a) => `<li><span class="tl-period">${esc(a.period)}</span><div class="tl-main">${titleOf(a)}${a.sub?`<small>${esc(a.sub)}</small>`:''}</div></li>`).join('')}</ul>`;const kindList=(items)=>`<ul class="tl-list stacked">${items.map((a) => `<li><span class="tl-period">${esc(a.period)}</span><div class="tl-main"><div class="tl-title">${a.kind?`<span class="ui-tag ${KIND_TAG[a.kind] || 'gray'}">${esc(a.kind)}</span>`:''}${titleOf(a)}</div>${a.sub?`<small>${esc(a.sub)}</small>`:''}</div></li>`).join('')}</ul>`;const col=(title,body,cls='')=>`
      <div class="ui-group ${cls}">
        <div class="ui-group-head"><h3 class="ui-group-title">${esc(title)}</h3></div>
        ${body}
      </div>`;const school=P.education.map((e)=>`
      <div class="school">
        ${e.logo ? `<span class="school-logo"><img src="${esc(e.logo)}"alt=""></span>` : ''}
        <div class="school-text">
          <div class="school-name"><b>${esc(e.title)}</b><span class="ui-meta">${esc(e.period)}</span></div>
          <small>${esc([e.degree, e.sub].filter(Boolean).join(' · '))}</small>
          ${e.minor ? `<small>${esc(e.minor)}</small>` : ''}
        </div>
      </div>`).join('');$('more').innerHTML=sechead('04','more')+`
    <div class="more-grid three">
      ${col(U.education, `${school}<h4 class="more-sub">${esc(U.papers)}</h4>${kindList(P.papers)}`, 'edu')}
      ${col(U.activities, kindList(P.activities))}
      ${col(U.awards, kindList(P.awards))}
    </div>`;}
function renderClosing(){const p=P.profile;$('closing').innerHTML=`
    <div class="closing-inner">
      <p class="closing-line">${esc(P.closing)}</p>
      <div class="closing-links icon-links">${contactIcons(p.links)}</div>
    </div>
    <div class="wordmark" aria-hidden="true">${esc(P.wordmark)}</div>
    <div class="closing-foot"><span>© 2026 ${esc(p.name)}</span><a href="#">Top ↑</a></div>`;}
function layoutCurtain(){const hero=$('hero');if(!hero)return;$('heroSpace').style.height=`${Math.ceil(hero.getBoundingClientRect().bottom + 42)}px`;const line=document.querySelector('#closing .closing-line');if(line){const fromBottom=window.innerHeight-line.getBoundingClientRect().top;document.querySelector('.outro-space').style.height=`${Math.ceil(fromBottom + 48)}px`;}
updateCurtain();}
function updateCurtain(){const sheet=$('sheet');if(!sheet)return;const r=sheet.getBoundingClientRect();$('backdrop').classList.toggle('show-outro',r.bottom<window.innerHeight-1);$('gnb').classList.toggle('solid',r.top<60&&r.bottom>60);}
let ticking=false;window.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{updateCurtain();ticking=false;});},{passive:true});window.addEventListener('resize',layoutCurtain);document.fonts?.ready.then(layoutCurtain);let observers=[];function watch(){observers.forEach((o)=>o.disconnect());observers=[];const links=[...document.querySelectorAll('#nav a[data-sec]')];const navIO=new IntersectionObserver((entries)=>{entries.forEach((e)=>{if(e.isIntersecting)links.forEach((a)=>a.classList.toggle('on',a.dataset.sec===e.target.id));});},{rootMargin:'-40% 0px -55% 0px'});links.forEach((a)=>navIO.observe($(a.dataset.sec)));observers.push(navIO);}
function applyTheme(t){document.documentElement.dataset.theme=t;if(U)renderThemeBtn();}
function renderThemeBtn(){const dark=document.documentElement.dataset.theme==='dark';const btn=$('themeBtn');btn.innerHTML=dark?ICON.sun:ICON.moon;btn.title=dark?U.themeLight:U.themeDark;btn.setAttribute('aria-label',btn.title);}
$('themeBtn').addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';store.set('theme',t);applyTheme(t);});$('langSeg').addEventListener('click',()=>{lang=lang==='ko'?'en':'ko';store.set('lang',lang);render();loadIndex.then(()=>{renderProjects();});});function render(){P=lang==='en'?merge(window.PORTFOLIO.ko,window.PORTFOLIO.en):window.PORTFOLIO.ko;U=P.ui;renderTop();renderHero();renderCareer();renderStrengths();renderProjects();renderMore();renderClosing();layoutCurtain();watch();}
applyTheme(store.get('theme')==='dark'?'dark':'light');render();loadIndex.then(()=>{renderProjects();});(function(){document.addEventListener('contextmenu',(e)=>e.preventDefault());document.addEventListener('dragstart',(e)=>{if(e.target instanceof HTMLImageElement)e.preventDefault();});document.addEventListener('keydown',(e)=>{const mod=e.metaKey||e.ctrlKey;const devtools=mod&&(e.altKey||e.shiftKey)&&['KeyI','KeyJ','KeyC'].includes(e.code);if(e.key==='F12'||devtools||(mod&&!e.shiftKey&&['KeyU','KeyS'].includes(e.code)))e.preventDefault();});})();