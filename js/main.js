// Menú móvil
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

// Escritura animada
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

(async () => {
  const el = document.getElementById('typed');
  const words = ['Desarrollador web', 'Frontend · Backend', 'Estudiante de DAW'];
  if (reduce) { el.textContent = words[0]; return; }
  for (let i = 0; ; i = (i + 1) % words.length) {
    for (const c of words[i]) { el.textContent += c; await sleep(70); }
    await sleep(1600);
    while (el.textContent) { el.textContent = el.textContent.slice(0, -1); await sleep(35); }
    await sleep(300);
  }
})();

// Terminal simulado
const term = document.getElementById('term');
const lines = [
  ['$ whoami', 'andres'],
  ['$ cat about.txt', 'Estudiante de DAW. Me gusta aprender\ny construir cosas que funcionan.'],
  ['$ ls skills/', 'html/  css/  java/  python/  sql/  oracle/  docker/  linux/  git/'],
  ['$ echo $CURRENT_GOAL', 'Unas prácticas o un puesto junior en desarrollo web.'],
];
let run = 0;
async function playTerm() {
  const id = ++run;
  term.textContent = '';
  for (const [cmd, out] of lines) {
    for (const c of cmd) { if (id !== run) return; term.textContent += c; await sleep(reduce ? 0 : 45); }
    term.textContent += '\n' + out + '\n\n';
    await sleep(reduce ? 0 : 500);
  }
}
document.getElementById('replay').addEventListener('click', playTerm);
new IntersectionObserver((en, ob) => { if (en[0].isIntersecting) { playTerm(); ob.disconnect(); } }, { threshold: .4 }).observe(term);

// Aparición al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('section h2, .card, .log li, .skills>div').forEach(el => { el.classList.add('reveal'); io.observe(el); });
