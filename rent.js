(function(){
'use strict';
var C=window.PX_CFG||{},$=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function safe(fn,n){try{fn()}catch(e){if(window.console)console.warn('rent '+n,e)}}
var LANG='es';
var T={
es:{nav_what:'Qué hacemos',nav_rent:'Rent a car',nav_rev:'Reseñas',nav_arma:'Armá tu viaje',nav_faq:'Preguntas',nav_cta:'Consultar',
 hero_p:'Paseos y traslados privados en auto por Bariloche y alrededores, hasta 4 personas, con un guía local que te saca las fotos. Y si preferís manejar vos, alquilá tu auto.',hero_gift:'📸 Fotos y videos del paseo, de regalo',hero_cta1:'Ver paseos y traslados ↓',hero_cta2:'Alquilá tu auto',
 h1:'<span class="w">La</span> <span class="w">Patagonia,</span> <em class="w">sin apuros.</em>',h_paseos:'Paseos y <mark class="hl in">traslados.</mark>',slide_hint:'Deslizá para ver más paseos',
 h_rev:'Lo que <mark class="hl">dicen</mark> en el grupo.',h_arma:'Elegí, revisá <mark class="hl">y consultá.</mark>',h_faq:'Lo que tenés <mark class="hl">que saber.</mark>',h_book:'¿Venís a <em>Bariloche?</em>',book_p:'Contanos las fechas y qué te gustaría hacer. Te respondemos directo, sin intermediarios.',
 combo_t:'Paseo + auto',combo_m:'Opcional: combinar un paseo con alquiler de auto',
 rent_h:'Alquilá tu auto en Bariloche. <mark class="hl">Todo incluido.</mark>',rent_p:'Tu auto está listo. Las llaves, también. Elegí tu auto, tu trafic o tu 4x4, reservá tus fechas y retirás donde te quede cómodo. Todo incluido, sin sorpresas.',
 f_all:'Todos',f_small:'Autos chicos',f_van:'Trafic',f_4x4:'4x4 y camionetas',
 pax:'pasajeros',lug:'Equipaje',reserve:'Reservar este auto',manual:'Manual',automatica:'Automática',
 bk_eyebrow:'Reservá tu auto',bk_h:'Elegí fechas y completá tus datos',bk_car:'Auto',bk_pt:'Hora de retiro',bk_rt:'Hora de devolución',bk_pp:'Lugar de retiro',bk_rp:'Lugar de devolución',bk_pax:'Pasajeros',bk_name:'Nombre y apellido',bk_tel:'Teléfono / WhatsApp',bk_note:'Comentarios (opcional)',bk_submit:'Confirmar reserva',bk_fine:'Sin pago online. Al confirmar se envía un email y se abre WhatsApp con tus datos. Confirmamos disponibilidad y precio por ahí.',
 cl_sel:'Tu reserva',cl_blk:'No disponible',st1:'Elegí tu auto',st2:'Elegí tus fechas',st3:'Retiro y tus datos',
 ok_h:'¡Solicitud enviada!',ok_p:'Recibimos tu pedido. Te confirmamos disponibilidad y precio a la brevedad.',ok_wa:'Abrir WhatsApp de nuevo',ok_new:'Hacer otra reserva',
 e_req:'Completá este campo.',e_mail:'Revisá el email.',e_tel:'Ingresá un teléfono válido.',e_pax:'Ingresá entre 1 y {n} pasajeros para este auto.',e_dates:'Elegí la fecha de retiro y de devolución en el calendario.',e_range:'Ese rango incluye días no disponibles. Elegí otras fechas.',e_time:'La devolución tiene que ser posterior al retiro.',
 days:'día',days_p:'días',sel_car:'Elegí un auto',from:'Retiro',to:'Devolución',
 m:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],d:['L','M','X','J','V','S','D'],
 mail_ok:'Email enviado al negocio y a tu casilla.',mail_demo:'Modo demostración: falta configurar [EMAIL_DESTINO] en config.js, por eso no se envió el email.',mail_fail:'No pudimos enviar el email automático. Usá este enlace para enviarlo desde tu correo:'},
pt:{nav_what:'O que fazemos',nav_rent:'Rent a car',nav_rev:'Avaliações',nav_arma:'Monte sua viagem',nav_faq:'Perguntas',nav_cta:'Consultar',
 hero_p:'Passeios e traslados privativos de carro por Bariloche e arredores, até 4 pessoas, com um guia local que tira suas fotos. E se preferir dirigir, alugue seu carro.',hero_gift:'📸 Fotos e vídeos do passeio, de presente',hero_cta1:'Ver passeios e traslados ↓',hero_cta2:'Alugue seu carro',
 h1:'<span class="w">Patagônia,</span> <em class="w">sem pressa.</em>',h_paseos:'Passeios e <mark class="hl in">traslados.</mark>',slide_hint:'Deslize para ver mais passeios',
 h_rev:'O que <mark class="hl">dizem</mark> no grupo.',h_arma:'Escolha, revise <mark class="hl">e consulte.</mark>',h_faq:'O que você <mark class="hl">precisa saber.</mark>',h_book:'Vem para <em>Bariloche?</em>',book_p:'Conte as datas e o que gostaria de fazer. Respondemos direto, sem intermediários.',
 combo_t:'Passeio + carro',combo_m:'Opcional: combinar um passeio com aluguel de carro',
 rent_h:'Alugue seu carro em Bariloche. <mark class="hl">Tudo incluído.</mark>',rent_p:'Seu carro está pronto. As chaves também. Escolha seu carro, sua van ou sua 4x4, reserve as datas e retire onde for mais cômodo. Tudo incluído, sem surpresas.',
 f_all:'Todos',f_small:'Carros pequenos',f_van:'Van (Trafic)',f_4x4:'4x4 e caminhonetes',
 pax:'passageiros',lug:'Bagagem',reserve:'Reservar este carro',manual:'Manual',automatica:'Automático',
 bk_eyebrow:'Reserve seu carro',bk_h:'Escolha as datas e preencha seus dados',bk_car:'Carro',bk_pt:'Hora de retirada',bk_rt:'Hora de devolução',bk_pp:'Local de retirada',bk_rp:'Local de devolução',bk_pax:'Passageiros',bk_name:'Nome e sobrenome',bk_tel:'Telefone / WhatsApp',bk_note:'Comentários (opcional)',bk_submit:'Confirmar reserva',bk_fine:'Sem pagamento online. Ao confirmar, enviamos um e-mail e abrimos o WhatsApp com seus dados. Confirmamos disponibilidade e preço por lá.',
 cl_sel:'Sua reserva',cl_blk:'Indisponível',st1:'Escolha seu carro',st2:'Escolha as datas',st3:'Retirada e seus dados',
 ok_h:'Solicitação enviada!',ok_p:'Recebemos seu pedido. Confirmaremos disponibilidade e preço em breve.',ok_wa:'Abrir o WhatsApp de novo',ok_new:'Fazer outra reserva',
 e_req:'Preencha este campo.',e_mail:'Confira o e-mail.',e_tel:'Informe um telefone válido.',e_pax:'Informe de 1 a {n} passageiros para este carro.',e_dates:'Escolha a data de retirada e de devolução no calendário.',e_range:'Esse período inclui dias indisponíveis. Escolha outras datas.',e_time:'A devolução deve ser depois da retirada.',
 days:'dia',days_p:'dias',sel_car:'Escolha um carro',from:'Retirada',to:'Devolução',
 m:['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],d:['S','T','Q','Q','S','S','D'],
 mail_ok:'E-mail enviado à empresa e à sua caixa de entrada.',mail_demo:'Modo demonstração: falta configurar [EMAIL_DESTINO] em config.js, por isso o e-mail não foi enviado.',mail_fail:'Não conseguimos enviar o e-mail automático. Use este link para enviá-lo do seu e-mail:'},
en:{nav_what:'What we do',nav_rent:'Rent a car',nav_rev:'Reviews',nav_arma:'Plan your trip',nav_faq:'FAQ',nav_cta:'Inquire',
 hero_p:'Private tours and transfers by car around Bariloche, up to 4 people, with a local guide who takes your photos. Prefer to drive yourself? Rent a car.',hero_gift:'📸 Free photos and videos of your tour',hero_cta1:'See tours and transfers ↓',hero_cta2:'Rent a car',
 h1:'<span class="w">Patagonia,</span> <em class="w">without rushing.</em>',h_paseos:'Tours and <mark class="hl in">transfers.</mark>',slide_hint:'Swipe to see more tours',
 h_rev:'What they <mark class="hl">say</mark> in the group.',h_arma:'Choose, review <mark class="hl">and inquire.</mark>',h_faq:'What you <mark class="hl">need to know.</mark>',h_book:'Coming to <em>Bariloche?</em>',book_p:'Tell us your dates and what you would like to do. We reply directly, no middlemen.',
 combo_t:'Tour + car',combo_m:'Optional: combine a tour with a car rental',
 rent_h:'Rent your car in Bariloche. <mark class="hl">All included.</mark>',rent_p:'Your car is ready. So are the keys. Pick your car, van or 4x4, book your dates and pick it up wherever suits you. All included, no surprises.',
 f_all:'All',f_small:'Small cars',f_van:'Vans (Trafic)',f_4x4:'4x4 and pickups',
 pax:'passengers',lug:'Luggage',reserve:'Book this car',manual:'Manual',automatica:'Automatic',
 bk_eyebrow:'Book your car',bk_h:'Choose your dates and fill in your details',bk_car:'Car',bk_pt:'Pick-up time',bk_rt:'Return time',bk_pp:'Pick-up place',bk_rp:'Return place',bk_pax:'Passengers',bk_name:'Full name',bk_tel:'Phone / WhatsApp',bk_note:'Comments (optional)',bk_submit:'Confirm booking',bk_fine:'No online payment. When you confirm we send an email and open WhatsApp with your details. We confirm availability and price there.',
 cl_sel:'Your booking',cl_blk:'Not available',st1:'Choose your car',st2:'Choose your dates',st3:'Pick-up and your details',
 ok_h:'Request sent!',ok_p:'We got your request. We will confirm availability and price shortly.',ok_wa:'Open WhatsApp again',ok_new:'Make another booking',
 e_req:'Please fill in this field.',e_mail:'Please check the email.',e_tel:'Enter a valid phone number.',e_pax:'Enter 1 to {n} passengers for this car.',e_dates:'Pick the pick-up and return dates on the calendar.',e_range:'That range includes unavailable days. Pick other dates.',e_time:'The return must be after the pick-up.',
 days:'day',days_p:'days',sel_car:'Choose a car',from:'Pick-up',to:'Return',
 m:['January','February','March','April','May','June','July','August','September','October','November','December'],d:['M','T','W','T','F','S','S'],
 mail_ok:'Email sent to the business and to your inbox.',mail_demo:'Demo mode: [EMAIL_DESTINO] is not set in config.js, so no email was sent.',mail_fail:'We could not send the automatic email. Use this link to send it from your email app:'}};
function t(k){return (T[LANG]&&T[LANG][k])||T.es[k]||k}
function ph(s){return String(s).indexOf('[')===0||String(s).indexOf('[')>-1&&/\[(EMAIL|NUMERO)/.test(s)}
function pad(n){return n<10?'0'+n:''+n}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function pd(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function blockedSet(list,set){(list||[]).forEach(function(b){if(typeof b==='string'){set[b]=1}else{for(var d=pd(b.desde),e=pd(b.hasta);d<=e;d.setDate(d.getDate()+1))set[ymd(d)]=1}});return set}
function carById(id){return (C.AUTOS||[]).filter(function(a){return a.id===id})[0]}
var state={car:'',start:null,end:null,view:null,cat:'all'};
function blocked(){var s=blockedSet(C.BLOQUEADOS,{});var c=carById(state.car);if(c)blockedSet(c.bloqueados,s);return s}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* i18n */
function applyLang(l){LANG=l;document.documentElement.lang=l;
 $$('[data-i18n]').forEach(function(e){var k=e.getAttribute('data-i18n');if(T[l][k]!=null)e.textContent=T[l][k]});
 $$('[data-i18n-html]').forEach(function(e){var k=e.getAttribute('data-i18n-html');if(T[l][k]!=null)e.innerHTML=T[l][k]});
 $$('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.lang===l)});
 try{localStorage.setItem('px_lang',l)}catch(e){}
 renderCars();fillSelects();renderCal();updateSum();var e2=$('.err[data-for]');}
safe(function(){var l='es';try{var q=/[?&]lang=(es|pt|en)/.exec(location.search);if(q)l=q[1];else l=localStorage.getItem('px_lang')||'es'}catch(e){}
 if(!T[l])l='es';LANG=l;
 $$('.lang button').forEach(function(b){b.addEventListener('click',function(){applyLang(b.dataset.lang)})});
 window.__pxInit=function(){applyLang(LANG)};},'i18n');

/* cars */
function renderCars(){var box=$('#cars');if(!box)return;var list=(C.AUTOS||[]).filter(function(a){return state.cat==='all'||a.categoria===state.cat});
 box.innerHTML=list.map(function(a){return '<article class="car"><div class="cimg"><img src="'+esc(a.foto)+'" alt="'+esc(a.nombre)+'" loading="lazy" width="400" height="260"><span class="ccat">'+esc(t('f_'+a.categoria))+'</span></div><div class="cb"><h3>'+esc(a.nombre)+'</h3><p class="cd">'+esc(a.desc)+'</p><ul class="cm"><li><b>'+a.pasajeros+'</b> '+t('pax')+'</li><li>'+esc(t('lug'))+': '+esc(a.equipaje)+'</li><li>'+esc(/auto/i.test(a.caja)?t('automatica'):t('manual'))+'</li></ul><button type="button" class="btn btn-dark" data-car="'+esc(a.id)+'">'+t('reserve')+'</button></div></article>'}).join('')}
safe(function(){$$('#carFilters button').forEach(function(b){b.addEventListener('click',function(){state.cat=b.dataset.cat;$$('#carFilters button').forEach(function(x){x.classList.toggle('on',x===b)});renderCars()})});
 $('#cars').addEventListener('click',function(e){var b=e.target.closest('[data-car]');if(!b)return;selectCar(b.dataset.car);var bx=$('#bookbox');bx.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(function(){var s=$('#cal button:not([disabled])');if(s)s.focus({preventScroll:true})},700)})},'cars');
function selectCar(id){state.car=id;var s=$('#r-car');if(s)s.value=id;var c=carById(id);if(c){var p=$('#r-pax');p.max=c.pasajeros;if(+p.value>c.pasajeros)p.value=c.pasajeros}
 if(state.start&&state.end&&rangeBlocked(state.start,state.end)){state.start=state.end=null;setErr('r-dates',t('e_range'))}renderCal();updateSum()}

/* selects */
function fillSelects(){var cs=$('#r-car'),cur=state.car;cs.innerHTML='<option value="">'+t('sel_car')+'</option>'+(C.AUTOS||[]).map(function(a){return '<option value="'+esc(a.id)+'">'+esc(a.nombre)+' · '+t('f_'+a.categoria)+'</option>'}).join('');cs.value=cur;
 ['r-pp','r-rp'].forEach(function(id){var s=$('#'+id),v=s.value;s.innerHTML=(C.LUGARES||[]).map(function(x,i){return '<option value="'+i+'">'+esc(x)+'</option>'}).join('');if(v)s.value=v});
 ['r-pt','r-rt'].forEach(function(id){var s=$('#'+id);if(s.options.length)return;var h=[];for(var i=C.HORA_INICIO||8;i<=(C.HORA_FIN||20);i++){h.push(pad(i)+':00');if(i<(C.HORA_FIN||20))h.push(pad(i)+':30')}s.innerHTML=h.map(function(x){return '<option>'+x+'</option>'}).join('');s.value=id==='r-pt'?'10:00':'10:00'})}

/* calendar */
function rangeBlocked(a,b){var bl=blocked();for(var d=new Date(a);d<=b;d.setDate(d.getDate()+1))if(bl[ymd(d)])return true;return false}
function renderCal(){var cm=$('#cmonths');if(!cm)return;var today=new Date();today.setHours(0,0,0,0);if(!state.view)state.view=new Date(today.getFullYear(),today.getMonth(),1);
 var bl=blocked(),html='';
 for(var k=0;k<2;k++){var m=new Date(state.view.getFullYear(),state.view.getMonth()+k,1),first=(m.getDay()+6)%7,dim=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();
  html+='<div class="cmonth'+(k?' second':'')+'"><div class="cm-t">'+t('m')[m.getMonth()]+' '+m.getFullYear()+'</div><div class="cm-g">'+t('d').map(function(x){return '<span class="dw">'+x+'</span>'}).join('');
  for(var i=0;i<first;i++)html+='<span></span>';
  for(var d=1;d<=dim;d++){var dt=new Date(m.getFullYear(),m.getMonth(),d),key=ymd(dt),dis=dt<today||bl[key],cls='day';
   if(bl[key])cls+=' blk';if(dt<today)cls+=' past';
   var s=state.start&&ymd(state.start)===key,e=state.end&&ymd(state.end)===key,inr=state.start&&state.end&&dt>state.start&&dt<state.end;
   if(s)cls+=' sel start';if(e)cls+=' sel end';if(inr)cls+=' inr';
   html+='<button type="button" class="'+cls+'" data-d="'+key+'"'+(dis?' disabled':'')+' aria-pressed="'+(s||e?'true':'false')+'" aria-label="'+d+' '+t('m')[m.getMonth()]+(bl[key]?' — '+t('cl_blk'):'')+'">'+d+'</button>'}
  html+='</div></div>'}
 cm.innerHTML=html;var a=new Date(state.view.getFullYear(),state.view.getMonth()),b=new Date(a.getFullYear(),a.getMonth()+1);$('#ctitle').textContent=t('m')[state.view.getMonth()]+' '+state.view.getFullYear();$('#cprev').disabled=a<=new Date(today.getFullYear(),today.getMonth(),1)}
safe(function(){var cm=$('#cmonths');
 cm.addEventListener('click',function(e){var b=e.target.closest('.day');if(!b||b.disabled)return;var d=pd(b.dataset.d);setErr('r-dates','');
  if(!state.start||state.end){state.start=d;state.end=null}
  else if(d<state.start){state.start=d}
  else if(rangeBlocked(state.start,d)){state.start=d;state.end=null;setErr('r-dates',t('e_range'))}
  else state.end=d;
  renderCal();updateSum();var f=$('#cmonths .day[data-d="'+b.dataset.d+'"]');if(f)f.focus({preventScroll:true})});
 $('#cprev').addEventListener('click',function(){state.view=new Date(state.view.getFullYear(),state.view.getMonth()-1,1);renderCal()});
 $('#cnext').addEventListener('click',function(){state.view=new Date(state.view.getFullYear(),state.view.getMonth()+1,1);renderCal()});
 $('#r-car').addEventListener('change',function(){selectCar(this.value)});
 ['r-pt','r-rt'].forEach(function(id){$('#'+id).addEventListener('change',updateSum)});},'cal');
function fmt(d){return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()}
function calcDays(){if(!state.start||!state.end)return 0;var p=$('#r-pt').value.split(':'),r=$('#r-rt').value.split(':');var a=new Date(state.start);a.setHours(+p[0],+p[1]);var b=new Date(state.end);b.setHours(+r[0],+r[1]);var h=(b-a)/36e5;if(h<=0)return -1;return Math.ceil(h/24)}
function chat(){var b=$('#rbubble');if(!b)return;var c=carById(state.car),pl=C.LUGARES||[],hi={es:'¡Hola! Elegí tu auto y tus fechas, y lo vamos sumando acá.',pt:'Olá! Escolha seu carro e as datas, e vamos montando aqui.',en:'Hi! Pick your car and dates and we will add them here.'}[LANG]||'',P=[],n=calcDays();
 if(c)P.push(c.nombre);if(state.start)P.push(t('from')+': '+fmt(state.start)+' · '+val('r-pt')+(pl[+val('r-pp')]?' · '+pl[+val('r-pp')]:''));
 if(state.end)P.push(t('to')+': '+fmt(state.end)+' · '+val('r-rt')+(pl[+val('r-rp')]?' · '+pl[+val('r-rp')]:''));
 if(n>0)P.push(n+' '+(n===1?t('days'):t('days_p')));if(c)P.push(t('bk_pax')+': '+val('r-pax'));if(val('r-name'))P.push(val('r-name'));if(val('r-tel'))P.push(val('r-tel'));
 var d=new Date(),tm=pad(d.getHours())+':'+pad(d.getMinutes()),prev=b._l===LANG?(b._n||0):0;
 b.innerHTML='<div class="msg in">'+esc(hi)+'<span class="mt">'+tm+'</span></div>'+P.map(function(p,i){return '<div class="msg out'+(i>=prev?' new':'')+'">'+esc(p)+'<span class="mt">'+tm+' <b class="tk">✓✓</b></span></div>'}).join('');
 b._n=P.length;b._l=LANG;b.scrollTop=b.scrollHeight}
function updateSum(){chat();var s=$('#sumdays');if(!s)return;if(!state.start){s.innerHTML='';return}
 var n=calcDays();var h='<span><b>'+t('from')+'</b> '+fmt(state.start)+'</span>';if(state.end)h+='<span><b>'+t('to')+'</b> '+fmt(state.end)+'</span>';
 if(n>0)h+='<span class="big">'+n+' '+(n===1?t('days'):t('days_p'))+'</span>';else if(n<0)h+='<span class="bad">'+t('e_time')+'</span>';s.innerHTML=h}

/* validation + submit */
function setErr(id,msg){var e=$('.err[data-for="'+id+'"]');if(e)e.textContent=msg||'';var f=document.getElementById(id);if(f){f.classList.toggle('bad',!!msg);if(msg)f.setAttribute('aria-invalid','true');else f.removeAttribute('aria-invalid')}}
function val(id){return $('#'+id).value.trim()}
function validate(){var ok=true,first=null;function bad(id,m){setErr(id,m);ok=false;if(!first)first=id}
 ['r-car','r-name','r-tel','r-mail','r-pax','r-dates'].forEach(function(i){setErr(i,'')});
 if(!val('r-car'))bad('r-car',t('e_req'));
 if(!state.start||!state.end)bad('r-dates',t('e_dates'));else if(calcDays()<0)bad('r-dates',t('e_time'));
 var c=carById(val('r-car')),px=+val('r-pax');if(!px||px<1||(c&&px>c.pasajeros))bad('r-pax',t('e_pax').replace('{n}',c?c.pasajeros:9));
 if(val('r-name').length<3)bad('r-name',t('e_req'));
 if(val('r-tel').replace(/\D/g,'').length<7)bad('r-tel',t('e_tel'));
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('r-mail')))bad('r-mail',t('e_mail'));
 if(first){var el=document.getElementById(first)||$('#cal');if(el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'center'});if(el.focus&&first!=='r-dates')el.focus({preventScroll:true})}
 return ok}
function buildMsg(){var c=carById(val('r-car')),n=calcDays(),pl=C.LUGARES||[];
 var L=['Hola! Quiero reservar un auto (Patagonia Experience · Rent a car):','','• Auto: '+c.nombre,'• Retiro: '+fmt(state.start)+' a las '+val('r-pt')+' — '+pl[+val('r-pp')],'• Devolución: '+fmt(state.end)+' a las '+val('r-rt')+' — '+pl[+val('r-rp')],'• Días: '+n,'• Pasajeros: '+val('r-pax'),'','Nombre: '+val('r-name'),'Teléfono: '+val('r-tel'),'Email: '+val('r-mail')];
 if(val('r-note'))L.push('','Comentarios: '+val('r-note'));return L.join('\n')}
function waUrl(msg){var n=C.NUMERO_WHATSAPP;return 'https://wa.me/'+(ph(n)?'':String(n).replace(/\D/g,''))+'?text='+encodeURIComponent(msg)}
safe(function(){var f=$('#rform');f.addEventListener('submit',function(e){e.preventDefault();if(!validate())return;
 var msg=buildMsg(),url=waUrl(msg),btn=$('#r-submit');btn.disabled=true;
 try{window.open(url,'_blank','noopener')}catch(x){}
 $('#rsummary').textContent=msg;$('#rwa').href=url;
 var st=$('#rmailstate');st.textContent='';
 function done(txt,link){st.textContent=txt;if(link){var a=document.createElement('a');a.href=link;a.textContent=' '+link.split('?')[0].replace('mailto:','');a.style.color='inherit';st.appendChild(a)}
  f.hidden=true;$('#rdone').hidden=false;$('#rdone').focus();btn.disabled=false;$('#bookbox').scrollIntoView({behavior:'smooth',block:'start'})}
 var dest=C.EMAIL_DESTINO,mailto='mailto:'+(ph(dest)?'':dest)+'?cc='+encodeURIComponent(val('r-mail'))+'&subject='+encodeURIComponent('Reserva de auto — '+val('r-name'))+'&body='+encodeURIComponent(msg);
 if(ph(dest)){done(t('mail_demo'));return}
 var ctl=window.AbortController?new AbortController():null;var to=setTimeout(function(){if(ctl)ctl.abort()},8000);
 fetch((C.EMAIL_ENDPOINT||'')+encodeURIComponent(dest),{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:'Reserva de auto — '+val('r-name'),_cc:val('r-mail'),_template:'table',name:val('r-name'),email:val('r-mail'),phone:val('r-tel'),message:msg}),signal:ctl?ctl.signal:undefined})
  .then(function(r){clearTimeout(to);if(!r.ok)throw new Error('mail');done(t('mail_ok'))}).catch(function(){clearTimeout(to);done(t('mail_fail'),mailto)})});
 $('#rnew').addEventListener('click',function(){f.reset();state.start=state.end=null;state.car='';fillSelects();$('#rdone').hidden=true;f.hidden=false;renderCal();updateSum();$('#bookbox').scrollIntoView({behavior:'smooth'})});
 ['r-name','r-tel','r-mail','r-pax','r-car'].forEach(function(id){$('#'+id).addEventListener('input',function(){setErr(id,'')})})},'submit');

safe(function(){var rf=$('#rform');['input','change'].forEach(function(ev){rf.addEventListener(ev,chat)})},'chat');
safe(function(){fillSelects();renderCars();renderCal();if(window.__pxInit)window.__pxInit()},'boot');
})();
