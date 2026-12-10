import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
const require=createRequire(import.meta.url);
const {JSDOM,VirtualConsole}=require(process.env.AUREA_JSDOM_MODULE || 'jsdom');
const root=fileURLToPath(new URL('../', import.meta.url));
const data=await import(pathToFileURL(`${root}/src/data.mjs`));
const search=await import(pathToFileURL(`${root}/src/search.mjs`));
const {pages,renderPage}=await import(pathToFileURL(`${root}/src/render.mjs`));
const index=JSON.parse(await readFile(`${root}/dist/search-index.json`,'utf8'));
const source=(await readFile(`${root}/src/app.mjs`,'utf8')).replace(/^import[^\n]*\n/gm,'');
let checks=0;
const tick=()=>new Promise(resolve=>setTimeout(resolve,5));
function ok(label){checks++;console.log(`OK ${label}`);}
function setup(key,query='',hash=''){
 const page=pages.find(p=>p.key===key);
 const errors=[];
 const virtualConsole=new VirtualConsole();
 virtualConsole.on('jsdomError',error=>errors.push(error.message));
 const dom=new JSDOM(renderPage(page),{url:`http://localhost:4173${page.path}${query}${hash}`,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole});
 const w=dom.window;
 w.__aureaData=data;w.__aureaSearch=search;w.fetchCalls=0;
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
 w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'));};
 w.HTMLAnchorElement.prototype.click=function(){w.lastDownload={href:this.href,name:this.download};};
 w.URL.createObjectURL=()=> 'blob:qa-local';w.URL.revokeObjectURL=()=>{};
 w.print=()=>{w.lastPrint=w.document.querySelector('#print-report')?.textContent||'guia';w.dispatchEvent(new w.Event('afterprint'));};
 w.fetch=async path=>{assert.equal(path,'/search-index.json');w.fetchCalls++;return {ok:true,json:async()=>index};};
 Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{w.lastCopied=text;}}});
 w.eval('const {site,courses,plans,journey,questions,getProfile,campaignActive,contactUrl}=window.__aureaData;const {normalizeSearch,searchPages}=window.__aureaSearch;\n'+source);
 return {dom,w,d:w.document,errors};
}
for(const page of pages){const {w,errors}=setup(page.key);assert.equal(errors.length,0,`${page.path}: ${errors}`);w.close();}
ok('todas as páginas inicializam a interface sem erros de execução');
{
 const {w,d}=setup('home');
 try{
  d.querySelector('.menu-toggle').click();assert.equal(d.querySelector('.menu-toggle').getAttribute('aria-expanded'),'true');
  d.querySelector('#main-nav').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
  const menus=[...d.querySelectorAll('.nav-dropdown')];menus[0].open=true;await tick();menus[1].open=true;await tick();
  assert.equal(menus.filter(el=>el.open).length,1);
  for(const tab of d.querySelectorAll('[data-tab]')){tab.click();assert.equal(d.querySelectorAll('.home-course-panel:not([hidden])').length,1);assert.equal(d.getElementById(tab.dataset.tab).hidden,false);}
  d.querySelector('[data-open-search]').click();assert.equal(d.querySelector('#search-dialog').open,true);
  const input=d.querySelector('#site-search-input');input.value='equipe';input.dispatchEvent(new w.Event('input'));await tick();
  assert.equal(d.querySelector('.search-result h3').textContent,'Nossa equipe');
  input.value='redacao';input.dispatchEvent(new w.Event('input'));await tick();assert.ok(d.querySelectorAll('.search-result').length>0);assert.equal(w.fetchCalls,1);
  input.value='<img src=x onerror=alert(1)>';input.dispatchEvent(new w.Event('input'));await tick();assert.equal(d.querySelectorAll('#site-search-results img').length,0);assert.ok(d.querySelector('.search-empty'));
  d.querySelector('[data-close-search]').click();assert.equal(d.querySelector('#search-dialog').open,false);
  ok('menu, submenus e seletor de turmas da inicial funcionam');ok('busca global encontra páginas, aceita acentos e mantém consultas no navegador');
 }finally{w.close();}
}
{
 const {w,d}=setup('courses');try{for(const [value,count] of [['enem',2],['unimontes',2],['especificos',2],['all',5]]){d.querySelector(`[data-filter="${value}"]`).click();assert.equal([...d.querySelectorAll('[data-course-category]')].filter(el=>!el.hidden).length,count);}ok('catálogo filtra preparações e anuncia o resultado');}finally{w.close();}
}
{
 const {w,d}=setup('course-enem-med','','#recursos');try{
  assert.equal(d.getElementById('conteudos').hidden,false);assert.equal(d.querySelector('#tab-conteudos').getAttribute('aria-selected'),'true');
  d.querySelector('#tab-calendario').click();assert.equal(w.location.hash,'#calendario');assert.equal(d.getElementById('calendario').hidden,false);
  d.querySelector('#tab-calendario').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Home',bubbles:true,cancelable:true}));
  assert.equal(d.getElementById('visao-geral').hidden,false);assert.equal(d.querySelectorAll('.course-detail-panel:not([hidden])').length,1);
  ok('abas das turmas preservam URLs diretas, histórico e navegação por teclado');
 }finally{w.close();}
}
{
 const {w,d}=setup('methodology');try{d.querySelector('[data-journey="pratica"]').click();assert.equal(d.getElementById('journey-panel-pratica').hidden,false);ok('etapas interativas da metodologia preservadas');}finally{w.close();}
}
{
 const {w,d}=setup('plans','?turma=unimontes-pro');try{assert.equal(d.querySelector('#plan-course').value,'unimontes-pro');const url=new URL(d.querySelector('[data-plan-id="smart"]').href);assert.equal(url.searchParams.get('turma'),'unimontes-pro');assert.equal(url.searchParams.get('pacote'),'smart');ok('pacotes preservam a turma recebida pela URL');}finally{w.close();}
}
{
 const {w,d}=setup('materials');try{
  d.querySelector('[data-material-filter="redacao"]').click();assert.equal(d.querySelectorAll('#material-grid article:not([hidden])').length,1);
  d.querySelector('#material-search').value='simulados';d.querySelector('#material-search').dispatchEvent(new w.Event('input'));assert.equal(d.querySelectorAll('#material-grid article:not([hidden])').length,0);assert.equal(d.querySelector('#material-empty').hidden,false);
  d.querySelector('[data-material-filter="all"]').click();assert.ok(d.querySelectorAll('#material-grid article:not([hidden])').length>0);ok('biblioteca combina busca e assunto e apresenta estado vazio');
 }finally{w.close();}
}
{
 const {w,d}=setup('questions');try{d.querySelector('#faq-search').value='presencial';d.querySelector('#faq-search').dispatchEvent(new w.Event('input'));assert.ok(d.querySelectorAll('[data-faq-item]:not([hidden])').length>0);d.querySelector('#faq-search').value='xxxzzziii';d.querySelector('#faq-search').dispatchEvent(new w.Event('input'));assert.equal(d.querySelector('#faq-empty').hidden,false);ok('central de dúvidas filtra perguntas e respostas');}finally{w.close();}
}
{
 const {w,d}=setup('diagnosis');try{
  d.querySelector('[data-open-quiz]').click();assert.equal(d.querySelector('#quiz-dialog').open,true);
  const values=['mix','returning','1','planning','hybrid','writing'];
  for(let i=0;i<values.length;i++){
   assert.equal(d.querySelector('#quiz-form button[type=submit]').disabled,true);
   d.querySelector(`#quiz-form input[value="${values[i]}"]`).click();
   if(i===1){d.querySelector('[data-quiz-back]').click();assert.equal(d.querySelector('#quiz-form input[value="mix"]').checked,true);d.querySelector('#quiz-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));assert.equal(d.querySelector('#quiz-form input[value="returning"]').checked,true);}
   d.querySelector('#quiz-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  }
  assert.equal(d.querySelector('.result-course h3').textContent,'Mix Enem + Unimontes');assert.match(d.querySelector('.result-routine').textContent,/45 minutos/);
  d.querySelector('[data-download-report]').click();assert.equal(w.lastDownload.name,'minha-turma-ideal-aurea.txt');
  d.querySelector('[data-print-report]').click();assert.match(w.lastPrint,/Mix Enem \+ Unimontes/);assert.equal(d.querySelector('#print-report'),null);
  d.querySelector('[data-close-quiz]').click();assert.equal(d.querySelector('#quiz-content').children.length,0);
  ok('Teste Turma ideal completo mantém respostas ao voltar, gera relatório e apaga respostas ao fechar');
 }finally{w.close();}
}
{
 const {w,d}=setup('contact','?turma=unimontes-pro&pacote=select');try{
  assert.equal(d.querySelector('#contact-course').value,'unimontes-pro');assert.equal(d.querySelector('#contact-plan').value,'select');
  const note='<img src=x onerror="alert(1)"> & horário?';d.querySelector('#contact-note').value=note;
  d.querySelector('#contact-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  const url=new URL(d.querySelector('#contact-send').href);assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/553832133244');assert.ok(url.searchParams.get('text').includes(note));assert.equal(d.querySelectorAll('#contact-result img').length,0);
  d.querySelector('[data-copy-message]').click();await tick();assert.equal(w.lastCopied,d.querySelector('#contact-message').value);
  d.querySelector('[data-edit-contact]').click();assert.equal(d.querySelector('#contact-form').hidden,false);
  ok('atendimento preserva turma e pacote e prepara o texto sem executar HTML');
 }finally{w.close();}
}
console.log(`${checks} verificações em DOM simulado concluídas. A inspeção visual depende do navegador.`);
