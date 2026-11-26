const styleUrl = new URL('../styles/floresca.css', import.meta.url).href;

if (!Array.from(document.querySelectorAll('link[rel=stylesheet]')).some((link) => link.href === styleUrl)) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = styleUrl;
  document.head.append(stylesheet);
}

const bouquets = [
  { key: 'coral', name: 'Sol de Beja', description: 'Tons de damasco e coral para oferecer um pouco de sol.', palette: ['#df6654', '#ffba88', '#f69872', '#ffe2a5'] },
  { key: 'lilac', name: 'Pátio Secreto', description: 'Lilás e rosa antigo, com a delicadeza de um jardim escondido.', palette: ['#905a89', '#d4a8d0', '#bc7aab', '#f3d9e7'] },
  { key: 'cream', name: 'Manhã Serena', description: 'Creme, amarelo suave e verde para celebrar os pequenos gestos.', palette: ['#c79255', '#f9df9d', '#f1c178', '#fff4cc'] }
];

const arrangement = [
  { x: 28, y: 37, size: 26, turn: -22, stem: 29, stemTurn: -29, tone: 0 },
  { x: 68, y: 45, size: 29, turn: 18, stem: 25, stemTurn: 28, tone: 1 },
  { x: 55, y: 18, size: 30, turn: 7, stem: 42, stemTurn: 7, tone: 2 },
  { x: 75, y: 26, size: 18, turn: 27, stem: 41, stemTurn: 28, tone: 3 },
  { x: 39, y: 27, size: 20, turn: -10, stem: 33, stemTurn: -13, tone: 3 },
  { x: 47, y: 48, size: 26, turn: 12, stem: 20, stemTurn: 2, tone: 0 }
];

const outerPetals = Array.from({ length: 9 }, (_, index) => `<i style='--angle:${index * 40}deg'></i>`).join('');
const innerPetals = Array.from({ length: 7 }, (_, index) => `<i style='--angle:${(index * 360) / 7 + 15}deg'></i>`).join('');

function bouquetArt(bouquet) {
  const stems = arrangement.map(({ stem, stemTurn }) => `<i class='fc-stem' style='--stem:${stem}%;--tilt:${stemTurn}deg'></i>`).join('');
  const flowers = arrangement.map(({ x, y, size, turn, tone }) => `
    <span class='fc-flower' style='--x:${x}%;--y:${y}%;--size:${size}%;--turn:${turn}deg;--pigment:${bouquet.palette[tone]}'>
      <span class='fc-petals fc-petals-outer'>${outerPetals}</span>
      <span class='fc-petals fc-petals-inner'>${innerPetals}</span>
      <span class='fc-flower-center'></span>
    </span>`).join('');

  return `<div class='fc-art' aria-hidden='true'>
    ${stems}
    <i class='fc-leaf fc-leaf-left'></i><i class='fc-leaf fc-leaf-right'></i>
    <i class='fc-leaf fc-leaf-small'></i><i class='fc-leaf fc-leaf-top'></i>
    ${flowers}
    <span class='fc-ribbon'></span>
  </div>`;
}

