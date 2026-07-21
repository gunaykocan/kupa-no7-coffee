const hero = document.querySelector('.hero');
const drinkTabs = [...document.querySelectorAll('.drink-tab')];
const filterButtons = [...document.querySelectorAll('.filter-button')];
const productCards = [...document.querySelectorAll('.product-card')];
const addButtons = [...document.querySelectorAll('.add-button')];
const bagButton = document.querySelector('.bag-button');
const bagCount = document.querySelector('.bag-count');
const toast = document.querySelector('.toast');
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');
const modal = document.querySelector('#demo-modal');
let cartCount = 0;
let toastTimer;
let lastFocusedElement;

const drinkThemes = {
  matcha: '#ff9a5a',
  coldbrew: '#eaf5cf',
  dragon: '#e34570',
};

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

drinkTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    drinkTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    const selection = tab.dataset.drink;
    hero.dataset.selection = selection;
    hero.style.setProperty('--hero-accent', drinkThemes[selection]);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    const filter = button.dataset.filter;
    productCards.forEach((card) => {
      const categories = card.dataset.category.split(' ');
      card.classList.toggle('is-hidden', filter !== 'all' && !categories.includes(filter));
    });
  });
});

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    cartCount += 1;
    bagCount.textContent = String(cartCount);
    bagButton.setAttribute('aria-label', `Sepet, ${cartCount} ürün`);
    button.textContent = '✓';
    showToast(`${button.dataset.product} sepete eklendi.`);
    window.setTimeout(() => { button.textContent = '+'; }, 900);
  });
});

bagButton.addEventListener('click', () => {
  showToast(cartCount ? `Sepetinde ${cartCount} ürün var. Bu adım demo için hazırlandı.` : 'Sepetin şimdilik boş. Bir favori eklemeye ne dersin?');
});

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  primaryNav.classList.toggle('is-open', !open);
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    primaryNav.classList.remove('is-open');
  }
});

document.querySelector('#store-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const location = new FormData(event.currentTarget).get('location').trim();
  showToast(location ? `${location} çevresinde 3 demo noktası bulundu.` : 'Aramak için bir semt veya şehir yaz.');
});

function openModal() {
  lastFocusedElement = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  window.requestAnimationFrame(() => modal.querySelector('.modal-close').focus());
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  lastFocusedElement?.focus();
}

document.querySelector('#join-button').addEventListener('click', openModal);
document.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', closeModal));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();

  if (event.key === 'Tab' && modal.classList.contains('is-open')) {
    const focusableElements = [...modal.querySelectorAll('button, a, input, [tabindex]:not([tabindex="-1"])')];
    const firstElement = focusableElements[0];
    const lastElement = focusableElements.at(-1);

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});
