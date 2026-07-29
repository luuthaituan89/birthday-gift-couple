// Trái tim bay nhẹ nhàng ở nền trang chủ
const heartsLayer = document.getElementById('floatingHearts');
const heartEmojis = ['💗', '💖', '💕', '✨'];

function spawnHeart() {
  const heart = document.createElement('span');
  heart.className = 'qr-heart';
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
  heart.style.animationDuration = (6 + Math.random() * 5) + 's';
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}

setInterval(spawnHeart, 700);
for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 300);
