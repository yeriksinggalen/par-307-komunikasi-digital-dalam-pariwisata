import {chapters,photos} from './content.js';
import {simulate,readNumber,formatCount} from './model.js';
import {extraSources} from './sources.js';
const q=id=>document.getElementById(id),el=(t,s,c)=>{const e=document.createElement(t);if(s!==undefined)e.textContent=s;if(c)e.className=c;return e};
const href=(u,s)=>{let a=el('a',s);a.href=u;if(u.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}return a};
const companion='https://yeriksinggalen.github.io/karya-inovasi/tourcom/';
function makePhoto(key){let f=el('figure');let [desc,author,lic,src]=photos[key],img=el('img');img.src='assets/'+key+'.jpg';img.alt=desc;img.width=1500;img.height=1000;img.loading='lazy';let cap=el('figcaption');cap.append(href('https://commons.wikimedia.org/wiki/File:'+src,desc+' · '+author),document.createTextNode(' · '),href('https://creativecommons.org/licenses/'+lic+'/',lic.startsWith('by-sa')?'CC BY-SA '+lic.split('/')[1]:'CC BY '+lic.split('/')[1]),document.createTextNode(' · Foto konteks, bukan materi kampanye.'));f.append(img,cap);return f;}
const ids=chapters.map(c=>c.id);const current=()=>{let i=location.hash.slice(2);return /^#p\d\d$/.test(location.hash)&&ids.includes(i)?i:ids[0];};
let state={};
function render(scroll=false){
  const id=current(),idx=ids.indexOf(id),d=chapters[idx]; document.title='P'+id+' · '+d.short+' | PAR 307';
  const nav=q('nav');nav.replaceChildren();for(const c of chapters){const a=href('#p'+c.id);a.append(el('span',c.id),document.createTextNode(c.short));if(c.id===id)a.setAttribute('aria-current','page');nav.append(a);}
  const article=q('lesson');article.replaceChildren(el('p','Pertemuan '+id,'kicker'),el('h2',d.title));
  const guide=el('section',undefined,'card guide');guide.append(el('h3','Di bab ini'),el('p',d.scene));const dl=el('dl');for(const [title,copy] of [['Yang dipelajari',d.learn],['Yang dicoba',d.tryText],['Yang diperhatikan',d.watch]])dl.append(el('dt',title),el('dd',copy));guide.append(dl);article.append(guide);
  const card=el('section',undefined,'card case-grid'+(d.caseData.img?' has-photo':''));const content=el('div');content.append(el('h3','Kasus nyata: '+d.caseData.name),el('p',d.caseData.fact),href(d.caseData.url,'Buka sumber resmi: '+d.caseData.org+' ↗'));if((extraSources[id]||[]).some(x=>x.url!==d.caseData.url)){const detail=el('details'),sum=el('summary','Kasus pembanding');const ul=el('ul',undefined,'sources');for(let e of extraSources[id]) if(e.url!==d.caseData.url){const li=el('li');li.append(href(e.url,e.title+' ↗'));ul.append(li)}detail.append(sum,ul);content.append(detail);}
  card.append(content);if(d.caseData.img)card.append(makePhoto(d.caseData.img));article.append(card);
  const sim=el('section',undefined,'card');sim.id='simulasi';sim.append(el('h3','Uji sebuah keputusan'),el('p','Model kelas. Angka yang Anda masukkan dan hasil simulasi bukan data pengukuran destinasi.','notice'));
  const controlPanel=el('div',undefined,'controls'),result=el('div');sim.append(controlPanel,result);article.append(sim);
  const defaults=Object.fromEntries(d.controls.map(c=>[c.key,c.def]));state[id] ||= defaults;
  const update=()=>{
    const out=simulate(id,state[id]);const stats=el('div',undefined,'kpis');stats.setAttribute('aria-live','polite');
    for(const [v,label] of out.stats){const t=el('div',undefined,'kpi');t.append(el('b',String(v)),el('span',label)); stats.append(t);}
    const fig=el('figure',undefined,'chart');fig.append(el('h4',Array.isArray(out.chart)?'Alur keputusan':'Perbandingan hasil'));
    if(Array.isArray(out.chart)){let ol=el('ol');for(const [a,b] of out.chart){const li=el('li');li.append(el('b',a),document.createTextNode(b));ol.append(li)}fig.append(ol);}
    else{for(const [name,v] of out.chart.bars){const row=el('div',undefined,'barrow');const lane=el('div',undefined,'track');lane.setAttribute('aria-hidden','true');const fill=el('i');fill.style.width=Math.min(100,Math.max(0,100*v/out.chart.domain))+'%';lane.append(fill);row.append(el('span',name),lane,el('strong',formatCount(v)));fig.append(row);}fig.append(el('figcaption',out.chart.axis,'axis'));}
    result.replaceChildren(stats,fig,el('p',out.note,'result'));
  };
  d.controls.forEach(c=>{const label=el('label',c.label,'control');let input=el(c.options?'select':'input');input.name=c.key;if(c.options)c.options.forEach((name,j)=>{let option=el('option',name);option.value=j;input.append(option);});else{input.type='number';input.min=c.min;input.max=c.max;input.step=c.step;input.inputMode='numeric';}input.value=state[id][c.key];input.addEventListener(c.options?'change':'input',()=>{if(input.value==='')return;state[id][c.key]=c.options?Number(input.value):readNumber(input.value,c.min,c.max,c.def);update();});if(!c.options)input.addEventListener('blur',()=>{input.value=state[id][c.key];});label.append(input);controlPanel.append(label);});
  update();
  const support=el('section',undefined,'card support');support.append(el('h3','TourCom: aplikasi pendamping'),el('p','Gunakan TourCom untuk melihat penerapan manajemen kampanye. Simulasi per pertemuan tetap dijalankan di laboratorium PAR 307 ini.'),href(companion,'Buka TourCom ↗'));article.append(support);
  const pager=q('pager');pager.replaceChildren();if(idx>0)pager.append(href('#p'+ids[idx-1],'← Pertemuan '+ids[idx-1]));if(idx<ids.length-1)pager.append(href('#p'+ids[idx+1],'Pertemuan '+ids[idx+1]+' →'));
  if(scroll){article.scrollIntoView({block:'start'});}
}
window.addEventListener('hashchange',()=>render(/^#p\d\d$/.test(location.hash)));
q('start').addEventListener('click',()=>{if(location.hash==='#p01')q('lesson').scrollIntoView();});
render(/^#p\d\d$/.test(location.hash));
