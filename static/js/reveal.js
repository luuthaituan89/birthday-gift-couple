const openBtn = document.getElementById('openBtn');
const curtainLeft = document.getElementById('curtainLeft');
const curtainRight = document.getElementById('curtainRight');
const backdropMessage = document.getElementById('backdropMessage');

const petalsLayer = document.getElementById('petalsLayer');
const petalEmojis = ['🌸', '🌺', '🌷', '💮', '🌼'];
let petalInterval = null;

function spawnPetal() {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.setProperty('--sway', (Math.random() * 160 - 80) + 'px');
  petal.style.animationDuration = (5 + Math.random() * 5) + 's';
  petalsLayer.appendChild(petal);
  setTimeout(() => petal.remove(), 11000);
}

function fireConfettiBurst() {
  if (typeof confetti !== 'function') return;
  const colors = ['#ff5d8f', '#ffd700', '#ff9ec2', '#ffffff'];
  confetti({ particleCount: 140, spread: 100, origin: { y: 0.4 }, colors });
  setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { x: 0.2, y: 0.5 }, colors }), 250);
  setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { x: 0.8, y: 0.5 }, colors }), 400);
}

// Hiệu ứng chữ hiện dần cho lời chúc
function typewriterReveal(el) {
  const full = el.textContent;
  el.textContent = '';
  el.style.opacity = 1;
  let i = 0;
  const speed = 22;
  (function step() {
    if (i <= full.length) {
      el.textContent = full.slice(0, i);
      i++;
      setTimeout(step, speed);
    }
  })();
}

function openCurtains() {
  openBtn.classList.add('hidden');

  if (window.gsap) {
    gsap.to(curtainLeft, { x: '-105%', duration: 1.6, ease: 'power3.inOut' });
    gsap.to(curtainRight, { x: '105%', duration: 1.6, ease: 'power3.inOut', onComplete: afterOpen });
  } else {
    curtainLeft.style.transform = 'translateX(-105%)';
    curtainLeft.style.transition = 'transform 1.4s ease-in-out';
    curtainRight.style.transform = 'translateX(105%)';
    curtainRight.style.transition = 'transform 1.4s ease-in-out';
    setTimeout(afterOpen, 1500);
  }
}

function afterOpen() {
  fireConfettiBurst();
  petalInterval = setInterval(spawnPetal, 350);
  for (let i = 0; i < 10; i++) setTimeout(spawnPetal, i * 120);
  typewriterReveal(backdropMessage);

  // thêm vài đợt confetti nhẹ để cảm giác kéo dài niềm vui
  setTimeout(fireConfettiBurst, 2500);
  setTimeout(fireConfettiBurst, 5000);
}

openBtn.addEventListener('click', openCurtains);

// Tự động gợi ý mở màn sau vài giây nếu người dùng chưa bấm (nhẹ nhàng rung nút, không tự mở)
