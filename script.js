// ── Countdown Timer ──────────────────────────────────────────────
// Set your launch date here (YYYY, MM-1, DD, HH, MM, SS)
// Month is 0-indexed: Jan=0, Feb=1, ... Dec=11
const LAUNCH_DATE = new Date(2027, 2, 1, 0, 0, 0); // March 1, 2027

const daysEl    = document.getElementById('days');
const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let prevValues = { days: '', hours: '', minutes: '', seconds: '' };

function pad(n) {
  return String(n).padStart(2, '0');
}

function flipAnimation(el) {
  el.classList.remove('flip');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('flip');
}

function updateCountdown() {
  const now  = new Date();
  const diff = LAUNCH_DATE - now;

  if (diff <= 0) {
    // Launch time reached
    daysEl.textContent    = '00';
    hoursEl.textContent   = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    document.querySelector('.headline').innerHTML =
      'We Are <span class="highlight">Live!</span> 🎉';
    document.querySelector('.subtext').textContent =
      'Thank you for waiting. The experience has arrived.';
    document.querySelector('.countdown').style.display = 'none';
    clearInterval(timerInterval);
    return;
  }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const current = {
    days:    pad(days),
    hours:   pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };

  // Only animate elements whose value changed
  if (current.days !== prevValues.days)       { flipAnimation(daysEl);    daysEl.textContent    = current.days; }
  if (current.hours !== prevValues.hours)     { flipAnimation(hoursEl);   hoursEl.textContent   = current.hours; }
  if (current.minutes !== prevValues.minutes) { flipAnimation(minutesEl); minutesEl.textContent = current.minutes; }
  if (current.seconds !== prevValues.seconds) { flipAnimation(secondsEl); secondsEl.textContent = current.seconds; }

  prevValues = current;
}

// Run immediately then every second
updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);


// ── Email Notify Form ─────────────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();

  const form       = document.getElementById('notifyForm');
  const successMsg = document.getElementById('successMsg');
  const btn        = form.querySelector('.notify-btn');

  btn.textContent = 'Sending…';
  btn.disabled    = true;

  // Simulate an API call with a short delay
  setTimeout(() => {
    form.style.display    = 'none';
    successMsg.classList.add('show');
  }, 900);
}


// ── Particle Generator ────────────────────────────────────────────
const particleContainer = document.getElementById('particles');
const PARTICLE_COUNT = 28;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createParticle() {
  const p = document.createElement('div');
  p.classList.add('particle');

  const size     = randomBetween(3, 8);
  const left     = randomBetween(0, 100);
  const duration = randomBetween(8, 20);
  const delay    = randomBetween(0, 15);
  const hue      = randomBetween(260, 330); // purples & pinks

  p.style.cssText = `
    width:  ${size}px;
    height: ${size}px;
    left:   ${left}%;
    bottom: -10px;
    background: hsl(${hue}, 80%, 65%);
    animation-duration: ${duration}s;
    animation-delay:    ${delay}s;
  `;

  particleContainer.appendChild(p);
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  createParticle();
}
