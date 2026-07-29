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

// ===== Xuất thiệp ra PDF =====
const pdfBtn = document.getElementById('pdfBtn');
const pdfCard = document.getElementById('pdfCard');

function downloadCardAsPdf() {
  if (typeof html2canvas !== 'function' || !window.jspdf) {
    alert('Không tải được thư viện xuất PDF. Kiểm tra lại kết nối mạng rồi thử lại nhé.');
    return;
  }
  if (pdfBtn.classList.contains('loading')) return; // tránh bấm nhiều lần liên tiếp

  pdfBtn.classList.add('loading');

  html2canvas(pdfCard, { scale: 2, useCORS: true, backgroundColor: null })
    .then((canvas) => {
      const { jsPDF } = window.jspdf;
      const imgData = canvas.toDataURL('image/png');

      // Giữ đúng tỉ lệ khung hình của tấm thiệp khi xuất ra trang PDF
      const widthMM = 148; // khổ A5 chiều ngang, cho vừa tay cầm/in
      const heightMM = widthMM * (canvas.height / canvas.width);

      const doc = new jsPDF({
        orientation: heightMM > widthMM ? 'portrait' : 'landscape',
        unit: 'mm',
        format: [widthMM, heightMM],
      });

      doc.addImage(imgData, 'PNG', 0, 0, widthMM, heightMM);
      doc.save('thiep-sinh-nhat.pdf');
    })
    .catch((err) => {
      console.error('Lỗi xuất PDF:', err);
      alert('Có lỗi khi tạo PDF, thử lại nhé.');
    })
    .finally(() => {
      pdfBtn.classList.remove('loading');
    });
}

pdfBtn.addEventListener('click', downloadCardAsPdf);

// Tự động gợi ý mở màn sau vài giây nếu người dùng chưa bấm (nhẹ nhàng rung nút, không tự mở)
