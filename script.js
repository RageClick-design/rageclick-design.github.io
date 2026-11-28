const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.querySelector('.theme-toggle');

if (themeToggle) {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('site-theme');
  } catch (error) {
    console.error('Unable to read the saved theme preference.', error);
  }
  const initialTheme = savedTheme === 'light' ? 'light' : 'dark';

  document.documentElement.dataset.theme = initialTheme;
  themeToggle.setAttribute('aria-pressed', String(initialTheme === 'light'));
  themeToggle.textContent = initialTheme === 'light' ? 'Use dark theme' : 'Use light theme';

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    themeToggle.setAttribute('aria-pressed', String(nextTheme === 'light'));
    themeToggle.textContent = nextTheme === 'light' ? 'Use dark theme' : 'Use light theme';
    try {
      localStorage.setItem('site-theme', nextTheme);
    } catch (error) {
      console.error('Unable to save the theme preference.', error);
    }
  });
}

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (navLinks.classList.contains('open') && event.target instanceof Node
      && !navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });
}

document.querySelectorAll('[data-current-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealItems = document.querySelectorAll('.hero-copy, .profile-frame, .section-heading, .highlight-card, .page-intro, .about-grid, .activity-section, .project-card');
  revealItems.forEach((element, index) => {
    element.dataset.reveal = '';
    element.style.setProperty('--reveal-delay', `${(index % 3) * 90}ms`);
  });
  document.documentElement.classList.add('has-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((element) => revealObserver.observe(element));
}

const lab = document.querySelector('.logic-lab');
if (lab) {
  const state = { a: false, b: false, challenge: null };
  const challenges = [
    { gate: 'and', label: 'Turn on both lamps to light the AND gate.', target: true },
    { gate: 'or', label: 'Light exactly one lamp to activate the OR gate.', target: true, onlyOne: true },
    { gate: 'xor', label: 'Use XOR: turn on exactly one lamp.', target: true, onlyOne: true },
    { gate: 'not', label: 'Turn Lamp A off to make the NOT gate glow.', target: true, onlyOffA: true }
  ];
  const challengeText = lab.querySelector('[data-challenge]');
  const setChallenge = () => {
    state.challenge = challenges[Math.floor(Math.random() * challenges.length)];
    challengeText.textContent = state.challenge.label;
  };
  const updateLab = () => {
    lab.querySelectorAll('[data-lamp]').forEach((button) => {
      const isOn = state[button.dataset.lamp];
      button.classList.toggle('is-on', isOn);
      button.setAttribute('aria-pressed', String(isOn));
      button.querySelector('.switch-state').textContent = isOn ? 'ON' : 'OFF';
    });
    const outputs = { and: state.a && state.b, or: state.a || state.b, xor: state.a !== state.b, not: !state.a };
    const results = { and: outputs.and ? 'Circuit complete!' : 'Needs A + B', or: outputs.or ? 'Signal detected!' : 'Waiting for a signal', xor: outputs.xor ? 'One signal only!' : 'Choose one lamp', not: outputs.not ? 'Inverse signal active' : 'Lamp A is active' };
    lab.querySelectorAll('[data-gate]').forEach((card) => {
      const on = outputs[card.dataset.gate];
      card.classList.toggle('is-on', on);
      card.querySelector('.gate-status').textContent = on ? 'ON' : 'OFF';
      card.querySelector('[data-result]').textContent = results[card.dataset.gate];
    });
    const solved = state.challenge && outputs[state.challenge.gate] === state.challenge.target
      && (!state.challenge.onlyOne || state.a !== state.b) && (!state.challenge.onlyOffA || !state.a);
    if (solved) {
      challengeText.textContent = 'Nice! Mission complete — pick another challenge.';
    }
  };
  lab.querySelectorAll('[data-lamp]').forEach((button) => button.addEventListener('click', () => {
    state[button.dataset.lamp] = !state[button.dataset.lamp]; updateLab();
  }));
  lab.querySelector('[data-reset-lab]').addEventListener('click', () => { state.a = false; state.b = false; updateLab(); });
  lab.querySelector('[data-new-challenge]').addEventListener('click', () => { setChallenge(); updateLab(); });
  setChallenge(); updateLab();
}

const factText = document.querySelector('[data-fact-text]');
if (factText) {
  const facts = [
    'The first computer bug was an actual moth found inside a computer.',
    'The word “robot” comes from a Czech word meaning forced labor.',
    'A standard 52-card deck has more possible arrangements than there are atoms on Earth.',
    'The symbol @ is centuries older than email.',
    'The first 1 GB hard drive, introduced in 1980, weighed around 250 kg.',
    'The QWERTY keyboard layout dates back to the 19th century.',
    'The word “bug” became famous in computing after an actual moth was found in a computer in 1947.',
    'Early computer mouse prototypes were made of wood.',
    'The first computer game is often considered to be Spacewar!, created in 1962.',
    'The first website is still accessible today.',
    'The internet and the World Wide Web are not the same thing.',
    'The first email was sent in 1971 by Ray Tomlinson.',
    'HTTPS uses encryption to protect data exchanged between browsers and websites.',
    'CAPTCHA originally stood for “Completely Automated Public Turing test to tell Computers and Humans Apart.”',
    'The first widely recognized ransomware attack occurred in 1989.',
    'The term Artificial Intelligence was coined in 1956.',
    'AI systems can generate entirely new images, music, and text based on learned patterns.',
    'Modern machine learning can identify patterns in datasets too large for humans to analyze manually.',
    'Some AI models can write code, debug programs, and explain complex algorithms.',
    'Quantum computers use quantum bits (qubits), which behave differently from classical bits.'
  ];
  const counter = document.querySelector('[data-fact-counter]');
  let factIndex = Math.floor(Math.random() * facts.length);
  const showFact = () => {
    factText.textContent = facts[factIndex];
    counter.textContent = `${String(factIndex + 1).padStart(2, '0')} / ${String(facts.length).padStart(2, '0')}`;
  };
  document.querySelector('[data-next-fact]').addEventListener('click', () => {
    factIndex = (factIndex + 1) % facts.length;
    showFact();
  });
  showFact();
}

.path-planner {
  padding: 5rem 0;
}

.path-planner-layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(220px, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;
}

.path-canvas-wrap {
  position: relative;
  min-height: 500px;
  overflow: hidden;
  border: 1px solid var(--border, #2a2a2a);
  border-radius: 14px;
  background:
    linear-gradient(var(--grid, #dadada) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid, #dadada) 1px, transparent 1px),
    var(--surface, #fff);
  background-size: 25px 25px;
}

#route-canvas {
  width: 100%;
  height: 500px;
  display: block;
  cursor: crosshair;
  touch-action: none;
  position: relative;
  z-index: 2;
}

.robot {
  --robot-x: 30px;
  --robot-y: 30px;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border: 3px solid currentColor;
  border-radius: 8px;
  background: #f5b942;
  color: #111;
  font-size: 10px;
  transform: translate(var(--robot-x), var(--robot-y));
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.25);
  transition: none;
}

.route-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 14px;
  background: var(--surface, #fff);
  border: 1px solid var(--border, #2a2a2a);
}

.route-status {
  min-height: 1.5em;
}

@media (max-width: 800px) {
  .path-planner-layout {
    grid-template-columns: 1fr;
  }

  .path-canvas-wrap,
  #route-canvas {
    min-height: 360px;
    height: 360px;
  }
}
