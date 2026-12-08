/* ====== CONFIGURA AQUÍ ====== */
const FECHA_EVENTO = new Date('2026-12-26T19:00:00'); // año-mes-díaTHH:MM:SS


// Fotos de "Mi historia": de pequeña a hoy (puedes poner 6 o 9, o las que quieras).
// Si una foto no existe, se muestra un marco con un corazón.
const FOTOS = [
  { src: 'img/Foto1.jpeg',  txt: 'Mi llegada, el primer capítulo' },
  { src: 'img/Foto2.jpeg',   txt: 'Mi primera sonrisa' },
  { src: 'img/Foto3.jpeg',   txt: 'Mirando el mundo con ojos curiosos' },
  { src: 'img/Foto4.jpeg',   txt: 'Pequeña y coqueta' },
  { src: 'img/Foto5.jpeg',   txt: 'Mi imaginación no tenía límites' },
  { src: 'img/Foto6.jpeg',   txt: 'Lista para cada nuevo día' },
  { src: 'img/Foto7.jpeg',   txt: 'Aventuras y atardeceres' },
  { src: 'img/Foto8.jpeg',  txt: 'Soñando en grande' },
  { src: 'img/Foto9.jpeg',  txt: 'Ya casi quinceañera' }
];
/* ============================ */

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('fecha-txt').textContent = FECHA_EVENTO.toLocaleDateString('es-PE',{day:'2-digit',month:'2-digit',year:'2-digit'}).replace(/\//g,' . ');
$('btn-wsp').href = `https://docs.google.com/forms/d/e/1FAIpQLSfo4kXDSa1ZpSli-zpXXvqPy1USB5WiHKL_ThcjYeehlaetkg/viewform?usp=dialog`;

/* ===== HERO REDISEÑADO: pega esto en js/script.js, justo debajo de la línea de $('btn-wsp').href ===== */
$('hero-fecha').textContent = FECHA_EVENTO
  .toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric'})
  .replace(/ de /g,' · ');

const dest = $('destellos');
for(let i=0;i<16;i++){
  const s = document.createElement('i');
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--t:${6+Math.random()*9}px;animation-delay:${Math.random()*4}s;animation-duration:${3+Math.random()*3}s`;
  dest.appendChild(s);
}

// Ornamentos florales (SVG reutilizable definido en index.html)
document.querySelectorAll('.flor').forEach(f=>{
  f.innerHTML = '<svg viewBox="0 0 220 220" aria-hidden="true"><use href="#orn"/></svg>';
});

// ---------- Sobre ----------
const env = $('envelope'), overlay = $('sobre-overlay'), escena = document.querySelector('.sobre-escena');
const audio = $('audio'), btnMusica = $('musica');
let abierto = false;

audio.addEventListener('canplay',()=>{
  btnMusica.disabled = false;
  btnMusica.setAttribute('aria-label','Reproducir música');
  btnMusica.title = 'Reproducir música';
});
audio.addEventListener('error',()=>{
  btnMusica.disabled = true;
  btnMusica.classList.remove('on');
  btnMusica.setAttribute('aria-label','Música no disponible: revisa audio/cancion.mp3');
  btnMusica.title = 'No se encontró audio/cancion.mp3';
});

function chispas(){
  const cont = $('chispas');
  for(let i=0;i<22;i++){
    const s = document.createElement('i');
    const ang = Math.random()*Math.PI*2, dist = 70+Math.random()*130;
    s.style.setProperty('--x', Math.cos(ang)*dist+'px');
    s.style.setProperty('--y', Math.sin(ang)*dist-30+'px');
    s.style.setProperty('--t', (6+Math.random()*10)+'px');
    s.style.animationDelay = (Math.random()*.35)+'s';
    cont.appendChild(s);
    setTimeout(()=>s.remove(),2200);
  }
}

function abrir(){
  if(abierto) return; abierto = true;
  env.classList.add('abierto');
  escena.classList.add('abierto');
  env.removeAttribute('tabindex');
  audio.play().then(()=>btnMusica.classList.add('on')).catch(()=>{});
  if(!reduce) setTimeout(chispas,150);
  // la solapa se abre, la carta sale en etapas (≈3.3 s) → el sobre se acerca y se disuelve revelando la invitación
  setTimeout(()=>{
    overlay.classList.add('fuera');
    document.body.classList.remove('bloqueado');
    setTimeout(()=>{ document.body.classList.add('entrado'); iniciarPetalos(); },500);
  },3800);
}
env.addEventListener('click',abrir);
env.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); abrir(); } });

// ---------- Música ----------
btnMusica.addEventListener('click',async()=>{
  if(audio.paused){
    try {
      await audio.play();
      btnMusica.classList.add('on');
      btnMusica.setAttribute('aria-label','Pausar música');
    } catch {
      btnMusica.classList.remove('on');
      btnMusica.title = 'No se pudo reproducir la música. Revisa audio/cancion.mp3';
    }
  } else {
    audio.pause();
    btnMusica.classList.remove('on');
    btnMusica.setAttribute('aria-label','Reproducir música');
  }
});

// ---------- Pétalos ----------
function iniciarPetalos(){
  if(reduce) return;
  const cont = $('petalos');
  setInterval(()=>{
    if(document.hidden) return;
    const p = document.createElement('span');
    p.className = 'petalo';
    p.style.left = Math.random()*100+'vw';
    p.style.setProperty('--dx',(Math.random()*200-100)+'px');
    p.style.setProperty('--w',(8+Math.random()*9)+'px');
    const dur = 8+Math.random()*8;
    p.style.animationDuration = dur+'s';
    cont.appendChild(p);
    setTimeout(()=>p.remove(),dur*1000+300);
  },800);
}

// ---------- Galería "Mi historia" ----------
const ROT = [-4,3,-2,4,-3,2,-4,3,-2];
const galeria = $('galeria');
const visibles = []; // índices de fotos que sí cargaron

FOTOS.forEach((f,i)=>{
  const fig = document.createElement('figure');
  fig.className = 'polaroid rev';
  fig.style.setProperty('--rot', (ROT[i%ROT.length])+'deg');
  fig.style.setProperty('--x', (i%2===0?-40:40)+'px');
  fig.dataset.i = i;
  const marco = document.createElement('div'); marco.className = 'marco';
  const img = new Image(); img.alt = f.txt; img.loading = 'lazy'; img.decoding = 'async';
  img.onerror = ()=>{ img.remove(); fig.classList.add('vacia'); };
  img.src = f.src;
  marco.appendChild(img);
  const cap = document.createElement('figcaption'); cap.textContent = f.txt;
  fig.append(marco,cap);
  galeria.appendChild(fig);
});

// ---------- Visor de fotos ----------
const visor = $('visor'), vImg = visor.querySelector('img'), vCap = visor.querySelector('figcaption');
let actual = 0;
function lista(){ return [...galeria.querySelectorAll('.polaroid:not(.vacia)')].map(f=>+f.dataset.i); }
function mostrar(i,anim){
  const l = lista(); if(!l.length) return;
  actual = l[(l.indexOf(i)+l.length)%l.length] ?? l[0];
  const poner = ()=>{ vImg.src = FOTOS[actual].src; vImg.alt = FOTOS[actual].txt; vCap.textContent = FOTOS[actual].txt; vImg.classList.remove('cambia'); };
  if(anim){ vImg.classList.add('cambia'); setTimeout(poner,250); } else poner();
}
function paso(d){
  const l = lista(); const k = l.indexOf(actual);
  mostrar(l[(k+d+l.length)%l.length],true);
}
function abrirVisor(i){
  mostrar(i,false);
  visor.classList.add('abierto'); visor.setAttribute('aria-hidden','false');
  document.body.classList.add('bloqueado');
}
function cerrarVisor(){
  visor.classList.remove('abierto'); visor.setAttribute('aria-hidden','true');
  document.body.classList.remove('bloqueado');
}
galeria.addEventListener('click',e=>{
  const fig = e.target.closest('.polaroid');
  if(fig && !fig.classList.contains('vacia')) abrirVisor(+fig.dataset.i);
});
visor.querySelector('.v-cerrar').addEventListener('click',cerrarVisor);
visor.querySelector('.v-prev').addEventListener('click',()=>paso(-1));
visor.querySelector('.v-next').addEventListener('click',()=>paso(1));
visor.addEventListener('click',e=>{ if(e.target===visor) cerrarVisor(); });
addEventListener('keydown',e=>{
  if(!visor.classList.contains('abierto')) return;
  if(e.key==='Escape') cerrarVisor();
  if(e.key==='ArrowLeft') paso(-1);
  if(e.key==='ArrowRight') paso(1);
});
let tx = null;
visor.addEventListener('touchstart',e=>{ tx = e.touches[0].clientX; },{passive:true});
visor.addEventListener('touchend',e=>{
  if(tx===null) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if(Math.abs(dx)>50) paso(dx<0?1:-1);
},{passive:true});

// ---------- Aparición al hacer scroll ----------
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(!e.isIntersecting) return;
    e.target.classList.add('visible');
    if(e.target.classList.contains('polaroid')){
      // tras la entrada, quita el retraso para que el hover responda al instante
      setTimeout(()=>{ e.target.style.transitionDelay='0s'; },2200);
    }
    io.unobserve(e.target);
  });
},{threshold:.15});
document.querySelectorAll('.rev').forEach(el=>{
  if(el.classList.contains('polaroid')){
    const i = +el.dataset.i;
    el.style.transitionDelay = (i%3)*.18+'s';
  }
  io.observe(el);
});

// Las secciones activan sus adornos florales al entrar
const ioSec = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('en-vista'); ioSec.unobserve(e.target); } });
},{threshold:.08});
document.querySelectorAll('.sec').forEach(s=>ioSec.observe(s));

// ---------- Parallax suave ----------
addEventListener('scroll',()=>{
  document.querySelectorAll('.hero-bg img').forEach(img=>{
    const r = img.parentElement.getBoundingClientRect();
    if(r.bottom>0 && r.top<innerHeight) img.style.translate = `0 ${r.top*-.12}px`;
  });
},{passive:true});

// ---------- Cuenta regresiva ----------
/* ===== CONTADOR REDISEÑADO =====
   En js/script.js BORRA el bloque "Cuenta regresiva" completo (function tick … hasta tick(); setInterval(tick,1000);)
   y pega esto en su lugar. (Deja la línea de $('fecha-txt') de arriba tal como está.) */
const f2 = n => String(n).padStart(2,'0');
const F = FECHA_EVENTO, L = o => F.toLocaleDateString('es-PE',o);

$('c-sem').textContent = L({weekday:'long'});
$('c-dia').textContent = F.getDate();
$('c-mes').textContent = L({month:'long'});
$('c-ano').textContent = F.getFullYear();
$('c-hora').textContent = `${F.getHours()%12||12}:${f2(F.getMinutes())} ${F.getHours()>=12?'PM':'AM'}`;

const C = 289; let vista = false;
function num(id,v){
  const e = $(id);
  if(e.textContent !== v){ e.textContent = v; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
}
function aro(id,f){
  const e = $(id), off = C*(1-(vista?f:0)), prev = +e.dataset.o || C;
  e.style.transition = (vista && off>prev) ? 'none' : '';   // al reiniciar el anillo no gira hacia atrás
  e.dataset.o = off; e.style.strokeDashoffset = off;
}
function tick(){
  const t = Math.max(0, F - new Date());
  const d = Math.floor(t/864e5), h = Math.floor(t%864e5/36e5), m = Math.floor(t%36e5/6e4), s = Math.floor(t%6e4/1e3);
  num('d',String(d)); num('h',f2(h)); num('m',f2(m)); num('s',f2(s));
  aro('r-d',Math.min(d/30,1)); aro('r-h',h/24); aro('r-m',m/60); aro('r-s',s/60);
}
// los anillos se dibujan cuando la tarjeta aparece en pantalla
new IntersectionObserver(([e],o)=>{ if(e.isIntersecting){ vista = true; tick(); o.disconnect(); } },{threshold:.4})
  .observe(document.querySelector('.cuenta .caja'));
tick(); setInterval(tick,1000);