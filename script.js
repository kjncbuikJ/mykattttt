const openBtn = document.getElementById("openBtn");
const questionBtn = document.getElementById("questionBtn");
const wrapper = document.querySelector(".wrapper");
const messageEl = document.getElementById("message");
const questionBox = document.getElementById("questionBox");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const usagi = document.getElementById("usagi");
const loveGif = document.getElementById("loveGif");

const text = `HEYYY KATTT BABYYY 💖

I just wanna say thank you for caring about me and cheering me up.
It might seem small, but it really means a lot to me.

I love talking to you… you make my days better.
I hope you stay in my life for a long time.

I know you’ve been busy, and I understand.
Just don’t forget about me too much 🥹

I’m trying to improve myself — my knowledge, my skills, and my future.
I’m working hard to get a scholarship… because I really want to see you.

Happy Valentine’s Day ❤️`;

let i = 0;

function typeWriter() {
  if (i < text.length) {
    messageEl.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 25);
  }
}

openBtn.onclick = () => {
  wrapper.classList.add("open");
  openBtn.style.display = "none";
  questionBtn.style.display = "inline-block";
  typeWriter();
};

questionBtn.onclick = () => {
  questionBox.style.display = "block";
};

yesBtn.onclick = () => {
  loveGif.classList.add("show");
  usagi.classList.add("show");
};

noBtn.onmouseover = () => {
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * window.innerHeight + "px";
  noBtn.style.left = Math.random() * window.innerWidth + "px";
};

/* Heart Rain */
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

for (let i = 0; i < 40; i++) {
  hearts.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 20 + 10,
    speed: Math.random() * 2 + 1
  });
}

function drawHeart(x, y, size) {
  ctx.fillStyle = "pink";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y - size, x - size, y - size, x - size, y);
  ctx.bezierCurveTo(x - size, y + size, x, y + size * 2, x, y + size * 2);
  ctx.bezierCurveTo(x, y + size * 2, x + size, y + size, x + size, y);
  ctx.bezierCurveTo(x + size, y - size, x, y - size, x, y);
  ctx.fill();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  hearts.forEach(h => {
    drawHeart(h.x, h.y, h.size);
    h.y += h.speed;

    if (h.y > canvas.height) {
      h.y = 0;
      h.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animate);
}

animate();
