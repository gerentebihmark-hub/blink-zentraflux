/**
 * Carrossel 3D Interativo — Segmentos Atendidos pela Zentraflux
 * Suporta navegação por botões, indicadores, clique lateral, swipe (touch/mouse) e teclado.
 */
export function initSegmentsCarousel() {
  const viewport = document.querySelector('[data-carousel-viewport]');
  if (!viewport) return;

  const cards = Array.from(viewport.querySelectorAll('.segment-card'));
  const prevBtn = document.querySelector('[data-carousel-prev]');
  const nextBtn = document.querySelector('[data-carousel-next]');
  const indicatorsContainer = document.querySelector('[data-carousel-indicators]');

  const total = cards.length;
  if (total === 0) return;

  let currentIndex = 0;
  let startX = 0;
  let isDragging = false;

  // Gera barras indicadoras retangulares (sem pills)
  const bars = [];
  if (indicatorsContainer) {
    indicatorsContainer.innerHTML = '';
    cards.forEach((card, idx) => {
      const title = card.querySelector('.segment-title')?.textContent || `Segmento ${idx + 1}`;
      const bar = document.createElement('button');
      bar.type = 'button';
      bar.className = 'carousel-bar';
      bar.setAttribute('aria-label', `Ir para ${title}`);
      bar.addEventListener('click', () => goTo(idx));
      indicatorsContainer.appendChild(bar);
      bars.push(bar);
    });
  }

  function updateClasses() {
    cards.forEach((card, index) => {
      card.classList.remove(
        'is-active',
        'is-prev',
        'is-next',
        'is-hidden-left',
        'is-hidden-right'
      );

      let diff = index - currentIndex;
      if (diff > Math.floor(total / 2)) diff -= total;
      if (diff < -Math.floor(total / 2)) diff += total;

      if (diff === 0) {
        card.classList.add('is-active');
        card.setAttribute('aria-hidden', 'false');
      } else if (diff === -1) {
        card.classList.add('is-prev');
        card.setAttribute('aria-hidden', 'true');
      } else if (diff === 1) {
        card.classList.add('is-next');
        card.setAttribute('aria-hidden', 'true');
      } else if (diff < -1) {
        card.classList.add('is-hidden-left');
        card.setAttribute('aria-hidden', 'true');
      } else {
        card.classList.add('is-hidden-right');
        card.setAttribute('aria-hidden', 'true');
      }
    });

    bars.forEach((bar, idx) => {
      bar.classList.toggle('is-active', idx === currentIndex);
      bar.setAttribute('aria-current', idx === currentIndex ? 'true' : 'false');
    });
  }

  function goTo(index) {
    currentIndex = (index + total) % total;
    updateClasses();
  }

  function next() {
    goTo(currentIndex + 1);
  }

  function prev() {
    goTo(currentIndex - 1);
  }

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  // Clique em card lateral (prev/next) traz o card para o centro
  cards.forEach((card, idx) => {
    card.addEventListener('click', (e) => {
      if (idx !== currentIndex) {
        e.preventDefault();
        goTo(idx);
      }
    });
  });

  // Swipe Touch
  viewport.addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    },
    { passive: true }
  );

  viewport.addEventListener(
    'touchend',
    (e) => {
      if (!isDragging) return;
      const endX = e.changedTouches[0].clientX;
      const deltaX = endX - startX;
      if (Math.abs(deltaX) > 40) {
        if (deltaX < 0) next();
        else prev();
      }
      isDragging = false;
    },
    { passive: true }
  );

  // Drag Mouse (Desktop)
  viewport.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    isDragging = true;
  });

  window.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) next();
      else prev();
    }
    isDragging = false;
  });

  // Navegação por teclado
  document.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });

  updateClasses();
}
