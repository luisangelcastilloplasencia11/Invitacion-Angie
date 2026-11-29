/* ====== CONFIGURA AQUÍ ====== */
const FECHA_EVENTO = new Date('2026-12-26T19:00:00'); // año-mes-díaTHH:MM:SS
const WHATSAPP = '982758776';                         // número con código de país
const MENSAJE = 'Hola, confirmo mi asistencia a los XV años de Angie Daniela 💖. Nombre: ';

// Fotos de "Mi historia": de pequeña a hoy (puedes poner 6 o 9, o las que quieras).
// Si una foto no existe, se muestra un marco con un corazón.
const FOTOS = [
  { src: 'img/Daniel.jpeg',  txt: 'Mis primeros días' },
  { src: 'img/Foto2.jpeg',   txt: 'Mi primer añito' },
  { src: 'img/Foto3.jpeg',   txt: 'Mis primeros pasos' },
  { src: 'img/Foto5.jpeg',   txt: 'Travesuras' },
  { src: 'img/Foto6.jpeg',   txt: 'Mi infancia' },
  { src: 'img/Foto7.jpeg',   txt: 'Creciendo' },
  { src: 'img/Foto8.jpeg',   txt: 'Mis 12 años' },
  { src: 'img/Foto9.jpeg',   txt: 'Sueños y risas' },
  { src: 'img/Foto10.jpeg',  txt: 'Hoy, mis 15' }
];
/* ============================ */

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('fecha-txt').textContent = FECHA_EVENTO.toLocaleDateString('es-PE',{day:'2-digit',month:'2-digit',year:'2-digit'}).replace(/\//g,' . ');
$('btn-wsp').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAJE)}`;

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
function tick(){
  const t = Math.max(0, FECHA_EVENTO - new Date());
  const d = Math.floor(t/864e5), h = Math.floor(t%864e5/36e5), m = Math.floor(t%36e5/6e4), s = Math.floor(t%6e4/1e3);
  $('d').textContent = d; $('h').textContent = String(h).padStart(2,'0');
  $('m').textContent = String(m).padStart(2,'0'); $('s').textContent = String(s).padStart(2,'0');
}
tick(); setInterval(tick,1000);