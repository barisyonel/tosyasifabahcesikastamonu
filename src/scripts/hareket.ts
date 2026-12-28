// Görünüme girince bir kez oynayan hareketler. Hareket azaltma açıksa ya da JS yoksa her şey yerinde durur.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const gozcu = new IntersectionObserver((girenler) => {
    for (const g of girenler) {
      if (!g.isIntersecting) continue;
      g.target.classList.replace('bekler', 'geldi');
      gozcu.unobserve(g.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  for (const e of document.querySelectorAll('[data-gir]')) {
    if (e.getBoundingClientRect().top < innerHeight) continue; // açılışta görünen kaybolup gelmesin
    e.classList.add('bekler');
    gozcu.observe(e);
  }
}
// Fareyle ürünün üstüne gelince gerçek fotoğraf açılır; ilk gelişte indirilir
if (matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointerover', (e) => {
    const kutu = (e.target as Element).closest?.<HTMLElement>('[data-gercek]');
    if (!kutu) return;
    const f = new Image();
    f.alt = '';
    f.className = 'gercek';
    f.src = kutu.dataset.gercek!;
    delete kutu.dataset.gercek;
    f.decode().then(() => { kutu.append(f); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.add('hazir'))); }).catch(() => {});
  });
}
