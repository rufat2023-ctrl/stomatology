(function(){
var U='https://oezeyhymxazbzvkqcgac.supabase.co',K='sb_publishable_6vUoMNlPx498hKgYKqgXHg_ncuQj5Kd';
window.DB={url:U,key:K,get:function(t,q){return fetch(U+'/rest/v1/'+t+'?'+q,{headers:{apikey:K}}).then(function(r){if(!r.ok)return r.text().then(function(x){throw new Error(t+' '+r.status+' '+x.slice(0,160))});return r.json()})}};
var ROOT=(document.currentScript&&document.currentScript.src||'/data.js').replace(/data\.js.*$/,'');
var DOCS=['alexander-morozov','ekaterina-volkova','dmitry-sokolov'];/* врачи со своей страницей */
var PAGES=['therapy','hygiene','whitening','orthodontics'],BAN={therapy:'images/services/service-therapy.webp',hygiene:'images/services/service-hygiene.webp',whitening:'images/services/service-whitening.webp',orthodontics:'images/services/service-orthodontics.webp'};
var ESC={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return ESC[c]})}
function img(u,alt,cls,w,h){if(!u)return '';var s=/^https?:/.test(u)?u:ROOT+u.replace(/^\//,'');return '<img src="'+esc(s)+'" alt="'+esc(alt)+'" width="'+w+'" height="'+h+'" loading="lazy" class="'+cls+'">'}
function dcard(d){return '<article class="card doc"><div class="dw">'+img(d.photo_url,'Демонстрационный портрет: '+d.full_name,'dp',360,450)+'<span class="tg">стаж '+esc(d.experience)+'</span></div><h3>'+esc(d.full_name)+'</h3><p class="mut">'+esc(d.position)+' · стаж '+esc(d.experience)+'</p><ul>'+(d.specialties||[]).slice(0,3).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><a class="lnk" href="'+ROOT+(DOCS.indexOf(d.slug)>-1?'doctors/'+d.slug+'/':'doctor/index.html?slug='+encodeURIComponent(d.slug))+'">Подробнее</a></article>'}
function prow(s){return '<tr data-s="'+esc(String(s.name).toLowerCase())+'"><td>'+esc(s.name)+'</td><td class="pr">'+esc(s.price)+'</td></tr>'}
function ptab(items){return '<div class="tw"><table><thead><tr><th>Услуга</th><th>Стоимость</th></tr></thead><tbody>'+items.map(prow).join('')+'</tbody></table></div>'}
function render(set,cats,svcs,docs){
 var s=set[0]||{};Object.keys(s).forEach(function(k){var v=s[k];if(!v||/^\[|^https:\/\/wa\.me\/?$/.test(v))return;/* пустые и незаполненные значения не показываем */document.querySelectorAll('[data-set="'+k+'"]').forEach(function(n){n.textContent=v});document.querySelectorAll('[data-set-href="'+k+'"]').forEach(function(a){if(k==='whatsapp'&&!/^https?:/.test(v))v='https://wa.me/'+String(v).replace(/\D/g,'');if(/^(https?:|tel:|mailto:)/i.test(v)){a.href=v;if(k==='whatsapp')a.textContent='WhatsApp'}})});
 var groups=cats.map(function(c){return{c:c,items:svcs.filter(function(x){return x.category_id===c.id})}}).filter(function(g){return g.items.length});
 var q=document.getElementById('q');
 if(q){var w=q.parentNode,note=w.querySelector('p.note');w.querySelectorAll('.tabs,#q,#none,.pg').forEach(function(n){n.remove()});
  note.insertAdjacentHTML('beforebegin','<div class="tabs" role="group" aria-label="Категории"><button class="on" data-c="all">Все</button>'+groups.map(function(g,i){return '<button data-c="'+i+'">'+esc(g.c.name)+'</button>'}).join('')+'</div><input id="q" type="search" placeholder="Найти услугу" aria-label="Поиск по услугам"><p id="none" hidden>Ничего не найдено. Попробуйте другое слово или запишитесь на консультацию.</p>'+groups.map(function(g,i){return '<div class="pg" data-c="'+i+'"><h2>'+esc(g.c.name)+'</h2>'+ptab(g.items)+(PAGES.indexOf(g.c.slug)>-1?'<a class="lnk" href="'+ROOT+'services/'+g.c.slug+'/index.html">Подробнее об услуге</a>':'')+'</div>'}).join(''));
  if(window.initPrices)initPrices()}
 var c0=document.querySelector('.cat');
 if(c0){var w2=c0.parentNode,n2=w2.querySelector('p.note');w2.querySelectorAll('.cat').forEach(function(n){n.remove()});
  n2.insertAdjacentHTML('beforebegin',groups.map(function(g){return '<div class="cat"><div class="cat-h"><h2>'+esc(g.c.name)+'</h2>'+(PAGES.indexOf(g.c.slug)>-1?'<a class="lnk" href="'+ROOT+'services/'+g.c.slug+'/index.html">О направлении</a>':'')+'</div>'+(BAN[g.c.slug]?img(BAN[g.c.slug],g.c.name,'ban',1200,500):'')+'<div class="g3">'+g.items.map(function(x){return '<article class="card"><h3>'+esc(x.name)+'</h3><p>'+esc(x.description)+'</p><p class="pr">'+esc(x.price)+'</p><a class="btn out sm" href="'+ROOT+'appointment/index.html?service='+encodeURIComponent(x.name)+'">Записаться</a></article>'}).join('')+'</div></div>'}).join(''))}
 var pm={};svcs.forEach(function(x){pm[String(x.name).toLowerCase()]=x.price});
 document.querySelectorAll('tr[data-s]').forEach(function(tr){var p=pm[tr.dataset.s];if(p===undefined)tr.hidden=true;else{tr.hidden=false;var c=tr.querySelector('.pr');if(c)c.textContent=p}});
 var gs=[];document.querySelectorAll('.card.doc').forEach(function(c){if(gs.indexOf(c.parentNode)<0)gs.push(c.parentNode)});
 gs.forEach(function(g){g.innerHTML=docs.map(dcard).join('')});
 var dv=document.getElementById('dv');
 if(dv){var slug=new URLSearchParams(location.search).get('slug'),d=docs.filter(function(x){return x.slug===slug})[0];
  if(!d){dv.innerHTML='<section class="ph"><div class="wrap"><h1>Врач не найден</h1><a class="btn" href="'+ROOT+'doctors/index.html">Все врачи</a></div></section>';return}
  document.title=d.full_name+' — DENTARA';
  dv.innerHTML='<section class="ph"><div class="wrap doc-h">'+img(d.photo_url,'Демонстрационный портрет: '+d.full_name,'dp big',360,450)+'<div><h1>'+esc(d.full_name)+'</h1><p>'+esc(d.position)+' · стаж '+esc(d.experience)+'</p><a class="btn" href="'+ROOT+'appointment/index.html">Записаться</a></div></div></section><section class="sec"><div class="wrap split top"><div><div class="sh"><h2>О враче</h2></div><p>'+esc(d.bio)+'</p></div><div><div class="sh"><h2>Направления работы</h2></div><ul class="ticks">'+(d.specialties||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><p class="note">Образование и сертификаты будут добавлены после предоставления подлинных документов. Профиль демонстрационный, портрет создан ИИ.</p></div></div></section>'}
}
function swapImgs(rows){var m={};(rows||[]).forEach(function(x){m[x.path]=x.url});
 document.querySelectorAll('img').forEach(function(im){var s=im.getAttribute('src')||'',i=s.lastIndexOf('images/');if(i<0)return;var k=s.slice(i).split('?')[0];if(m[k]&&/^https:\/\//.test(m[k]))im.src=m[k]});
 var h=m['images/hero/hero-dentara.webp'];if(h&&/^https:\/\//.test(h))document.documentElement.style.setProperty('--hero-img','url("'+h+'")')}
Promise.all([DB.get('settings','select=*'),DB.get('categories','select=*&order=sort'),DB.get('services','select=*&order=sort'),DB.get('doctors','select=*&order=sort'),DB.get('site_images','select=*').catch(function(){return[]})]).then(function(r){render(r[0],r[1],r[2],r[3]);swapImgs(r[4])}).catch(function(e){if(location.protocol==='file:'){var bn=document.createElement('div');bn.style.cssText='position:fixed;left:12px;bottom:12px;z-index:99;max-width:90vw;background:#b3261e;color:#fff;padding:10px 14px;border-radius:10px;font:13px/1.4 sans-serif';bn.textContent='Проверка базы: '+e.message;document.body.appendChild(bn)}console.warn('DENTARA: данные из базы не загрузились, показан запасной вариант',e);var dv=document.getElementById('dv');if(dv)dv.innerHTML='<section class="ph"><div class="wrap"><h1>Не удалось загрузить</h1><p>Проверьте интернет и обновите страницу.</p></div></section>'});
})();
