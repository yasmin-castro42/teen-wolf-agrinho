// ===== LUCIDE ICONS =====
lucide.createIcons();

// ===== MOBILE MENU =====
const menuBtn = document.getElementById('menuBtn');
const closeMenuBtn = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
closeMenuBtn.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileLinks.forEach(link => link.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ===== STARS BACKGROUND =====
const starsContainer = document.getElementById('starsContainer');
for (let i = 0; i < 120; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.setProperty('--duration', (1 + Math.random() * 3) + 's');
  star.style.animationDelay = Math.random() * 3 + 's';
  star.style.width = (1 + Math.random() * 2) + 'px';
  star.style.height = star.style.width;
  starsContainer.appendChild(star);
}

// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = canvas.parentElement.offsetWidth;
  canvas.height = canvas.parentElement.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedY = -Math.random() * 0.5 - 0.1;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.life = 0;
    this.maxLife = 200 + Math.random() * 300;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life++;
    if (this.life > this.maxLife || this.y < 0) this.reset();
  }
  draw() {
    const fadeRatio = this.life < 50 ? this.life / 50 : this.life > this.maxLife - 50 ? (this.maxLife - this.life) / 50 : 1;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(212, 160, 23, ${this.opacity * fadeRatio})`;
    ctx.fill();
  }
}

for (let i = 0; i < 50; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// ===== PROGRESS BARS =====
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.progress-fill');
      bars.forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.width; }, 300);
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.progress-fill').forEach(bar => {
  progressObserver.observe(bar.closest('.card-wolf') || bar.parentElement);
});

// ===== QUIZ =====
const quizData = [
  {
    question: "Qual porcentagem dos alimentos consumidos no Brasil vem da agricultura familiar?",
    options: ["30%", "50%", "70%", "90%"],
    correct: 2,
    explanation: "Cerca de 70% dos alimentos que chegam à mesa dos brasileiros são produzidos pela agricultura familiar!"
  },
  {
    question: "Em que ano o MST foi fundado?",
    options: ["1979", "1984", "1990", "1995"],
    correct: 1,
    explanation: "O MST foi fundado em 1984, na cidade de Cascavel, no Paraná — o mesmo estado do concurso Agrinho!"
  },
  {
    question: "Na série Teen Wolf, o que o Nemeton representa para a cidade de Beacon Hills?",
    options: ["Uma arma secreta", "Uma árvore sagrada e fonte de poder", "O nome da escola", "Uma poção mágica"],
    correct: 1,
    explanation: "O Nemeton é uma árvore sagrada que serve como fonte de poder sobrenatural, assim como as árvores são fonte de vida no campo!"
  },
  {
    question: "Qual é a principal característica de um True Alpha em Teen Wolf?",
    options: ["Força bruta", "Riqueza", "Liderança pela força do caráter", "Velocidade"],
    correct: 2,
    explanation: "Um True Alpha, como Scott, conquista a liderança pela força do caráter e não pela violência — assim como os movimentos sociais conquistam direitos pela organização!"
  },
  {
    question: "O que são sementes crioulas?",
    options: [
      "Sementes modificadas em laboratório",
      "Sementes tradicionais mantidas pelos agricultores gerações",
      "Sementes importadas de outros países",
      "Sementes que só crescem na lua cheia"
    ],
    correct: 1,
    explanation: "Sementes crioulas são variedades tradicionais preservadas pelos agricultores familiares ao longo de gerações, garantindo biodiversidade e soberania alimentar!"
  }
];

let currentQ = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  answered = false;
  const q = quizData[currentQ];
  document.getElementById('questionText').textContent = q.question;
  document.getElementById('qCurrent').textContent = currentQ + 1;
  document.getElementById('quizProgress').style.width = ((currentQ + 1) / quizData.length * 100) + '%';

  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option w-full text-left flex items-center gap-3';
    btn.innerHTML = `
      <span class="w-8 h-8 rounded-full border border-wolf-gold/30 flex items-center justify-center text-sm font-semibold text-wolf-gold shrink-0">${String.fromCharCode(65 + i)}</span>
      <span class="text-gray-300 text-sm">${opt}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    container.appendChild(btn);
  });

  document.getElementById('feedback').classList.add('hidden');
  document.getElementById('nextBtn').classList.add('hidden');
}

