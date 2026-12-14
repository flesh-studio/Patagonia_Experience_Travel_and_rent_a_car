(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function safe(fn,n){try{fn()}catch(e){if(window.console)console.warn('init '+n,e)}}
document.documentElement.classList.add('js');

safe(function(){var nav=$('#nav'),b=$('#burger');
 var f=function(){nav.classList.toggle('solid',window.scrollY>40)};f();window.addEventListener('scroll',f,{passive:true});
 b.addEventListener('click',function(){nav.classList.toggle('open')});
 $$('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open')})});},'nav');

safe(function(){var els=$$('.reveal,.season');
 if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.05});
 els.forEach(function(e){io.observe(e)});
 $$('.season .mo').forEach(function(m,i){m.style.setProperty('--i',i)});
 setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},6000);},'reveal');

function playVid(v){if(!v.src&&v.dataset.src){v.src=v.dataset.src}var p=v.play();if(p&&p.catch)p.catch(function(){})}
safe(function(){var vs=$$('video[data-src]').filter(function(v){return !v.closest('dialog')});
 if(!('IntersectionObserver' in window))return;
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting)playVid(x.target);else x.target.pause()})},{threshold:.15});
 vs.forEach(function(v){io.observe(v)});},'video');

safe(function(){var bg=$('#heroBg');if(!bg)return;
 window.addEventListener('scroll',function(){var y=window.scrollY;if(y<1200)bg.style.transform='translate3d(0,'+(y*.25)+'px,0) scale(1.08)'},{passive:true});},'parallax');

/* sliders */
function slider(id,prev,next,count,sel,auto){var s=$(id),c=$(count);if(!s)return;
 var items=$$(sel,s),n=items.length;
 function idx(){var w=items[0].getBoundingClientRect().width+19;return Math.min(n,Math.round(s.scrollLeft/w)+1)}
 s.addEventListener('scroll',function(){c.textContent=idx()+' / '+n},{passive:true});
 function go(d){var w=items[0].getBoundingClientRect().width+19;s.scrollBy({left:d*w,behavior:'smooth'})}
 $(prev).addEventListener('click',function(){go(-1)});$(next).addEventListener('click',function(){go(1)});
 s.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(1);e.preventDefault()}if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}});
 if(auto&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){var hold=false,rel=null;
  function stop(ms){hold=true;clearTimeout(rel);if(ms)rel=setTimeout(function(){hold=false},ms)}
  s.addEventListener('mouseenter',function(){stop()});s.addEventListener('mouseleave',function(){stop(1500)});
  s.addEventListener('focusin',function(){stop()});s.addEventListener('focusout',function(){stop(1500)});
  s.addEventListener('touchstart',function(){stop(9000)},{passive:true});
  $(prev).addEventListener('click',function(){stop(9000)});$(next).addEventListener('click',function(){stop(9000)});
  setInterval(function(){if(hold||document.hidden||document.querySelector('dialog[open]'))return;var r=s.getBoundingClientRect();if(r.bottom<0||r.top>window.innerHeight)return;
   if(s.scrollLeft+s.clientWidth>=s.scrollWidth-6)s.scrollTo({left:0,behavior:'smooth'});else go(1)},3800)}
 var dn=false,sx=0,sl=0,moved=false;
 s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=true;moved=false;sx=e.clientX;sl=s.scrollLeft});
 window.addEventListener('pointermove',function(e){if(!dn)return;var d=e.clientX-sx;if(Math.abs(d)>5){moved=true;s.style.scrollSnapType='none';s.scrollLeft=sl-d}});
 window.addEventListener('pointerup',function(){if(dn){dn=false;s.style.scrollSnapType='';}});
 s.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);}
safe(function(){slider('#slider','#sprev','#snext','#scount','.tcard',1)},'slider');
safe(function(){slider('#rslider','#rprev','#rnext','#rcount','.rev',1)},'rslider');

/* dialogs */
safe(function(){
 function open(id){var d=document.getElementById(id);if(!d||!d.showModal)return;d.showModal();document.body.classList.add('lock');
  $$('video[data-src]',d).forEach(playVid);$$('.tl li',d).forEach(function(l,i){l.style.setProperty('--i',i)});
  var fb=$('.fb',d);if(fb)fb.scrollTop=0;
  var m=$('.mapbox',d);if(m&&!m.dataset.ready)buildMap(m);}
 function close(d){d.close()}
 document.addEventListener('click',function(e){
  var o=e.target.closest('[data-open]');if(o){open(o.getAttribute('data-open'));return}
  var c=e.target.closest('[data-close]');if(c){var d=c.closest('dialog');if(d){if(c.tagName==='A'){d.close()}else close(d)}return}
  if(e.target.tagName==='DIALOG'){e.target.close()}});
 $$('dialog').forEach(function(d){d.addEventListener('close',function(){document.body.classList.remove('lock');$$('video',d).forEach(function(v){v.pause()})})});
},'dialogs');