function mountFloresca() {
  if (document.querySelector('.fc-site')) return;

  const site = document.createElement('div');
  site.className = 'fc-site';
  site.id = 'floresca-topo';
  site.lang = 'pt-PT';
  site.innerHTML = `
    <a class='fc-skip' href='#floresca-conteudo'>Saltar para o conteúdo</a>
    <header class='fc-header fc-shell'>
      <a class='fc-wordmark' href='#floresca-topo'>Floresça<span>.</span><small>Beja</small></a>
      <nav class='fc-nav' aria-label='Navegação principal'>
        <a href='#floresca-colecao'>A coleção</a>
        <a href='#floresca-escolha'>Escolher bouquet <span aria-hidden='true'>↗</span></a>
      </nav>
    </header>

    <main id='floresca-conteudo' tabindex='-1'>
      <section class='fc-hero fc-shell' aria-labelledby='floresca-titulo'>
        <div class='fc-hero-copy'>
          <p class='fc-label'>Flores em Beja, Alentejo</p>
          <h1 id='floresca-titulo'>Há dias que pedem <em>flores.</em></h1>
          <p class='fc-intro'>Para as grandes ocasiões e para aqueles dias em que um ramo já diz tudo.</p>
          <a class='fc-button' href='#floresca-colecao'>Descobrir os bouquets <span aria-hidden='true'>↘</span></a>
        </div>
        <div class='fc-hero-visual' aria-hidden='true'>
          <div class='fc-hero-frame'></div>
          ${bouquetArt(bouquets[0])}
        </div>
        <a class='fc-scroll-link' href='#floresca-florir'>Desce para ver florir <span aria-hidden='true'>↓</span></a>
      </section>

      <section id='floresca-florir' class='fc-story' aria-labelledby='floresca-historia'>
        <div class='fc-story-panel'>
          <div class='fc-story-content fc-shell'>
            <div class='fc-story-copy'>
              <h2 id='floresca-historia'>O encanto está em ver <em>florir.</em></h2>
              <p>Um ramo começa com um caule. Depois, cada flor encontra o seu lugar.</p>
            </div>
            <div class='fc-story-art'>${bouquetArt(bouquets[1])}</div>
          </div>
        </div>
      </section>

      <section id='floresca-colecao' class='fc-collection fc-shell' aria-labelledby='floresca-colecao-titulo'>
        <div class='fc-section-heading'>
          <h2 id='floresca-colecao-titulo'>Flores para <em>oferecer.</em></h2>
          <p>Três composições, cada uma com uma forma diferente de dizer «lembrei-me de ti».</p>
        </div>
        <div class='fc-cards'>
          ${bouquets.map((bouquet) => `<article class='fc-card'>
            <a class='fc-card-link' href='#floresca-escolha' data-bouquet='${bouquet.key}' aria-label='Escolher ${bouquet.name}'>
              <div class='fc-card-visual' data-palette='${bouquet.key}'>${bouquetArt(bouquet)}</div>
              <div class='fc-card-name'><h3>${bouquet.name}</h3><span aria-hidden='true'>↗</span></div>
            </a>
            <p>${bouquet.description}</p>
          </article>`).join('')}
        </div>
      </section>

      <section id='floresca-escolha' class='fc-picker' aria-labelledby='floresca-escolha-titulo'>
        <div class='fc-picker-content fc-shell'>
          <div>
            <h2 id='floresca-escolha-titulo'>Qual é o <em>teu ramo?</em></h2>
            <fieldset class='fc-options'>
              <legend>Escolhe uma composição para a veres de perto.</legend>
              ${bouquets.map((bouquet, index) => `<label class='fc-option'>
                <input type='radio' name='floresca-bouquet' value='${bouquet.key}' ${index === 0 ? 'checked' : ''}>
                <span>${bouquet.name}</span>
              </label>`).join('')}
            </fieldset>
          </div>
          <div class='fc-preview'>
            <div class='fc-preview-visual'></div>
            <p class='fc-preview-caption' aria-live='polite' aria-atomic='true'></p>
          </div>
        </div>
      </section>
    </main>

    <footer class='fc-footer fc-shell'>
      <span>Floresça · Beja</span>
      <a href='#floresca-topo'>Voltar ao topo <span aria-hidden='true'>↑</span></a>
    </footer>`;

  const root = document.getElementById('floresca-root') || document.body;
  root.append(site);
  document.title = 'Floresça — Flores em Beja';

  const preview = site.querySelector('.fc-preview-visual');
  const caption = site.querySelector('.fc-preview-caption');
  const options = Array.from(site.querySelectorAll('.fc-option input'));

  function selectBouquet(key) {
    const bouquet = bouquets.find((item) => item.key === key);
    if (!bouquet || preview.dataset.palette === key) return;
    options.find((option) => option.value === key).checked = true;
    preview.dataset.palette = key;
    preview.innerHTML = bouquetArt(bouquet);
    caption.innerHTML = `<strong>${bouquet.name}</strong><span>${bouquet.description}</span>`;
  }

  selectBouquet(bouquets[0].key);
  site.querySelector('.fc-options').addEventListener('change', (event) => selectBouquet(event.target.value));
  site.querySelector('.fc-cards').addEventListener('click', (event) => {
    const link = event.target.closest('[data-bouquet]');
    if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) selectBouquet(link.dataset.bouquet);
  });

  const story = site.querySelector('.fc-story');
  const storyPanel = site.querySelector('.fc-story-panel');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  function updateStory() {
    frame = 0;
    if (motion.matches) {
      story.style.removeProperty('--bloom');
      story.style.removeProperty('--rise');
      story.style.removeProperty('--sway');
      return;
    }

    const scrollDistance = Math.max(story.offsetHeight - storyPanel.offsetHeight, 1);
    const progress = Math.min(1, Math.max(0, -story.getBoundingClientRect().top / scrollDistance));
    const bloom = progress * progress * (3 - 2 * progress);
    story.style.setProperty('--bloom', 0.32 + bloom * 0.68);
    story.style.setProperty('--rise', `${(1 - bloom) * 17}px`);
    story.style.setProperty('--sway', `${(1 - bloom) * -12}deg`);
  }

  function scheduleStory() {
    if (!frame) frame = window.requestAnimationFrame(updateStory);
  }

  window.addEventListener('scroll', scheduleStory, { passive: true });
  window.addEventListener('resize', scheduleStory);
  motion.addEventListener('change', scheduleStory);
  updateStory();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountFloresca, { once: true });
} else {
  mountFloresca();
}
