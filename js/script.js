// Name and message from the link
const to = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 30);
const key = to.toLowerCase().replace(/[\s_]+/g, "-");
const person = Object.prototype.hasOwnProperty.call(MESSAGES, key) ? MESSAGES[key] : null;

document.getElementById("name").textContent = person ? person.name : to || "Friend";
document.getElementById("text").textContent = person ? person.message : DEFAULT_MESSAGE;

// Tree lights
const spots = [[150,85],[132,118],[170,125],[115,148],[150,150],[185,147],[125,190],[165,195],[195,220],[98,228],
  [145,232],[175,255],[110,275],[150,285],[208,290],[75,325],[125,322],[172,325],[228,328]];
const colors = ["#ff5a5f", "#ffd36b", "#6ec6ff", "#ffffff"];

spots.forEach(([x, y], i) => {
  const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  dot.setAttribute("cx", x);
  dot.setAttribute("cy", y);
  dot.setAttribute("r", 5);
  dot.setAttribute("fill", colors[i % colors.length]);
  dot.style.animationDelay = `${Math.random()}s`;
  document.getElementById("lights").appendChild(dot);
});

// Snow and sparkles
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

const snow = Array.from({ length: 100 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 2.5 + 1,
  speed: Math.random() + 0.5
}));
let sparks = [];

function burst(x, y, count) {
  for (let i = 0; i < count; i++) {
    sparks.push({ x, y, vx: (Math.random() - 0.5) * 8, vy: (Math.random() - 0.5) * 8, life: 1 });
  }
}

function circle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  snow.forEach(f => {
    f.y += f.speed;
    f.x += Math.sin(f.y / 40) * 0.4;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    circle(f.x, f.y, f.r, "rgba(255,255,255,0.8)");
  });

  sparks = sparks.filter(s => s.life > 0);
  sparks.forEach(s => {
    s.x += s.vx;
    s.y += s.vy;
    s.life -= 0.02;
    circle(s.x, s.y, 3 * Math.max(s.life, 0), "#ffd36b");
  });

  requestAnimationFrame(draw);
}
draw();

// Open the gift
document.getElementById("gift").addEventListener("click", e => {
  const box = e.currentTarget.getBoundingClientRect();
  document.body.classList.add("open");
  burst(box.left + box.width / 2, box.top + box.height / 2, 120);
  setInterval(() => burst(Math.random() * canvas.width, Math.random() * canvas.height * 0.6, 12), 900);
});

document.addEventListener("click", e => {
  if (document.body.classList.contains("open") && e.detail) burst(e.clientX, e.clientY, 20);
});