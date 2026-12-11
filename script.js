// =========================================================================
// Max Dezan Rossi Portfolio — Interactive touches (no heavy frameworks)
// =========================================================================

// 1. Live Brazil (UTC-3) studio clock
function updateClock() {
  const el = document.getElementById('br-clock');
  if (!el) return;
  try {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);
    el.textContent = `${formatted} BRT`;
  } catch {
    el.textContent = 'UTC-3';
  }
}
updateClock();
setInterval(updateClock, 30000);

// 2. Project filter tabs
const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('.project-card');

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;
    filterTabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');

    projectCards.forEach((card) => {
      const cats = (card.dataset.category || '').split(' ');
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

// 3. Interactive GameDex mini phone genre filter
const gdChips = document.querySelectorAll('#gd-chips .gd-chip');
const gdItems = document.querySelectorAll('#gd-list .gd-item');

gdChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const genre = chip.dataset.genre;
    gdChips.forEach((c) => c.classList.remove('is-on'));
    chip.classList.add('is-on');

    gdItems.forEach((item) => {
      if (genre === 'all' || item.dataset.genre === genre) {
        item.classList.remove('is-hidden');
      } else {
        item.classList.add('is-hidden');
      }
    });
  });
});

// 4. Playful Lola cockatiel hop & chirps
const lolaBtn = document.getElementById('lola-pet');
const lolaBubble = document.getElementById('lola-bubble');
const chirps = ['chirp!', 'piu piu!', 'fly safe ✈', 'hi from BR!'];
let chirpIdx = 0;

if (lolaBtn && lolaBubble) {
  lolaBtn.addEventListener('click', () => {
    chirpIdx = (chirpIdx + 1) % chirps.length;
    lolaBubble.textContent = chirps[chirpIdx];
    lolaBtn.classList.remove('is-flying');
    void lolaBtn.offsetWidth; // restart animation
    lolaBtn.classList.add('is-flying');
  });
}

// 5. Sketchbook Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCap = document.getElementById('lightbox-cap');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.art-print').forEach((btn) => {
  btn.addEventListener('click', () => {
    const thumb = btn.querySelector('img');
    lightboxImg.src = btn.dataset.src;
    lightboxImg.alt = (thumb && thumb.alt) || btn.dataset.caption || '';
    lightboxCap.textContent = btn.dataset.caption || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
    closeLightbox();
  }
});

// 6. Copy email with toast feedback
const toast = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

document.querySelectorAll('.copy-email-trigger').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const email = btn.dataset.email || 'maxdezanr@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(currentLang === 'pt' ? `Copiado: ${email}` : `Copied: ${email}`);
    } catch {
      showToast(email);
    }
  });
});

