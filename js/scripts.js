 // js/scripts.js
document.addEventListener('DOMContentLoaded', () => {
  console.log('scripts.js загружен');

  // ---------- Навигация (гамбургер) ----------
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    // используем переключение класса вместо прямой стилизации
    toggle.addEventListener('click', () => {
      nav.classList.toggle('nav--open');
    });

    // Восстановить вид меню при изменении размера окна
    window.addEventListener('resize', () => {
      if (window.innerWidth > 800) {
        nav.classList.remove('nav--open');
        // Убедиться, что нав отображается как flex для десктопа через CSS
      }
    });
  } else {
    console.warn('nav-toggle или nav не найдены в DOM. Проверь пути/HTML.');
  }

  // ---------- Галерея: модал и увеличение картинок ----------
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  // Если в HTML нет кнопки закрытия, создадим её динамически
  let modalClose = document.getElementById('modal-close');
  if (!modalClose && modal) {
    modalClose = document.createElement('button');
    modalClose.id = 'modal-close';
    modalClose.setAttribute('aria-label', 'Закрыть');
    modalClose.textContent = '✕';
    modalClose.style.cssText = 'position: absolute; right: 12px; top: 8px; background: transparent; border: none; font-size: 22px; cursor: pointer;';
    modal.appendChild(modalClose);
  }

  // Открытие модального окна при клике на миниатюру
  document.body.addEventListener('click', (e) => {
    const t = e.target;
    if (t.matches('.thumb')) {
      const src = t.getAttribute('data-large') || t.src; // можно задать data-large для больших изображений
      if (modal && modalImg) {
        modalImg.src = src;
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // запрет прокрутки фона
      }
    }
  });

  // Закрытие модального окна
  if (modalClose) {
    modalClose.addEventListener('click', () => closeModal());
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(); // закрыть при клике по затемнённой области
    });
  }
  function closeModal() {
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; // вернуть прокрутку
      if (modalImg) modalImg.src = '';
    }
  }

  // ---------- Валидация формы контактов (имитация отправки) ----------
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('name') || '').trim();
      const email = (fd.get('email') || '').trim();
      const message = (fd.get('message') || '').trim();

      if (name.length < 2) {
        status.textContent = 'Введите имя (минимум 2 символа).';
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        status.textContent = 'Неверный формат email.';
        return;
      }
      if (message.length < 5) {
        status.textContent = 'Сообщение слишком короткое.';
        return;
      }

      // Имитируем отправку
      status.textContent = 'Отправлено — спасибо! (имитация)';
      form.reset();

      // Можно показать временное сообщение
      setTimeout(() => { status.textContent = ''; }, 4000);
    });
  } else {
    console.info('Форма контактов или статус-элемент не найдены (contact-form / form-status).');
  }

  // ---------- Удобная проверка что всё подключено ----------
  console.log('Инициализация скриптов завершена.');
});
