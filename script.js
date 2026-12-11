// ==========================================================================
// Qolani Truelove Moloi — Portfolio interactions
// ==========================================================================

document.getElementById('year').textContent = new Date().getFullYear();

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- Mobile nav toggle ---------------------------------------------------
var navToggle = document.getElementById('navToggle');
var nav = document.querySelector('.nav');
if (navToggle) {
  navToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// --- Terminal role typing effect -----------------------------------------
var roles = [
  'Data Analyst',
  'M&E Specialist',
  'Software Developer',
  'Pipeline Builder'
];

var typeTarget = document.getElementById('typeTarget');

function typeLoop() {
  if (!typeTarget || reduceMotion) return;
  var roleIndex = 0;
  var charIndex = roles[0].length;
  var deleting = false;

  function tick() {
    var current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      if (charIndex > current.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
        setTimeout(tick, 300);
        return;
      }
    }

    typeTarget.textContent = current.slice(0, charIndex);
    setTimeout(tick, deleting ? 40 : 65);
  }

  setTimeout(tick, 1800);
}
typeLoop();

// --- Scroll reveal --------------------------------------------------------
var revealTargets = document.querySelectorAll(
  '.about-grid, .timeline, .project-grid, .skills-grid, .competencies, .edu-col, .terminal-footer'
);

revealTargets.forEach(function (el) { el.classList.add('reveal'); });

if ('IntersectionObserver' in window && !reduceMotion) {
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach(function (el) { observer.observe(el); });
} else {
  revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
}