/* ====== CONFIGURA AQUÍ ====== */
const FECHA_EVENTO = new Date('2026-12-12T19:00:00'); // año-mes-díaTHH:MM:SS
const WHATSAPP = '51999999999';                         // número con código de país
const MENSAJE = 'Hola, confirmo mi asistencia a los XV años de Angie Daniel 💖. Nombre: ';
/* ============================ */

const $ = id => document.getElementById(id);

$('fecha-txt').textContent = FECHA_EVENTO.toLocaleDateString('es-PE',{day:'2-digit',month:'2-digit',year:'2-digit'}).replace(/\//g,' . ');
$('btn-wsp').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAJE)}`;

// Sobre
const env = $('envelope'), overlay = $('sobre-overlay'), audio = $('audio'), btnMusica = $('musica');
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

function abrir(){
  if(abierto) return; abierto = true;
  env.classList.add('abierto');
  setTimeout(()=>{ overlay.classList.add('fuera'); document.body.classList.remove('bloqueado'); document.body.classList.add('entrado'); iniciarPetalos(); },2600);
  audio.play().then(()=>btnMusica.classList.add('on')).catch(()=>{});
}
env.addEventListener('click',abrir);
env.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' ') abrir(); });

// Música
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

// Pétalos
function iniciarPetalos(){
  const cont = $('petalos');
  setInterval(()=>{
    const p = document.createElement('span');
    p.className = 'petalo';
    p.style.left = Math.random()*100+'vw';
    p.style.setProperty('--dx',(Math.random()*160-80)+'px');
    p.style.animationDuration = (7+Math.random()*7)+'s';
    cont.appendChild(p);
    setTimeout(()=>p.remove(),14500);
  },700);
}

// Aparición al hacer scroll
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target);} });
},{threshold:.2});
document.querySelectorAll('.rev').forEach((el,i)=>{
  if(el.classList.contains('foto')) el.style.transitionDelay=(i%3)*.2+'s';
  io.observe(el);
});

// Parallax suave
addEventListener('scroll',()=>{
  document.querySelectorAll('.hero-bg img').forEach(img=>{
    const r = img.parentElement.getBoundingClientRect();
    if(r.bottom>0 && r.top<innerHeight) img.style.translate = `0 ${r.top*-.12}px`;
  });
},{passive:true});

// Cuenta regresiva
function tick(){
  const t = Math.max(0, FECHA_EVENTO - new Date());
  const d = Math.floor(t/864e5), h = Math.floor(t%864e5/36e5), m = Math.floor(t%36e5/6e4), s = Math.floor(t%6e4/1e3);
  $('d').textContent = d; $('h').textContent = String(h).padStart(2,'0');
  $('m').textContent = String(m).padStart(2,'0'); $('s').textContent = String(s).padStart(2,'0');
}
tick(); setInterval(tick,1000);