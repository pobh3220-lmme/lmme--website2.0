(function () {
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  // ===== Navigation scroll effect =====
  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // ===== Mobile menu toggle =====
  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ===== Projects: Morandi colors + clone + highlight =====
  var inner = document.querySelector('.projects-scroll-inner');
  if (inner) {

    // Set all placeholders to white
    inner.querySelectorAll('.project-placeholder').forEach(function (el) {
      el.style.backgroundColor = '#fff';
    });

    // Clone cards for seamless loop (CSS animation uses translateX(-50%))
    var cards = inner.querySelectorAll('.project-card');
    cards.forEach(function (card) {
      var clone = card.cloneNode(true);
      inner.appendChild(clone);
    });

    // Hover highlight + click navigation on all cards
    inner.querySelectorAll('.project-card').forEach(function (card, i) {
      card.addEventListener('mouseenter', function () {
        card.classList.add('highlighted');
      });
      card.addEventListener('mouseleave', function () {
        card.classList.remove('highlighted');
      });
      card.addEventListener('click', function () {
        var id = (i % 8) + 1;
        window.location.href = 'project-detail.html?id=' + id;
      });
    });
  }

  // ===== Scroll animations with Intersection Observer =====
  var observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section-title').forEach(function (title) {
    title.classList.add('fade-in');
    observer.observe(title);
  });

  var aboutGrid = document.querySelector('.about-grid');
  if (aboutGrid) {
    aboutGrid.querySelectorAll('.about-image, .about-text').forEach(function (item) {
      item.classList.add('fade-in');
      observer.observe(item);
    });
  }

  // Fade-in only original project cards (first half)
  var allProjectCards = document.querySelectorAll('.project-card');
  var totalCards = allProjectCards.length;
  var originalCount = totalCards > 8 ? totalCards / 2 : totalCards;
  for (var i = 0; i < originalCount; i++) {
    allProjectCards[i].classList.add('fade-in');
    observer.observe(allProjectCards[i]);
  }
})();
