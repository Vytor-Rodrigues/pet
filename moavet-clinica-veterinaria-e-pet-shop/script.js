/* Moavet Clínica Veterinária e Pet Shop — comportamento da página (modelo para clínicas veterinárias e pet shops) */
const LOJA = {
  whatsapp: '5551985134648',
  telefone: '+5551985134648',
  mapa: "R. Dr. Alberto Albertini, 265 - Porto Alegre - RS, 91060-280",
  horario: [],
};
const AREAS = {"clinica": "Clínica", "especialidades": "Especialidades", "cirurgia": "Exames e cirurgias", "estetica": "Banho e tosa"};
const SERVICOS = [
  { id: "consulta", nome: "Consultas", area: "clinica", destaque: true, desc: "Avaliação clínica completa de cães e gatos, com tudo explicado para o tutor.", img: "https://images.pexels.com/photos/19186571/pexels-photo-19186571.jpeg", alt: "Atendimento veterinário a um pet" },
  { id: "vacinas", nome: "Vacinas", area: "clinica", destaque: true, desc: "Vacinas para cães e gatos, com a carteirinha sempre em dia.", img: "https://images.pexels.com/photos/11132542/pexels-photo-11132542.jpeg", alt: "Atendimento veterinário a um pet" },
  { id: "exames", nome: "Exames", area: "cirurgia", destaque: true, desc: "Exames para um diagnóstico preciso e um tratamento certeiro.", img: "https://images.pexels.com/photos/7135875/pexels-photo-7135875.jpeg", alt: "Atendimento veterinário a um pet" },
  { id: "cirurgias", nome: "Cirurgias", area: "cirurgia", desc: "Procedimentos cirúrgicos com acompanhamento da equipe.", img: "https://images.pexels.com/photos/32160807/pexels-photo-32160807.jpeg", alt: "Atendimento veterinário a um pet" },
  { id: "especialidades", nome: "Especialidades", area: "especialidades", desc: "Atendimento especializado para cuidar da saúde do seu pet.", img: "https://images.pexels.com/photos/34793803/pexels-photo-34793803.jpeg", alt: "Atendimento veterinário a um pet" },
  { id: "banho-tosa", nome: "Banho e tosa", area: "estetica", desc: "Banho caprichado e tosa para cães e gatos.", img: "https://images.pexels.com/photos/17136427/pexels-photo-17136427.jpeg", alt: "Banho e tosa de um pet" },
  { id: "checkup", nome: "Check-up preventivo", area: "especialidades", desc: "Avaliação preventiva para acompanhar a saúde do seu pet de perto.", img: "https://images.pexels.com/photos/34793801/pexels-photo-34793801.jpeg", alt: "Atendimento veterinário a um pet" },
  { id: "gatos", nome: "Atendimento felino", area: "clinica", desc: "Cuidado calmo e cuidadoso com os gatos.", img: "https://images.pexels.com/photos/16993540/pexels-photo-16993540.jpeg", alt: "Gato olhando para a câmera" },
  { id: "antipulgas", nome: "Antipulgas e vermífugo", area: "clinica", desc: "Proteção contra pulgas, carrapatos e vermes o ano todo.", img: "https://images.pexels.com/photos/16196768/pexels-photo-16196768.jpeg", alt: "Atendimento veterinário a um pet" }
];
const temWhats = Boolean(LOJA.whatsapp);
const linkContato = (msg) => temWhats
  ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`
  : LOJA.telefone ? `tel:${LOJA.telefone}` : '#contato';
const alvoLink = temWhats ? ' target="_blank" rel="noopener"' : '';
const acaoAgendar = temWhats ? 'Agendar no WhatsApp' : LOJA.telefone ? 'Ligar e agendar' : 'Agendar na clínica';

/* ---------- Cards ---------- */
const urlFoto = (s, w) => `${s.img}?auto=compress&cs=tinysrgb&w=${w}`;
const msgServico = (s) => `Olá! Gostaria de agendar ${s.nome.toLowerCase()} na loja.`;

function cardDestaque(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span></header>
      <img src="${urlFoto(s, 600)}" alt="${s.alt}" loading="lazy">
      <footer><span class="ref">${AREAS[s.area]}</span>
        <a class="mini" href="${linkContato(msgServico(s))}"${alvoLink}>Agendar ↗</a></footer>
    </article>`;
}

