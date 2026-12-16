import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapters } from './content.js';
import { simulate,readNumber } from './model.js';
test('14 bab reguler, bersumber dan tanpa UTS/UAS',()=>{assert.equal(chapters.length,14);assert.deepEqual(chapters.map(c=>c.id),['01','02','03','04','05','06','07','09','10','11','12','13','14','15']);for(const c of chapters){assert.match(c.caseData.url,/^https:\/\//);assert(c.controls.length>=3);assert(c.scene&&c.watch);}});
function scenarios(controls){return controls.reduce((states,c)=>states.flatMap(s=>(c.options?c.options.map((_,i)=>i):[...new Set([c.min,c.def,c.max])]).map(v=>({...s,[c.key]:v}))),[{}]);}
for(const c of chapters)test('bab '+c.id+' merespons opsi dan batas input',()=>{const results=new Set();for (const s of scenarios(c.controls)){const r=simulate(c.id,s);assert(r.stats.length>=3);assert(r.note);const repr=JSON.stringify(r);assert(!/NaN|Infinity|undefined/.test(repr),repr);if(r.chart.bars){assert(r.chart.domain>0);for(const [name,v] of r.chart.bars)assert(v>=0&&v<=r.chart.domain,name);}results.add(repr);}assert(results.size>1);});
test('KPI menangani penyebut nol & data tidak konsisten',()=>{assert.equal(simulate('14',{views:0,clicks:0,book:0,reviews:0,positive:0}).stats[0][0],'Tidak tersedia');assert.equal(simulate('14',{views:2,clicks:12,book:0,reviews:4,positive:6}).stats[2][0],'Tidak tersedia');assert.equal(simulate('14',{views:400,clicks:20,book:4,reviews:8,positive:5}).stats[0][0],'5%');});
import { existsSync } from 'node:fs';
import { photos } from './content.js';
test('setiap foto punya JPG cadangan dan WebP responsif',()=>{for(const k of Object.keys(photos))for(const f of [k+'.jpg',k+'-720.webp',k+'-1280.webp'])assert(existsSync(new URL('./assets/'+f,import.meta.url)),f);for(const c of chapters)if(c.caseData.img)assert(photos[c.caseData.img],c.id);});
test('alokasi kalender/durasi menjaga total',()=>{assert.equal(simulate('07',{slots:3,promo:8,support:5}).chart.bars.reduce((n,x)=>n+x[1],0),3);for(let n=15;n<=75;n++)assert.equal(simulate('13',{secs:n,cta:0,proof:0}).chart.bars.reduce((v,x)=>v+x[1],0),n);assert.equal(readNumber(200,0,100,50),100);});

test('Enam pertemuan berpeta ke topik Canva',()=>{const mapping={'03':'src','04':'style','05':'captions','06':'channel','07':'slots','11':'fit'};for(const [id,key] of Object.entries(mapping))assert(chapters.find(c=>c.id===id).controls.some(c=>c.key===key),id);});