// 7. Bilingual EN / PT toggle (inspired by Max's own commsCardV)
const i18n = {
  en: {
    nav_work: 'Work',
    nav_sketchbook: 'Sketchbook',
    nav_about: 'About',
    nav_contact: 'Contact',
    hero_kicker: 'PORTFOLIO // 2026',
    hero_loc: 'BRAZIL · REMOTE WORLDWIDE',
    hero_h1_a: 'Art with',
    hero_h1_b: 'purpose,',
    hero_h1_c: 'design beyond',
    hero_h1_d: 'the screen.',
    hero_lead: "I'm <strong>Max Dezan Rossi</strong> — a digital illustrator, UX/UI designer, and Systems Analysis & Development student. I draw moody characters, rethink clunky interfaces in Figma, and write code so ideas don't stay stuck in mockups.",
    hero_cta_work: 'Browse selected work ↓',
    hero_cta_copy: 'Copy email',
    hero_foot_1: 'Currently: 4th sem. Systems Analysis @ ULBRA',
    hero_foot_2: 'Open to remote full-time & freelance',
    sticky_title: 'what I make:',
    sticky_1: 'UX/UI & Figma systems',
    sticky_2: '2D character & ink art',
    sticky_3: 'Web & Android prototypes',
    sticky_4: 'Game UI & small tools',
    work_heading: 'Things I designed & built',
    work_sub: 'A mix of interface redesigns, artist tools, mobile UI, CRUD web apps, and playful experiments.',
    tab_all: 'All (7)',
    tab_design: 'UX/UI & Design',
    tab_code: 'Apps & Code',
    tab_playful: 'Playful',
    p1_desc: "A full UX/UI reimagining of my university's student portal (ULBRA). Traditional academic portals bury grades, schedules, and deadlines inside maze-like legacy menus—so I redesigned the architecture into a clear, student-first dashboard with readable hierarchy, faster navigation, and modern component structure.",
    p1_h1: 'Reorganized scattered academic flows (grades, attendance, timetable) into one scannable hub',
    p1_h2: 'Built interactively in Figma Make to validate layout states and everyday student tasks',
    p1_cta: 'Open Figma Prototype ↗',
    p2_desc: 'Interactive commission storefront & request form I designed and coded for my illustration alias (skyartsies). Clients pick commission tiers, toggle extra characters (auto-calculating +50% pricing), switch PT/EN on the fly, and submit orders straight to email via SMTP. Also built in a Docker Compose version.',
    p3_desc: 'Native Android app built with Kotlin and Jetpack Compose, focused squarely on mobile UI craft and type-safe navigation flows. Features a game catalog with cover art loaded via Coil, instant genre filtering (RPG, Metroidvania, Action, Adventure), and immersive detail views styled in a custom "Neon Slate" Material 3 theme.',
    p4_desc: 'Clean book catalog web application built with Angular Standalone Components, TypeScript, and a simulated JSON Server REST API. Designed with calm form hierarchy, physical/digital format toggles, validation states, and expandable catalog cards for creating, reading, editing, and deleting entries.',
    p5_desc: 'A quirky little web app that turns any uploaded photo into a transparent 512×512 animated WhatsApp sticker (.webp) of Lola the cockatiel flying through passing clouds with your photo riding on her back—keeping original image quality untouched with zero white borders.',
    p6_desc: 'Volunteer UX/UI role (June–Dec 2026) testing and evaluating interfaces for a nutrition application—identifying friction points in daily user flows and proposing clearer visual patterns in Figma.',
    p7_desc: 'Multi-store price tracking & comparison software (Mercado Livre, Amazon, Magalu) built in Python with Hexagonal Architecture (Ports & Adapters), SQLite storage, and a clean comparison dashboard.',
    btn_live: 'Live Site ↗',
    art_heading: 'Selected illustrations',
    art_sub: 'Hand-drawn digital pieces from my illustration alias <strong>@skyartsies</strong> — click any print to inspect full size.',
    art_carrd: 'Full Gallery (Carrd) ↗',
    about_heading: 'A little about me',
    about_p1: 'I sit comfortably in the overlap between <strong>sketchbook and code editor</strong>. I started out drawing digital illustrations and designing custom physical/photo products for real customers, and fell in love with UX/UI and software architecture along the way.',
    about_p2: "Right now I'm in my 4th semester of <strong>Systems Analysis and Development at ULBRA</strong> (2025–2028) in Southern Brazil. Because I understand how components, APIs, and game/mobile layouts actually get built, I design Figma files that developers enjoy receiving—and I bring an illustrator's eye for mood, hierarchy, and personality.",
    exp_1: 'Testing and evaluating user interfaces for a nutrition application.',
    exp_2_title: 'Custom Photo & Product Design — Retail Studio',
    exp_2: 'Client service, personalized physical product design, photo editing & print preparation.',
    exp_3_title: 'Systems Analysis & Development — ULBRA',
    exp_3: '4th semester · Software architecture, front-end/back-end, databases & UX.',
    tools_heading: 'Studio Inventory',
    tg_1: 'DESIGN & ILLUSTRATION',
    tg_2: 'CODE & PROTOTYPING',
    tg_3: 'LANGUAGES & TIME ZONE',
    lang_pt: 'Portuguese (Native)',
    lang_en: 'English (Advanced)',
    lang_jp: 'Japanese (Basic)',
    contact_tag: 'SAY HELLO',
    contact_heading: 'Looking for a designer or illustrator who speaks code?',
    contact_text: "I'm open to remote full-time roles, junior/mid opportunities, and freelance contracts across UX/UI, graphic design, 2D illustration, and game UI—anywhere in the world.",
    btn_copy_addr: 'Copy address',
    footer_colophon: 'Hand-built HTML/CSS/JS · Hosted on GitHub Pages · Zero cookie-cutter templates'
  },
  pt: {
    nav_work: 'Projetos',
    nav_sketchbook: 'Ilustrações',
    nav_about: 'Sobre',
    nav_contact: 'Contato',
    hero_kicker: 'PORTFÓLIO // 2026',
    hero_loc: 'BRASIL · REMOTO GLOBAL',
    hero_h1_a: 'Arte com',
    hero_h1_b: 'propósito,',
    hero_h1_c: 'design além',
    hero_h1_d: 'das telas.',
    hero_lead: 'Sou <strong>Max Dezan Rossi</strong> — ilustrador digital, designer UX/UI e estudante de Análise e Desenvolvimento de Sistemas. Desenho personagens expressivos, repenso interfaces confusas no Figma e programo para tirar ideias do papel.',
    hero_cta_work: 'Ver projetos selecionados ↓',
    hero_cta_copy: 'Copiar e-mail',
    hero_foot_1: 'Atualmente: 4º sem. Análise e Dev. de Sistemas @ ULBRA',
    hero_foot_2: 'Aberto para remoto CLT/PJ e freelas',
    sticky_title: 'o que eu faço:',
    sticky_1: 'UX/UI e Design Systems no Figma',
    sticky_2: 'Ilustração 2D e arte autoral',
    sticky_3: 'Protótipos Web e Android',
    sticky_4: 'UI de jogos e ferramentas criativas',
    work_heading: 'Coisas que desenhei e construí',
    work_sub: 'Uma mistura de redesigns de interface, ferramentas para artistas, UI mobile, apps CRUD e experimentos criativos.',
    tab_all: 'Todos (7)',
    tab_design: 'UX/UI & Design',
    tab_code: 'Apps & Código',
    tab_playful: 'Criativos',
    p1_desc: 'Redesign completo de UX/UI da plataforma acadêmica da minha universidade (ULBRA). Portais universitários costumam esconder notas, horários e prazos em menus confusos — reorganizei a experiência em um painel claro, direto ao ponto e focado no dia a dia do estudante.',
    p1_h1: 'Reorganização de fluxos dispersos (notas, frequência, grade) em um hub legível',
    p1_h2: 'Prototipado de forma interativa no Figma Make para validar estados e hierarquia',
    p1_cta: 'Abrir Protótipo no Figma ↗',
    p2_desc: 'Card e formulário interativo de comissões artísticas que criei para minha persona de ilustração (skyartsies). Clientes escolhem tipos de arte, adicionam personagens extras (cálculo automático de +50%), alternam PT/EN e enviam pedidos por e-mail via SMTP. Também possui versão em Docker Compose.',
    p3_desc: 'Aplicativo Android nativo em Kotlin e Jetpack Compose focado em UI mobile moderna e navegação tipada. Conta com catálogo de jogos com capas carregadas via Coil, filtros instantâneos por gênero (RPG, Metroidvania, Ação) e tela de detalhes em paleta escura customizada ("Neon Slate" / Material 3).',
    p4_desc: 'Aplicação web CRUD para gerenciamento de livros feita com Angular Standalone Components, TypeScript e API simulada em JSON Server. Construída com hierarquia de formulário limpa, alternância Físico/Digital, validações e listagem expansível.',
    p5_desc: 'Aplicação web divertida que transforma qualquer foto enviada em uma figurinha animada transparente (512×512 .webp) para WhatsApp, com a calopsita Lola voando entre nuvens levando a foto escolhida nas costas — sem bordas brancas.',
    p6_desc: 'Atuação voluntária em UX/UI (junho–dezembro 2026) testando e avaliando interfaces de um aplicativo de nutrição — mapeando atritos em fluxos diários e propondo melhorias visuais no Figma.',
    p7_desc: 'Software de rastreamento e comparação de preços entre marketplaces (Mercado Livre, Amazon, Magalu) feito em Python com Arquitetura Hexagonal (Ports & Adapters), SQLite e dashboard web.',
    btn_live: 'Ver online ↗',
    art_heading: 'Ilustrações selecionadas',
    art_sub: 'Artes digitais feitas à mão sob o perfil <strong>@skyartsies</strong> — clique em qualquer gravura para ver em tamanho maior.',
    art_carrd: 'Galeria Completa (Carrd) ↗',
    about_heading: 'Um pouco sobre mim',
    about_p1: 'Eu transito entre o <strong>sketchbook e o editor de código</strong>. Comecei desenhando ilustrações digitais e produzindo designs de produtos físicos personalizados para clientes reais, e no caminho me apaixonei por UX/UI e arquitetura de software.',
    about_p2: 'Hoje estou no 4º semestre de <strong>Análise e Desenvolvimento de Sistemas na ULBRA</strong> (2025–2028). Por entender como componentes, APIs e interfaces mobile/web funcionam na prática, entrego arquivos no Figma fáceis de implementar — com o olhar de ilustrador para atmosfera e clareza.',
    exp_1: 'Testes e avaliação de interfaces de um aplicativo de nutrição.',
    exp_2_title: 'Design de Produtos Fotográficos — Comércio',
    exp_2: 'Atendimento ao cliente, design de produtos personalizados, edição e revelação fotográfica.',
    exp_3_title: 'Análise e Desenvolvimento de Sistemas — ULBRA',
    exp_3: '4º semestre · Arquitetura de software, front/back-end, bancos de dados e UX.',
    tools_heading: 'Inventário de Estúdio',
    tg_1: 'DESIGN & ILUSTRAÇÃO',
    tg_2: 'CÓDIGO & PROTOTIPAGEM',
    tg_3: 'IDIOMAS & FUSO',
    lang_pt: 'Português (Nativo)',
    lang_en: 'Inglês (Avançado)',
    lang_jp: 'Japonês (Básico)',
    contact_tag: 'VAMOS CONVERSAR',
    contact_heading: 'Procurando um designer ou ilustrador que também entende de código?',
    contact_text: 'Estou aberto a vagas remotas, oportunidades júnior/pleno e projetos freelance em UX/UI, graphic design, ilustração 2D e UI de jogos — para equipes do mundo todo.',
    btn_copy_addr: 'Copiar e-mail',
    footer_colophon: 'Feito à mão em HTML/CSS/JS · Pronto para GitHub Pages · Sem templates genéricos'
  }
};

let currentLang = 'en';
const langBtn = document.getElementById('lang-toggle');

if (langBtn) {
  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'pt' : 'en';
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';
    langBtn.textContent = currentLang === 'en' ? 'PT' : 'EN';
    const dict = i18n[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
  });
}
