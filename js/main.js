window.partialsReady.then(() => {
  // Hashes de sección antiguos (en inglés) → id actual, para no romper enlaces ya compartidos.
  const legacyHash = {
    '#hero': '#inicio',
    '#payments': '#pagos',
    '#reviews': '#resenas',
    '#testimonios': '#resenas',
    '#contact': '#contacto',
    '#offers': '#ofertas',
    '#lineup': '#modelos',
  };
  if (legacyHash[window.location.hash]) history.replaceState(null, '', legacyHash[window.location.hash]);

  initHero();
  initScroll();

  const offers = document.querySelector('.offers-grid');
  document.querySelectorAll('#ofertas .lineup-arrow').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = offers.firstElementChild.offsetWidth + 20;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      offers.scrollBy({ left: btn.dataset.dir === 'prev' ? -step : step, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  const promo = document.querySelector('.offers-video');
  const video = promo.querySelector('video');
  const play = () => { video.play().catch(() => {}); promo.classList.add('is-playing'); };
  const stop = () => { video.pause(); video.currentTime = 0; promo.classList.remove('is-playing'); };
  if (window.matchMedia('(hover: hover)').matches) {
    promo.addEventListener('mouseenter', play);
    promo.addEventListener('mouseleave', stop);
  }
  promo.addEventListener('click', () => { if (video.paused) play(); });
  video.addEventListener('ended', stop);

  const hash = window.location.hash;
  if (hash) {
    const target = document.getElementById(hash.slice(1));
    if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
  }
});