function cardGrade(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span><span class="ref">${AREAS[s.area]}</span></header>
      <img src="${urlFoto(s, 800)}" alt="${s.alt}" loading="lazy">
      <p class="desc">${s.desc}</p>
      <a class="zap" href="${linkContato(msgServico(s))}"${alvoLink}>
        ${acaoAgendar} <span aria-hidden="true">↗</span>
      </a>
    </article>`;
}

document.getElementById('destaques')
  .insertAdjacentHTML('afterbegin', SERVICOS.filter((s) => s.destaque).slice(0, 3).map(cardDestaque).join(''));

/* ---------- Grade de serviços ---------- */
const grade = document.getElementById('grade');
let filtroAtual = 'todos';

function renderGrade() {
  const lista = SERVICOS.filter((s) => filtroAtual === 'todos' || s.area === filtroAtual);
  grade.innerHTML = lista.map(cardGrade).join('');
}

function aplicarFiltro(f) {
  filtroAtual = f;
  document.querySelectorAll('[data-filtro]').forEach((b) =>
    b.setAttribute('aria-selected', b.dataset.filtro === f));
  renderGrade();
}

document.querySelectorAll('[data-filtro]').forEach((b) =>
  b.addEventListener('click', () => aplicarFiltro(b.dataset.filtro)));
document.querySelectorAll('[data-filtro-link]').forEach((a) =>
  a.addEventListener('click', () => aplicarFiltro(a.dataset.filtroLink)));

/* ---------- Links de contato e mapa ---------- */
document.querySelectorAll('[data-contato]').forEach((a) => {
  a.href = linkContato(a.dataset.contato);
  if (temWhats) { a.target = '_blank'; a.rel = 'noopener'; }
});
if (temWhats) {
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Fale no WhatsApp'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Agendar no WhatsApp'; });
} else if (LOJA.telefone) {
  // sem WhatsApp: os botões ligam, então o ícone do topo vira um telefone
  document.querySelectorAll('.btn-whats svg').forEach((svg) => {
    svg.innerHTML = '<path d="M6.6 3.5 9 3a1 1 0 0 1 1.1.6l1.2 2.8a1 1 0 0 1-.3 1.2L9.5 8.8a11 11 0 0 0 5.7 5.7l1.2-1.5a1 1 0 0 1 1.2-.3l2.8 1.2a1 1 0 0 1 .6 1.1l-.5 2.4a1.5 1.5 0 0 1-1.5 1.2C10.6 18.6 5.4 13.4 5.4 5a1.5 1.5 0 0 1 1.2-1.5z"/>';
  });
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Ligar para a clínica'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Ligar e agendar'; });
}
const comoChegar = document.getElementById('como-chegar');
if (LOJA.mapa) {
  comoChegar.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.mapa)}`;
  const mapa = document.querySelector('.mapa');
  mapa.querySelector('iframe').src = `https://www.google.com/maps?q=${encodeURIComponent(LOJA.mapa)}&output=embed`;
  mapa.hidden = false;
} else {
  comoChegar.hidden = true;
}

/* ---------- Aberta agora? (no horário de Porto Alegre) ---------- */
const fmtHora = (h) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return mm ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh}h`;
};

// Devolve { aberta, texto } para um dia da semana (0 = domingo) e uma hora decimal.
function calcularStatus(dia, agora) {
  const hoje = LOJA.horario[dia] || [];
  const periodo = hoje.find(([abre, fecha]) => agora >= abre && agora < fecha);
  if (periodo) return { aberta: true, texto: `Aberta agora · até as ${fmtHora(periodo[1])}` };

  // ainda abre hoje? (antes de abrir ou na pausa do almoço)
  const proximoHoje = hoje.find(([abre]) => abre > agora);
  if (proximoHoje) {
    const jaAbriu = hoje.some(([abre]) => abre <= agora);
    return {
      aberta: false,
      texto: jaAbriu
        ? `Pausa para almoço · reabre às ${fmtHora(proximoHoje[0])}`
        : `Fechada · abre hoje às ${fmtHora(proximoHoje[0])}`,
    };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const periodos = LOJA.horario[d];
    if (!periodos || !periodos.length) continue;
    const quando = i === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d];
    return { aberta: false, texto: `Fechada · abre ${quando} às ${fmtHora(periodos[0][0])}` };
  }
  return { aberta: false, texto: 'Fechada' };
}

// atualiza todos os selos de status (o do topo e o do contato)
function statusLoja() {
  const selos = document.querySelectorAll('[data-aberto]');
  if (!LOJA.horario.length) { document.querySelectorAll('[data-status]').forEach((el) => { el.hidden = true; }); return; }
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const pega = (t) => partes.find((p) => p.type === t).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(pega('weekday'));
  const agora = Number(pega('hour')) + Number(pega('minute')) / 60;
  const { aberta, texto } = calcularStatus(dia, agora);
  selos.forEach((el) => { el.classList.toggle('aberta', aberta); el.textContent = texto; });
}
statusLoja();
setInterval(statusLoja, 60000);

/* ---------- Cabeçalho: fundo ao rolar + item ativo ---------- */
const topo = document.getElementById('topo');
const onScroll = () => topo.classList.toggle('rolado', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const linksMenu = [...document.querySelectorAll('.menu a')];
const secoes = linksMenu.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const obsMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    linksMenu.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${en.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => obsMenu.observe(s));

/* ---------- Menu no celular ---------- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const aberto = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', !aberto);
  toggle.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('aberto', !aberto);
});
menu.addEventListener('click', (e) => {
  if (e.target.matches('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    menu.classList.remove('aberto');
  }
});

/* ---------- Parallax leve na foto do topo ---------- */
const fotoHero = document.querySelector('.hero-foto');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
let agendado = false;
function parallax() {
  agendado = false;
  if (semMovimento.matches) return;
  const y = Math.min(window.scrollY, 900);
  fotoHero.style.setProperty('--parallax', `${(y * 0.12).toFixed(1)}px`);
}
window.addEventListener('scroll', () => {
  if (!agendado) { agendado = true; requestAnimationFrame(parallax); }
}, { passive: true });

/* ---------- Revelar ao rolar ---------- */
const obsReveal = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('visto'); obsReveal.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => obsReveal.observe(el));

/* ---------- Início ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
renderGrade();
