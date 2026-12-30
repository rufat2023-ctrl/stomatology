(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
function menu(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
if(b&&n){b.addEventListener('click',function(e){var o=!n.classList.contains('open');menu(o);if(o&&e.detail===0){var a=n.querySelector('a');if(a)a.focus()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){menu(false);b.focus()}});
document.addEventListener('click',function(e){if(n.classList.contains('open')&&!n.contains(e.target)&&!b.contains(e.target))menu(false)})}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll('.card,.steps li,.adv>div').forEach(function(el){el.classList.add('rev');io.observe(el)})}
window.initPrices=function(){var q=document.getElementById('q');
if(q){var cat='all',tb=document.querySelectorAll('.tabs button'),pg=document.querySelectorAll('.pg');
function f(){var v=q.value.trim().toLowerCase(),any=false;pg.forEach(function(g){var show=0;g.querySelectorAll('tbody tr').forEach(function(r){var ok=r.dataset.s.indexOf(v)>-1;r.hidden=!ok;if(ok)show++});var vis=(cat==='all'||g.dataset.c===cat)&&show>0;g.hidden=!vis;if(vis)any=true});document.getElementById('none').hidden=any}
tb.forEach(function(t){t.addEventListener('click',function(){tb.forEach(function(x){x.classList.remove('on')});t.classList.add('on');cat=t.dataset.c;f()})});q.addEventListener('input',f)}};window.initPrices();
var lb=document.getElementById('lb');
if(lb){document.querySelectorAll('.gi').forEach(function(g){g.addEventListener('click',function(){var t=g.querySelector('span').textContent,i=lb.querySelector('img');i.src=g.dataset.full;i.alt=t;lb.querySelector('p').textContent=t;lb.showModal()})});lb.addEventListener('click',function(e){if(e.target===lb||e.target.className==='x')lb.close()})}
document.querySelectorAll('.ph h1').forEach(function(h){var t=h.textContent,n=0;h.setAttribute('aria-label',t);h.textContent='';t.split(' ').forEach(function(w){var sp=document.createElement('span');sp.className='wd';sp.setAttribute('aria-hidden','true');w.split('').forEach(function(c){var s=document.createElement('span');s.className='ch';s.style.setProperty('--i',n++);s.textContent=c;sp.appendChild(s)});h.appendChild(sp);h.appendChild(document.createTextNode(' '))});h.classList.add('on')});
var nv=document.getElementById('nav'),ln=nv&&nv.querySelector('.lens');
function mv(a){if(!ln)return;if(!a){ln.style.opacity=0;return}ln.style.opacity=1;ln.style.left=a.offsetLeft+'px';ln.style.width=a.offsetWidth+'px'}
window.lens=function(){mv(nv&&nv.querySelector('a[aria-current]'))};
if(nv){addEventListener('resize',window.lens);window.lens();if(document.fonts)document.fonts.ready.then(window.lens)}
var fm=document.getElementById('lead');
if(fm){var p=new URLSearchParams(location.search).get('service');if(p){p=p.slice(0,120);if(![].some.call(fm.service.options,function(o){return o.value===p}))fm.service.add(new Option(p,p),0);fm.service.value=p}
var td=new Date();fm.date.min=td.getFullYear()+'-'+('0'+(td.getMonth()+1)).slice(-2)+'-'+('0'+td.getDate()).slice(-2);
var st=document.getElementById('st'),busy=false;
function er(el,m){var s=el.closest('label').querySelector('.err');if(s){s.id='err-'+el.name;el.setAttribute('aria-describedby',s.id);s.textContent=m}el.setAttribute('aria-invalid',m?'true':'false')}
fm.addEventListener('submit',function(ev){ev.preventDefault();if(busy)return;
var ok=true,nm=fm.name.value.trim(),ph=fm.phone.value.trim();
er(fm.name,nm.length<2?'Введите имя (не короче 2 символов)':'');if(nm.length<2)ok=false;
var ps=/^\+?[0-9\s\-()]{10,18}$/.test(ph)&&ph.replace(/\D/g,'').length>=10;er(fm.phone,ps?'':'Введите телефон, например +7 700 000 00 00');if(!ps)ok=false;
er(fm.consent,fm.consent.checked?'':'Нужно согласие на обработку данных');if(!fm.consent.checked)ok=false;
if(!ok){st.className='no';st.textContent='Проверьте выделенные поля.';var bad=fm.querySelector('[aria-invalid=true]');if(bad)bad.focus();return}
busy=true;var bt=fm.querySelector('button');bt.disabled=true;st.className='';st.textContent='Отправляем…';
if(fm.website.value){st.className='ok';st.textContent='Спасибо! Ваша заявка отправлена. Мы свяжемся с вами для уточнения деталей.';return}
(window.DB?fetch(DB.url+'/rest/v1/appointments',{method:'POST',headers:{apikey:DB.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name:nm,phone:ph,service:fm.service.value,pref_date:fm.date.value||null,pref_time:fm.time.value||null,comment:fm.comment.value||null})}):Promise.resolve({ok:false,status:503}))
.then(function(r){if(r.ok){st.className='ok';st.textContent='Спасибо! Ваша заявка отправлена. Мы свяжемся с вами для уточнения деталей.';fm.reset();setTimeout(function(){bt.disabled=false;busy=false},4000);return}
st.className='no';st.textContent=r.status===503?'Отправка временно недоступна. Пожалуйста, позвоните или напишите в WhatsApp.':r.status===429?'Слишком много попыток. Попробуйте через минуту.':'Не удалось отправить заявку. Проверьте данные и попробуйте снова.';bt.disabled=false;busy=false})
.catch(function(){st.className='no';st.textContent='Нет связи с сервером. Попробуйте позже.';bt.disabled=false;busy=false})})}
})();

;(function(){var n=document.getElementById('nav'),c=document.querySelector('.hd .btn.sm');if(n&&c&&!n.querySelector('.navcta')){var a=document.createElement('a');a.className='navcta';a.href=c.getAttribute('href');a.textContent='Записаться';n.appendChild(a)}})();
