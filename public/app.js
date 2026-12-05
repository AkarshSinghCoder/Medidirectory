// ============================================================================
// 3D INTERACTIVE TILT, PARALLAX & TOUCH RIPPLE ENGINE (UI-ONLY ENHANCEMENT)
// ============================================================================
(function init3dTouchInteractions() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 1. Touch & Click Ripple Wave on Every User Interaction
  document.addEventListener('pointerdown', (e) => {
    const wave = document.createElement('span');
    wave.className = 'touch-ripple-wave';
    wave.style.left = `${e.clientX}px`;
    wave.style.top = `${e.clientY}px`;
    document.body.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  }, { passive: true });

  // 2. Subtle 3D Grid Floor Parallax on Mouse Move
  let rafPending = false;
  document.addEventListener('pointermove', (e) => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 28;
      document.documentElement.style.setProperty('--px', `${normX.toFixed(1)}px`);

      const card = e.target.closest('.basic-pill-card, .med-detail-card, .modal-card');
      if (card) {
        card.classList.add('tilt-3d-surface');
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;
        const rotateY = (relX - 0.5) * 7;
        const rotateX = (0.5 - relY) * 6;

        card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
        card.style.setProperty('--tz', '12px');
        card.style.setProperty('--mx', `${(relX * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(relY * 100).toFixed(1)}%`);
      }
      rafPending = false;
    });
  }, { passive: true });

  // 3. Smooth Spring Reset When Pointer Leaves a 3D Card
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.basic-pill-card, .med-detail-card, .modal-card');
    if (card && !card.contains(e.relatedTarget)) {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--tz', '0px');
    }
  }, { passive: true });
})();