function selectAnswer(index, btn) {
  if (answered) return;
  answered = true;

  const q = quizData[currentQ];
  const allBtns = document.querySelectorAll('.quiz-option');

  if (index === q.correct) {
    btn.classList.add('correct');
    score++;
    document.getElementById('score').textContent = score;
    showFeedback(true, q.explanation);
  } else {
    btn.classList.add('wrong');
    allBtns[q.correct].classList.add('correct');
    showFeedback(false, q.explanation);
  }

  if (currentQ < quizData.length - 1) {
    document.getElementById('nextBtn').classList.remove('hidden');
  } else {
    setTimeout(showResult, 2000);
  }
}

function showFeedback(isCorrect, explanation) {
  const fb = document.getElementById('feedback');
  fb.classList.remove('hidden');
  fb.className = `mt-6 p-4 rounded-xl ${isCorrect ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'}`;
  fb.innerHTML = `
    <div class="flex items-start gap-3">
      <i data-lucide="${isCorrect ? 'check-circle' : 'x-circle'}" class="w-5 h-5 ${isCorrect ? 'text-emerald-400' : 'text-red-400'} shrink-0 mt-0.5"></i>
      <div>
        <p class="font-semibold ${isCorrect ? 'text-emerald-400' : 'text-red-400'} text-sm mb-1">${isCorrect ? 'Instinto afiado! 🐺' : 'Quase lá!'}</p>
        <p class="text-gray-400 text-sm">${explanation}</p>
      </div>
    </div>
  `;
  lucide.createIcons();
}

document.getElementById('nextBtn').addEventListener('click', () => {
  currentQ++;
  loadQuestion();
});

function showResult() {
  document.getElementById('quizContainer').classList.add('hidden');
  const result = document.getElementById('quizResult');
  result.classList.remove('hidden');

  const texts = [
    { text: "0/5 — Filhote de Lobo", desc: "Você ainda está descobrindo sua natureza. Estude mais sobre agricultura familiar e o MST!" },
    { text: "1/5 — Lobo Omega", desc: "Você está começando a encontrar o caminho. Continue aprendendo!" },
    { text: "2/5 — Lobo Beta", desc: "Você já tem conhecimento, mas pode evoluir mais. A alcatéia precisa de você!" },
    { text: "3/5 — Lobo Delta", desc: "Bom instinto! Você está no caminho certo para se tornar um Alpha." },
    { text: "4/5 — Quase True Alpha", desc: "Impressionante! Você quase alcançou o topo da alcatéia!" },
    { text: "5/5 — True Alpha! 🐺👑", desc: "Você é um True Alpha do conhecimento! Assim como Scott McCall, você lidera pela sabedoria!" }
  ];

  document.getElementById('resultText').textContent = texts[score].text;
  document.getElementById('resultDesc').textContent = texts[score].desc;
}

function resetQuiz() {
  currentQ = 0;
  score = 0;
  document.getElementById('score').textContent = 0;
  document.getElementById('quizContainer').classList.remove('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  loadQuestion();
}

loadQuestion();

// ===== PACT SYSTEM =====
let signedPacts = new Set();

function signPact(id) {
  const el = document.getElementById('pact' + id);
  if (signedPacts.has(id)) {
    signedPacts.delete(id);
    el.style.borderColor = 'rgba(212, 160, 23, 0.15)';
    el.querySelector('.text-xs').textContent = 'Clique para assinar';
  } else {
    signedPacts.add(id);
    el.style.borderColor = 'rgba(212, 160, 23, 0.6)';
    el.querySelector('.text-xs').textContent = '✓ Pacto assinado!';
    showToast(`Pacto assinado! Você é parte da alcatéia! 🐺`);
  }
  document.getElementById('pactCount').textContent = signedPacts.size;

  if (signedPacts.size === 3) {
    setTimeout(() => showToast('Você assinou todos os pactos! True Alpha! 🐺👑'), 500);
  }
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== NAV SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 100) {
    nav.style.background = 'rgba(8, 12, 8, 0.95)';
  } else {
    nav.style.background = 'rgba(8, 12, 8, 0.8)';
  }
});