/* maps */
var PX=window.PX||{};
function decode(s){var p=s.split(';'),f=p[0].split(','),la=+f[0],lo=+f[1],out=[[la/1e4,lo/1e4]];
 for(var i=1;i<p.length;i++){var d=p[i].split(',');la+=parseInt(d[0],36);lo+=parseInt(d[1],36);out.push([la/1e4,lo/1e4])}return out}
var NS='http://www.w3.org/2000/svg';
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
var CFG={
 chico:{fit:'stops',route:'chico',det:'colonia',stops:[['sinViento','Playa Sin Viento'],['panoramico','Punto Panorámico'],['bahiaLopez','Bahía López'],['angostura','Puente Arroyo La Angostura'],['arroyoLopez','Cerro López'],['escondido','Lago Escondido'],['panuelo','Puerto Pañuelo'],['capilla','Capilla San Eduardo']],opt:[['campanario','Cerro Campanario'],['colonia','Colonia Suiza'],['patagonia','Cervecería Patagonia']],start:['centro','Bariloche']},
 catedral:{pts:['centro','catedral'],stops:[['catedral','Cerro Catedral']],opt:[],start:['centro','Bariloche']},
 bayo:{pts:['centro','vla','bayo'],stops:[['vla','Villa La Angostura'],['bayo','Cerro Bayo']],opt:[],start:['centro','Bariloche']},
 duendes:{pts:['centro','duendes','gutierrez'],stops:[['duendes','Cascada de los Duendes'],['gutierrez','Lago Gutiérrez']],opt:[],start:['centro','Bariloche']},
 otto:{pts:['centro','otto'],stops:[['otto','Cerro Otto (teleférico)']],opt:[],start:['centro','Bariloche']},
 panuelo:{pts:['centro','panuelo'],stops:[['panuelo','Puerto Pañuelo']],opt:[],start:['centro','Bariloche']},
 aero:{pts:['centro','aero'],stops:[['aero','Aeropuerto (BRC)']],opt:[],start:['centro','Bariloche']},
 siete:{route:'siete',stops:[['vla','Villa La Angostura'],['correntoso','Lago Correntoso'],['espejo','Lago Espejo'],['escondido7','Lago Escondido'],['villarino','Lagos Villarino y Falkner'],['vulinanco','Cascada Vullignanco'],['machonico','Lago Machónico'],['pilpil','Mirador Pil-Pil'],['sma','San Martín de los Andes']],opt:[],start:['centro','Bariloche']}};
