
/* ════════════════════════════════════════════════
   EL RESPLANDOR — Stanley Kubrick
   animations.js — Lógica de UI e interacciones
   ════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────
   1. NAVBAR — cambia estilo al hacer scroll
   ────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ──────────────────────────────────────────────
   2. REVEAL ON SCROLL — Intersection Observer
   ────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ──────────────────────────────────────────────
   3. TICKETS — Estado interno
   ────────────────────────────────────────────── */
let qty   = 1;
let price = 15;

/* ──────────────────────────────────────────────
   4. DATE SELECTOR — seleccionar fecha y mostrar horarios
   ────────────────────────────────────────────── */
const dateBtns       = document.querySelectorAll('.date-btn');
const showtimesPanel = document.getElementById('showtimes-panel');

dateBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Marcar activo
    dateBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    // Mostrar horarios
    showtimesPanel.classList.add('visible');

    // Cerrar formulario si estaba abierto
    closeBooking();

    // Scroll suave a los horarios
    setTimeout(() => {
      showtimesPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  });
});

/* ──────────────────────────────────────────────
   5. TIME SLOTS — abrir formulario de reserva
   ────────────────────────────────────────────── */
const timeSlots = document.querySelectorAll('.time-slot:not(.sold-out)');

timeSlots.forEach((slot) => {
  slot.addEventListener('click', () => {
    const time = slot.dataset.time || slot.textContent.trim();
    openBooking(time);
  });
});

function openBooking(time) {
  document.getElementById('selected-time').textContent = '— ' + time;

  const form = document.getElementById('booking-form');
  form.classList.add('visible');

  // Ocultar confirmación previa
  document.getElementById('confirm-msg').classList.add('hidden');

  // Scroll al formulario
  setTimeout(() => {
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

function closeBooking() {
  document.getElementById('booking-form').classList.remove('visible');
}

/* ──────────────────────────────────────────────
   6. CANTIDAD DE TICKETS
   ────────────────────────────────────────────── */
document.getElementById('qty-minus').addEventListener('click', () => changeQty(-1));
document.getElementById('qty-plus').addEventListener('click',  () => changeQty(1));

function changeQty(delta) {
  qty = Math.max(1, Math.min(10, qty + delta));
  document.getElementById('qty-display').textContent = qty;
  updatePrice();
}

/* ──────────────────────────────────────────────
   7. TIPO DE ENTRADA — actualizar precio
   ────────────────────────────────────────────── */
document.getElementById('ticket-type').addEventListener('change', updatePrice);

function updatePrice() {
  const select = document.getElementById('ticket-type');
  price = parseInt(select.value, 10);

  const total = (qty * price).toFixed(2);
  const ticketLabel = qty > 1 ? 'tickets' : 'ticket';

  document.getElementById('price-total').textContent = '$' + total;
  document.getElementById('price-note').textContent  =
    qty + ' ' + ticketLabel + ' × $' + price.toFixed(2);
}

/* ──────────────────────────────────────────────
   8. CONFIRMAR RESERVA — validación básica
   ────────────────────────────────────────────── */
document.getElementById('btn-confirm').addEventListener('click', confirmBooking);

function confirmBooking() {
  const inputs = document.querySelectorAll('#booking-form .form-input');
  let isValid  = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.borderColor = 'var(--red-bright)';
      isValid = false;
    } else {
      input.style.borderColor = '';
    }
  });

  if (!isValid) {
    // Shake animation en el formulario
    const form = document.getElementById('booking-form');
    form.style.animation = 'none';
    form.offsetHeight;                      // reflow
    form.style.animation = 'shake 0.4s ease';
    alert('Por favor completa todos los campos obligatorios.');
    return;
  }

  // Ocultar formulario y mostrar confirmación
  document.getElementById('booking-form').classList.remove('visible');

  const confirmMsg = document.getElementById('confirm-msg');
  confirmMsg.classList.remove('hidden');
  confirmMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ──────────────────────────────────────────────
   9. CANCELAR RESERVA
   ────────────────────────────────────────────── */
document.getElementById('btn-cancel').addEventListener('click', closeBooking);

/* ──────────────────────────────────────────────
   10. RESET — volver al inicio del flujo
   ────────────────────────────────────────────── */
document.getElementById('btn-reset').addEventListener('click', resetBooking);

function resetBooking() {
  // Ocultar confirmación
  document.getElementById('confirm-msg').classList.add('hidden');

  // Limpiar selección de fecha
  dateBtns.forEach((b) => b.classList.remove('active'));
  showtimesPanel.classList.remove('visible');

  // Limpiar formulario
  document.querySelectorAll('#booking-form .form-input').forEach((i) => {
    i.value          = '';
    i.style.borderColor = '';
  });
  document.getElementById('ticket-type').selectedIndex = 0;

  // Resetear cantidad y precio
  qty   = 1;
  price = 15;
  document.getElementById('qty-display').textContent = '1';
  updatePrice();

  // Scroll a la sección de tickets
  document.getElementById('tickets').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ──────────────────────────────────────────────
   11. PARALLAX SUTIL EN EL HERO
   ────────────────────────────────────────────── */
const heroBg = document.querySelector('.hero-bg');

window.addEventListener('scroll', () => {
  if (heroBg && window.scrollY < window.innerHeight) {
    const offset = window.scrollY * 0.35;
    heroBg.style.transform = `translateY(${offset}px)`;
  }
});

/* ──────────────────────────────────────────────
   12. EFECTO TYPEWRITER EN EL QUOTE BANNER
       (se activa cuando entra en pantalla)
   ────────────────────────────────────────────── */
const quoteText = document.querySelector('.quote-text');

if (quoteText) {
  const originalHTML = quoteText.innerHTML;

  const quoteObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          quoteText.style.opacity = '1';
          quoteText.style.transition = 'opacity 1.2s ease';
          quoteObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  quoteText.style.opacity = '0';
  quoteObserver.observe(quoteText);
}

/* ──────────────────────────────────────────────
   13. CURSOR PERSONALIZADO (rastro de sangre)
   ────────────────────────────────────────────── */
(function initCursor() {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed; top: 0; left: 0;
    width: 12px; height: 12px; border-radius: 50%;
    background: rgba(139, 0, 0, 0.7);
    pointer-events: none; z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s ease, opacity 0.3s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(cursor);

  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed; top: 0; left: 0;
    width: 28px; height: 28px; border-radius: 50%;
    border: 1px solid rgba(201, 168, 76, 0.4);
    pointer-events: none; z-index: 9998;
    transform: translate(-50%, -50%);
    transition: transform 0.18s ease, opacity 0.3s ease;
  `;
  document.body.appendChild(trail);

  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
    setTimeout(() => {
      trail.style.left = mouseX + 'px';
      trail.style.top  = mouseY + 'px';
    }, 80);
  });

  // Escalar cursor en elementos clicables
  document.querySelectorAll('a, button, .cast-card, .gallery-item, .date-btn, .time-slot').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
      trail.style.transform  = 'translate(-50%, -50%) scale(1.4)';
      trail.style.borderColor = 'rgba(139, 0, 0, 0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      trail.style.transform  = 'translate(-50%, -50%) scale(1)';
      trail.style.borderColor = 'rgba(201, 168, 76, 0.4)';
    });
  });
})();

/* ──────────────────────────────────────────────
   14. SHAKE KEYFRAME (inyectado dinámicamente)
   ────────────────────────────────────────────── */
(function injectKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-8px); }
      40%       { transform: translateX(8px); }
      60%       { transform: translateX(-5px); }
      80%       { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(style);
})();
