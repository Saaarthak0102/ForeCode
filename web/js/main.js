// navbar scroll state
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 12);
  });

  // histogram bars
  const histData = [10,18,26,34,44,58,70,84,96,100,88,72,56,40,28,18,10,6];
  const highlightIndex = 9;
  const hist = document.getElementById('hist');
  histData.forEach((h, i) => {
    const bar = document.createElement('i');
    bar.style.height = h + '%';
    bar.style.animationDelay = (0.4 + i * 0.03) + 's';
    if (i === highlightIndex) bar.classList.add('on');
    hist.appendChild(bar);
  });

  // scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));

  // Privacy Policy Modal Logic
  const privacyModal = document.getElementById('privacy-modal');
  const openModalBtn = document.getElementById('open-privacy-policy');
  const openFooterModalBtn = document.getElementById('footer-privacy-link');
  const closeModalBtn = document.getElementById('close-privacy-modal');

  function openModal() {
    privacyModal.classList.add('open');
    privacyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    privacyModal.classList.remove('open');
    privacyModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openModalBtn) openModalBtn.addEventListener('click', openModal);
  if (openFooterModalBtn) openFooterModalBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  privacyModal.addEventListener('click', (e) => {
    if (e.target === privacyModal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privacyModal.classList.contains('open')) {
      closeModal();
    }
  });