function buildMap(box){box.dataset.ready=1;var cfg=CFG[box.dataset.map];if(!cfg)return;
 var route=cfg.pts?cfg.pts.map(function(k){return PX.pts[k]}):decode(PX.routes[cfg.route]),det=cfg.det?decode(PX.routes[cfg.det]):null,P=PX.pts;
 var all=cfg.fit==='stops'?[]:route.slice();cfg.stops.forEach(function(o){all.push(P[o[0]])});cfg.opt.forEach(function(o){all.push(P[o[0]])});
 var la0=Math.min.apply(0,all.map(function(a){return a[0]})),la1=Math.max.apply(0,all.map(function(a){return a[0]})),lo0=Math.min.apply(0,all.map(function(a){return a[1]})),lo1=Math.max.apply(0,all.map(function(a){return a[1]}));
 var k=Math.cos((la0+la1)/2*Math.PI/180),S=1000/Math.max((lo1-lo0)*k,(la1-la0)*1.35);
 var pad=cfg.fit==='stops'?150:90,pr=function(a){return [pad+(a[1]-lo0)*k*S,pad+(la1-a[0])*S]};
 var W=(lo1-lo0)*k*S+pad*2,H=(la1-la0)*S+pad*2;
 var svg=el('svg',{viewBox:'0 0 '+W.toFixed(0)+' '+H.toFixed(0),role:'img','aria-label':'Mapa del recorrido'});box.appendChild(svg);
 var g=el('g',{},svg);
 // grid
 for(var i=0;i<=10;i++){el('line',{x1:W*i/10,y1:0,x2:W*i/10,y2:H,stroke:'rgba(244,240,232,.05)'},g);el('line',{x1:0,y1:H*i/10,x2:W,y2:H*i/10,stroke:'rgba(244,240,232,.05)'},g)}
 var pts=route.map(pr).map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ');
 el('polyline',{points:pts,fill:'none',stroke:'rgba(240,138,84,.25)','stroke-width':9,'stroke-linejoin':'round','stroke-linecap':'round'},g);
 var line=el('polyline',{points:pts,fill:'none',stroke:'#f08a54','stroke-width':3.4,'stroke-linejoin':'round','stroke-linecap':'round',class:'route'},g);
 try{var L=line.getTotalLength();line.style.setProperty('--len',L)}catch(e){line.style.setProperty('--len',4000)}
 if(det){var dp=det.map(pr).map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ');el('polyline',{points:dp,fill:'none',stroke:'#f1c9a6','stroke-width':2.6,'stroke-dasharray':'8 7','stroke-linecap':'round'},g)}
 var lab=function(p,t,dx,dy,anchor){var tx=el('text',{x:p[0]+dx,y:p[1]+dy,fill:'#F4F0E8','font-size':19,'font-family':'Montserrat,sans-serif','font-weight':600,'text-anchor':anchor||'start','paint-order':'stroke',stroke:'#0c2230','stroke-width':4},g);tx.textContent=t};
 var s=pr(P[cfg.start[0]]);if(cfg.fit==='stops'){s=[W-pad+60,H-30]}el('rect',{x:s[0]-7,y:s[1]-7,width:14,height:14,fill:'#F4F0E8',transform:'rotate(45 '+s[0]+' '+s[1]+')'},g);lab(s,cfg.fit==='stops'?'↘ desde Bariloche (≈ 18 km)':cfg.start[1],cfg.fit==='stops'?-14:14,5,cfg.fit==='stops'?'end':'start');
 cfg.stops.forEach(function(st,i){var p=pr(P[st[0]]);el('circle',{cx:p[0],cy:p[1],r:12,fill:'#f08a54',stroke:'#0c2230','stroke-width':3},g);var n=el('text',{x:p[0],y:p[1]+4,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#0c2230','font-family':'Montserrat,sans-serif'},g);n.textContent=i+1;
  var right=cfg.fit==='stops'?(P[st[0]][1]>-71.54):i%2===0;lab(p,st[1],right?16:-16,5,right?'start':'end')});
 cfg.opt.forEach(function(o){var p=pr(P[o[0]]);el('circle',{cx:p[0],cy:p[1],r:9,fill:'#0c2230',stroke:'#fff','stroke-width':3},g);lab(p,o[1],-14,5,'end')});
 var cr=el('text',{x:W-10,y:H-10,'text-anchor':'end','font-size':11,fill:'rgba(244,240,232,.45)','font-family':'Montserrat,sans-serif'},svg);cr.textContent='Esquema simplificado · Datos de ruta © colaboradores de OpenStreetMap';
 // zoom controls
 var z=document.createElement('div');z.className='mzoom';z.innerHTML='<button type="button" aria-label="Acercar">+</button><button type="button" aria-label="Alejar">−</button>';box.appendChild(z);
 var vb={x:0,y:0,w:W,h:H},zoom=1;function ap(){svg.setAttribute('viewBox',vb.x.toFixed(1)+' '+vb.y.toFixed(1)+' '+vb.w.toFixed(1)+' '+vb.h.toFixed(1))}
 function zm(f,cx,cy){var nz=Math.max(1,Math.min(8,zoom*f));f=nz/zoom;zoom=nz;var nw=vb.w/f,nh=vb.h/f;vb.x+=(vb.w-nw)*cx;vb.y+=(vb.h-nh)*cy;vb.w=nw;vb.h=nh;clamp();ap()}
 function clamp(){vb.x=Math.max(0,Math.min(W-vb.w,vb.x));vb.y=Math.max(0,Math.min(H-vb.h,vb.y))}
 z.children[0].addEventListener('click',function(){zm(1.6,.5,.5)});z.children[1].addEventListener('click',function(){zm(1/1.6,.5,.5)});
 $('.mapact',box).addEventListener('click',function(){box.classList.add('on')});
 svg.addEventListener('wheel',function(e){if(!box.classList.contains('on'))return;e.preventDefault();var r=svg.getBoundingClientRect();zm(e.deltaY<0?1.2:1/1.2,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)},{passive:false});
 var dr=null;svg.addEventListener('pointerdown',function(e){if(!box.classList.contains('on'))return;dr={x:e.clientX,y:e.clientY,vx:vb.x,vy:vb.y};svg.setPointerCapture(e.pointerId)});
 svg.addEventListener('pointermove',function(e){if(!dr)return;var r=svg.getBoundingClientRect();vb.x=dr.vx-(e.clientX-dr.x)*vb.w/r.width;vb.y=dr.vy-(e.clientY-dr.y)*vb.h/r.height;clamp();ap()});
 svg.addEventListener('pointerup',function(){dr=null});}

/* consulta */
safe(function(){var f=$('#qform');if(!f)return;
 var bubble=$('#bubble'),send=$('#send'),hint=$('#hintsend'),pill=$('#pill'),pc=$('#pcount'),prog=$$('#prog li');
 function inMsg(t){return '<div class="msg in">'+t+'<span class="mt">9:41</span></div>'}
 var GREET=inMsg('¡Hola! 👋 Somos Patagonia Experience. Contanos qué paseo te interesa.');
 function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
 function rad(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.value:''}
 function fd(v){if(!v)return '';var p=v.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
 function build(){
  var ch=$$('input[name="t"]:checked',f),names=ch.map(function(c){return c.value});
  var main=ch.filter(function(c){return ['campanario','colonia','cerveceria'].indexOf(c.dataset.k)<0});
  var aero=names.indexOf('Aeropuerto')>-1;$('#aerotype').hidden=!aero;
  var n=ch.length;pc.textContent=n+(n===1?' paseo elegido':' paseos elegidos');pill.hidden=!(n>0)||(function(){var r=$('#arma').getBoundingClientRect();return r.top<window.innerHeight*.6&&r.bottom>0})();
  if(!n){bubble._m=null;bubble._n=0;bubble.innerHTML=GREET+inMsg('Elegí uno o más paseos y los vamos sumando acá. 👇');send.classList.add('disabled');send.setAttribute('aria-disabled','true');send.href='#arma';hint.style.display='';
   prog.forEach(function(l,i){l.classList.toggle('on',i===0)});return}
  var L=['Hola! Vi la web de Patagonia Experience y quiero consultar por:'];
  ch.forEach(function(c){var t=c.value;if(c.dataset.k==='aero'){var a=rad('aero');t+=a==='llegada'?' (cuando llego)':a==='salida'?' (cuando me voy)':a==='ambos'?' (llegada y salida)':''}
   var add=['campanario','colonia','cerveceria'].indexOf(c.dataset.k)>-1;L.push((add?'   + ':'• ')+t)});
  L.push('');var nm=val('f-name'),a=fd(val('f-in')),b=fd(val('f-out')),px=rad('pax'),fr=rad('from'),al=val('f-aloj'),no=val('f-note');
  if(nm)L.push('Nombre: '+nm);if(a)L.push('Llego el: '+a);if(b)L.push('Me voy el: '+b);if(px)L.push('Pasajeros: '+px);if(fr)L.push('Viajo desde: '+fr);if(al)L.push('Alojamiento: '+al);if($('#f-help')&&$('#f-help').checked)L.push('Necesito ayuda o recomendación para hospedarme');if(no){L.push('');L.push(no)}
  var msg=L.join('\n').replace(/\n+$/,'');
  if(bubble._m!==msg){bubble._m=msg;var ix=L.indexOf(''),sv=ix<0?L:L.slice(0,ix),rs=ix<0?'':L.slice(ix+1).join('\n'),parts=sv.slice();if(rs.trim())rs.split('\n\n').forEach(function(p){if(p.trim())parts.push(p)});
   var dt=new Date(),tm=('0'+dt.getHours()).slice(-2)+':'+('0'+dt.getMinutes()).slice(-2),prev=bubble._n||0;
   bubble.innerHTML=GREET+parts.map(function(p,i){return '<div class="msg out'+(i>=prev?' new':'')+'">'+p.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'<span class="mt">'+tm+' <b class="tk">✓✓</b></span></div>'}).join('');
   bubble._n=parts.length;bubble.scrollTo({top:bubble.scrollHeight,behavior:'smooth'})}
  send.href='https://wa.me/'+PX.wa+'?text='+encodeURIComponent(msg);send.classList.remove('disabled');send.removeAttribute('aria-disabled');hint.style.display='none';
  prog.forEach(function(l,i){l.classList.toggle('on',i<=(nm||a||px?2:0)+ (nm||a||px?1:0)||i===0)});}
 f.addEventListener('input',build);f.addEventListener('change',build);window.addEventListener('scroll',build,{passive:true});build();
 f.addEventListener('submit',function(e){e.preventDefault()});},'form');
})();

;(function(){try{var v=document.querySelector('.hero-vid');if(!v)return;var go=function(){v.classList.add('on')};v.addEventListener('playing',go);if(!v.paused&&v.readyState>2)go();var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){});document.addEventListener('visibilitychange',function(){if(document.hidden)v.pause();else{var q=v.play();if(q&&q.catch)q.catch(function(){})}})}catch(e){}})();
