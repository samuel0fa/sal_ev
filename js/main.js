/* =========================================================
   Salón de Eventos Infantiles "Mundo Fiesta"
   JS puro: menú móvil + carruseles automáticos infinitos
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- MENÚ MÓVIL ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.nav-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Cierra el menú al elegir una opción (útil en celulares)
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- CARRUSELES INFINITOS ---------- */
  function initCarousel(root) {
    var track = root.querySelector('.carousel-track');
    var slides = Array.prototype.slice.call(root.querySelectorAll('.carousel-slide'));
    var dotsWrap = root.querySelector('.carousel-dots');
    var prevBtn = root.querySelector('.carousel-btn.prev');
    var nextBtn = root.querySelector('.carousel-btn.next');
    var index = 0;
    var autoPlayMs = parseInt(root.getAttribute('data-interval'), 10) || 4000;
    var timer = null;

    if (!track || slides.length === 0) return;

    // Genera los puntos indicadores dinámicamente
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Ir a la imagen ' + (i + 1));
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () {
          goTo(i);
          resetAutoPlay();
        });
        dotsWrap.appendChild(dot);
      });
    }

    function update() {
      track.style.transform = 'translateX(-' + (index * 100) + '%)';
      if (dotsWrap) {
        Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
          dot.classList.toggle('active', i === index);
        });
      }
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length; // Loop infinito
      update();
    }

    function next() { goTo(index + 1); }
    function prev() { goTo(index - 1); }

    if (nextBtn) nextBtn.addEventListener('click', function () { next(); resetAutoPlay(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); resetAutoPlay(); });

    function startAutoPlay() {
      timer = setInterval(next, autoPlayMs);
    }
    function resetAutoPlay() {
      clearInterval(timer);
      startAutoPlay();
    }

    // Pausa al pasar el mouse o el foco (accesibilidad + UX)
    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', startAutoPlay);
    root.addEventListener('focusin', function () { clearInterval(timer); });
    root.addEventListener('focusout', startAutoPlay);

    update();
    startAutoPlay();
  }

  document.querySelectorAll('.carousel').forEach(initCarousel);

  /* ---------- FORMULARIO DE CONTACTO (demostrativo, sin backend) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var successBox = document.getElementById('form-success');
      if (successBox) {
        successBox.classList.add('show');
        successBox.setAttribute('role', 'status');
      }
      form.reset();
      if (successBox) {
        successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
});
