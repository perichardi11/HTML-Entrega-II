const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

document.querySelectorAll('.nav-item-dropdown').forEach(item => {
  const button = item.querySelector('button.nav-link--button');
  const menu = item.querySelector('.dropdown-menu');
  if (!button || !menu) return;

  button.addEventListener('click', () => {
    const isOpen = item.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', e => {
    if (!item.contains(e.target)) {
      item.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
    }
  });
});

document.querySelectorAll('.mobile-nav-item-dropdown').forEach(item => {
  const button = item.querySelector('.mobile-nav-link--button');
  button.addEventListener('click', () => {
    const isOpen = item.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

function setupModals() {
  const openButtons = document.querySelectorAll('[data-open-modal]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const modals = document.querySelectorAll('.modal');

  openButtons.forEach(btn => {
    const targetId = btn.getAttribute('data-open-modal');
    const modal = document.getElementById(targetId);
    if (!modal) return;

    btn.addEventListener('click', () => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });
  });

  modals.forEach(modal => {
    const overlay = modal.querySelector('.modal__overlay');
    if (!overlay) return;
    overlay.addEventListener('click', () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });
  });
}

function setupToasts() {
  document.querySelectorAll('.toast').forEach(toast => {
    const closeBtn = toast.querySelector('.toast__close');
    if (!closeBtn) return;
    closeBtn.addEventListener('click', () => toast.remove());
    setTimeout(() => {
      toast.classList.add('toast-hide');
      setTimeout(() => toast.remove(), 400);
    }, 8000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupModals();
  setupToasts();

  const cpfInput = document.getElementById('cpf');
  const telefoneInput = document.getElementById('telefone');
  const cepInput = document.getElementById('cep');

  const aplicarMascara = (valor, tipo) => {
    const apenasNumeros = valor.replace(/\D/g, '');
    if (tipo === 'cpf') {
      return apenasNumeros
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }
    if (tipo === 'telefone') {
      return apenasNumeros
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d{4})$/, '$1-$2');
    }
    if (tipo === 'cep') {
      return apenasNumeros
        .replace(/(\d{5})(\d{3})$/, '$1-$2');
    }
    return valor;
  };

  if (cpfInput) {
    cpfInput.addEventListener('input', function () {
      this.value = aplicarMascara(this.value, 'cpf');
    });
  }
  if (telefoneInput) {
    telefoneInput.addEventListener('input', function () {
      this.value = aplicarMascara(this.value, 'telefone');
    });
  }
  if (cepInput) {
    cepInput.addEventListener('input', function () {
      this.value = aplicarMascara(this.value, 'cep');
    });
  }
});
