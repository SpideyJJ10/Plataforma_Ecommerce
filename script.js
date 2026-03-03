// BetMax Landing — Interacciones de producción

document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navActions = document.querySelector('.nav-actions');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks?.classList.toggle('open');
      navActions?.classList.toggle('open', !!isOpen);
      menuBtn.classList.toggle('active', !!isOpen);
      menuBtn.setAttribute('aria-expanded', !!isOpen);
    });
  }

  // Smooth scroll para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Chatbot
  const chatbot = document.getElementById('chatbot');
  const chatbotBubble = document.querySelector('.chatbot__bubble');
  const chatbotPanel = document.querySelector('.chatbot__panel');
  const chatbotClose = document.querySelector('.chatbot__close');
  const chatbotInput = document.querySelector('.chatbot__input');
  const chatbotSend = document.querySelector('.chatbot__send');

  const openChat = () => {
    chatbot?.classList.add('is-open');
    chatbotBubble?.setAttribute('aria-expanded', 'true');
    chatbotPanel?.setAttribute('aria-hidden', 'false');
    chatbotInput?.focus({ preventScroll: true });
  };

  const closeChat = () => {
    chatbot?.classList.remove('is-open');
    chatbotBubble?.setAttribute('aria-expanded', 'false');
    chatbotPanel?.setAttribute('aria-hidden', 'true');
  };

  chatbotBubble?.addEventListener('click', (e) => {
    e.stopPropagation();
    chatbot?.classList.contains('is-open') ? closeChat() : openChat();
  });

  chatbotClose?.addEventListener('click', closeChat);

  chatbotSend?.addEventListener('click', () => {
    const msg = chatbotInput?.value?.trim();
    if (msg) {
      // Aquí iría la integración con el backend del chatbot
      console.log('Mensaje enviado:', msg);
      chatbotInput.value = '';
    }
  });

  chatbotInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') chatbotSend?.click();
  });

  // Cerrar chat al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (chatbot?.classList.contains('is-open') &&
        !chatbot.contains(e.target)) {
      closeChat();
    }
  });
});
