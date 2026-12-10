/* ─── CUSTOM CURSOR ─── */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';

  // Ring follows with a slight delay
  setTimeout(() => {
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top  = e.clientY + 'px';
  }, 60);
});


/* ─── SCROLL PROGRESS BAR ─── */
window.addEventListener('scroll', () => {
  const scrolled =
    (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('progress-bar').style.width = scrolled + '%';
});


/* ─── TYPEWRITER ─── */
const phrases = [
  'Turning O(n²) into O(n log n)...',
  'Implementing Dijkstra\'s algorithm...',
  'Rotating AVL trees with finesse...',
  'Memoizing overlapping subproblems...',
  'Thinking in graphs and trees...',
  'Writing clean Java since 2022...',
];

let phraseIndex = 0;
let charIndex   = 0;
let deleting    = false;
const twEl      = document.getElementById('typewriter');

function typewrite() {
  const phrase = phrases[phraseIndex];

  if (!deleting) {
    twEl.textContent = phrase.slice(0, ++charIndex);
    if (charIndex === phrase.length) {
      deleting = true;
      setTimeout(typewrite, 1800);
      return;
    }
  } else {
    twEl.textContent = phrase.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting     = false;
      phraseIndex  = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typewrite, deleting ? 40 : 70);
}

typewrite();


/* ─── SCROLL REVEAL ─── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.dataset.delay = (i % 4) * 80;
  revealObserver.observe(el);
});





/* ─── CONTACT FORM ─── */
function sendMessage() {
  const btn = document.getElementById('sendBtn');
  btn.textContent         = '✓ Message Sent!';
  btn.style.background    = '#00cc6a';

  setTimeout(() => {
    btn.textContent      = 'Send Message →';
    btn.style.background = '';
  }, 3000);
}
