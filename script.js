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

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("route-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const robot = document.getElementById("route-robot");
  const submitButton = document.getElementById("submit-route");
  const clearButton = document.getElementById("clear-route");
  const status = document.getElementById("route-status");

  let drawing = false;
  let currentSegment = null;
  let segments = [];

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    

    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function drawLine(start, end) {
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.strokeStyle = "#5d8cff";
    context.lineWidth = 5;
    context.lineCap = "round";
    context.stroke();
  }

  function redraw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    segments.forEach(([start, end]) => drawLine(start, end));
  }

  function startDrawing(event) {
  event.preventPreventDefault();
  canvas.setPointerCapture?.(event.pointerId);
  drawing = true;
  currentSegment = { start: canvasPoint(event), end: null };
}

  function continueDrawing(event) {
    if (!drawing) return;
    event.preventDefault();

    redraw();
    currentSegment.end = canvasPoint(event);
    drawLine(currentSegment.start, currentSegment.end);
  }

  function finishDrawing(event) {
    if (!drawing) return;
    event.preventDefault();

    const end = canvasPoint(event);
    if (Math.hypot(
      end.x - currentSegment.start.x,
      end.y - currentSegment.start.y
    ) > 5) {
      segments.push([currentSegment.start, end]);
    }

    drawing = false;
    currentSegment = null;
    redraw();
  }

  function clearRoute() {
    segments = [];
    context.clearRect(0, 0, canvas.width, canvas.height);
    status.textContent = "";
    robot.style.setProperty("--robot-x", "30px");
    robot.style.setProperty("--robot-y", "30px");
  }

  function sleep(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  async function followSegment(start, end) {
    const startInDisplay = {
      x: start.x * (canvas.clientWidth / canvas.width),
      y: start.y * (canvas.clientHeight / canvas.height)
    };
    const endInDisplay = {
      x: end.x * (canvas.clientWidth / canvas.width),
      y: end.y * (canvas.clientHeight / canvas.height)
    };

    const steps = 40;
    for (let step = 1; step <= steps; step++) {
      const ratio = step / steps;
      const x = startInDisplay.x + (endInDisplay.x - startInDisplay.x) * ratio;
      const y = startInDisplay.y + (endInDisplay.y - startInDisplay.y) * ratio;

      robot.style.setProperty("--robot-x", `${x}px`);
      robot.style.setProperty("--robot-y", `${y}px`);

      const angle = Math.atan2(
        endInDisplay.y - startInDisplay.y,
        endInDisplay.x - startInDisplay.x
      ) * 180 / Math.PI;

      robot.style.rotate = `${angle}deg`;
      await sleep(10);
    }
  }

  async function submitRoute() {
    if (!segments.length) {
      status.textContent = "Draw at least one line first.";
      return;
    }

    submitButton.disabled = true;
    status.textContent = "Robot is following the route…";

    robot.style.setProperty("--robot-x", "30px");
    robot.style.setProperty("--robot-y", "30px");

    for (const [start, end] of segments) {
      await followSegment(start, end);
    }

    status.textContent = "Route complete!";
    submitButton.disabled = false;
  }

  canvas.addEventListener("mousedown", startDrawing);
  canvas.addEventListener("mousemove", continueDrawing);
  canvas.addEventListener("mouseup", finishDrawing);
  canvas.addEventListener("mouseleave", finishDrawing);

  canvas.addEventListener("touchstart", startDrawing, { passive: false });
  canvas.addEventListener("touchmove", continueDrawing, { passive: false });
  canvas.addEventListener("touchend", finishDrawing, { passive: false });

  submitButton.addEventListener("click", submitRoute);
  clearButton.addEventListener("click", clearRoute);
});
canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", continueDrawing);
canvas.addEventListener("pointerup", finishDrawing);
canvas.addEventListener("pointercancel", finishDrawing);
canvas.addEventListener("mouseleave", finishDrawing);
