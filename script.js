(function () {
  'use strict';

  const header = document.querySelector('.header');
  const burger = document.getElementById('burger');
  const nav    = document.getElementById('nav');
  const form   = document.getElementById('regForm');
  const success = document.getElementById('formSuccess');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  const sections  = Array.from(document.querySelectorAll('section[id]'));
  const navLinks  = Array.from(document.querySelectorAll('.nav__link'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
  }

  document.querySelectorAll('.faq__q').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded  = btn.getAttribute('aria-expanded') === 'true';
      const answerId  = btn.getAttribute('aria-controls');
      const answer    = document.getElementById(answerId);

      document.querySelectorAll('.faq__q').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        const a = document.getElementById(b.getAttribute('aria-controls'));
        if (a) a.hidden = true;
      });

      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
      }
    });
  });

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      let valid = true;

      form.querySelectorAll('[required]').forEach(field => {
        field.classList.remove('error');
        if (field.type === 'checkbox') {
          if (!field.checked) valid = false;
        } else {
          if (!field.value.trim()) {
            field.classList.add('error');
            valid = false;
          }
        }
      });

      if (!valid) {
        const first = form.querySelector('.error, input:invalid, select:invalid');
        if (first) first.focus();
        return;
      }

      const submitBtn = form.querySelector('.form__submit');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка…';

      setTimeout(() => {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => { success.hidden = true; }, 7000);
      }, 900);
    });

    form.querySelectorAll('.form__input, .form__select').forEach(field => {
      field.addEventListener('input', () => field.classList.remove('error'));
    });
  }
})();
