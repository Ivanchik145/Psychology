// Вопросы теста
const questions = [
  { q: "Насколько за последние 2 недели вы чувствовали грусть, пустоту или безнадёжность?", opts: "0–10" },
  { q: "Как часто теряли интерес к занятиям, которые раньше приносили удовольствие?", opts: "0–10" },
  { q: "Насколько трудно было засыпать, спать или просыпаться слишком рано?", opts: "0–10" },
  { q: "Оцените уровень усталости или нехватки энергии.", opts: "0–10" },
  { q: "Насколько вы чувствовали себя виноватым, бесполезным или «неправильным»?", opts: "0–10" },
  { q: "Насколько трудно было сосредоточиться на учёбе, чтении, играх?", opts: "0–10" },
  { q: "Насколько изменился ваш аппетит (стал заметно меньше или больше обычного)?", opts: "0–10" },
  { q: "Насколько часто ощущали сильную тревогу, панику, «ком в горле» или учащённое сердцебиение без причины?", opts: "0–10" },
  { q: "Насколько чувство одиночества мешало в обычные дни?", opts: "0–10" },
  { q: "Были ли мысли о том, чтобы причинить себе вред или уйти из жизни?", opts: "0–10" },
  { q: "Насколько раздражительность, вспышки злости мешали вам и окружающим?", opts: "0–10" },
  { q: "Насколько вы ощущали, что «всё валится из рук» и ничего не получается?", opts: "0–10" },
  { q: "Насколько сильно вы боялись, что случится что‑то плохое (даже если логически это маловероятно)?", opts: "0–10" },
  { q: "Насколько навязчивые мысли (ошибки, грязь, опасность) мешали спокойно жить?", opts: "0–10" },
  { q: "Насколько приходилось делать повторяющиеся действия (перепроверять, мыть, считать), чтобы стало спокойнее?", opts: "0–10" },
  { q: "Насколько после стрессового события вас преследовали воспоминания, кошмары, резкие реакции на похожие ситуации?", opts: "0–10" },
  { q: "Насколько ощущение «я как будто не здесь» или «всё вокруг ненастоящее» мешало в обычные дни?", opts: "0–10" },
  { q: "Насколько вы чувствовали, что не справляетесь с нагрузкой (учёба, дела, общение)?", opts: "0–10" },
  { q: "Насколько часто казалось, что вы «на грани» и вот‑вот сорвётесь?", opts: "0–10" },
  { q: "Насколько перепады настроения мешали обычным делам?", opts: "0–10" },
  { q: "Насколько снизилась радость от общения с близкими, даже если вы старались быть «нормальным»?", opts: "0–10" },
  { q: "Насколько вам было трудно принимать даже простые решения (что надеть, что съесть)?", opts: "0–10" },
  { q: "Насколько физические ощущения (напряжение в теле, головная боль, тяжесть в груди) беспокоили вас в последнее время?", opts: "0–10" },
  { q: "Насколько вы стали чаще откладывать дела, «залипать» в телефоне, чтобы не думать о проблемах?", opts: "0–10" },
  { q: "Насколько чувство вины или стыда мешало просить о помощи?", opts: "0–10" },
  { q: "Насколько вы чувствовали, что «никто не поймёт», и поэтому не рассказывали о своём состоянии?", opts: "0–10" },
  { q: "Насколько конфликты с близкими усиливали тревогу или подавленность?", opts: "0–10" },
  { q: "Насколько поддержка друзей и семьи помогала справляться с трудностями (если она есть)?", opts: "0–10" },
  { q: "Насколько вы могли остановиться и заметить: «сейчас мне тяжело»?", opts: "0–10" },
  { q: "Насколько у вас получалось делать хотя бы одно маленькое дело в день (встать, умыться, выйти на 5 минут)?", opts: "0–10" },
  { q: "За последнюю неделю вы избегали встреч с друзьями или семьёй, хотя раньше на них ходили охотно?", opts: "Да / Нет" },
  { q: "Часто ли вы отменяете планы в последний момент из‑за того, что «не хочется ни с кем общаться»?", opts: "Да / Нет" },
  { q: "Бывает ли, что вы специально выбираете маршрут, чтобы не проходить через людные места?", opts: "Да / Нет" },
  { q: "Чувствуете ли, что окружающие «слишком шумные», «слишком быстрые», и от этого хочется спрятаться?", opts: "Да / Нет" },
  { q: "Часто ли вам кажется, что люди смотрят на вас и оценивают?", opts: "Да / Нет" },
  { q: "Избегаете ли вы ситуаций, где нужно представиться, поздороваться или коротко поговорить?", opts: "Да / Нет" },
  { q: "Бывает ли, что вы не отвечаете на сообщения, потому что «не знаете, что написать»?", opts: "Да / Нет" },
  { q: "Часто ли вы переживаете, что в переписке вас неправильно поймут или высмеют?", opts: "Да / Нет" },
  { q: "Стараетесь ли не участвовать в общих обсуждениях (в классе, в чате), чтобы «не сказать глупость»?", opts: "Да / Нет" },
  { q: "Бывает ли, что после обычного разговора вы долго прокручиваете его в голове и ругаете себя за слова?", opts: "Да / Нет" },
  { q: "Часто ли вы чувствуете себя «лишним» в компании, даже если к вам хорошо относятся?", opts: "Да / Нет" },
  { q: "Кажется ли вам, что у других людей «настоящие» друзья, а к вам просто «терпимо относятся»?", opts: "Да / Нет" },
  { q: "Бывает ли, что вы соглашаетесь на то, чего не хотите, лишь бы «не портить отношения»?", opts: "Да / Нет" },
  { q: "Часто ли вы стараетесь не привлекать к себе внимания (не поднимать руку, не высказываться)?", opts: "Да / Нет" },
  { q: "Бывает ли так, что одиночество ощущается как «тяжесть», от которой сложно избавиться?", opts: "0–10" },
  { q: "Насколько часто вы чувствуете, что никто не замечает, как вам тяжело?", opts: "0–10" },
  { q: "Бывает ли, что желание побыть одному превращается в ощущение «меня никто не ждёт»?", opts: "0–10" },
  { q: "Часто ли вы сравниваете свою социальную жизнь с тем, что видите в соцсетях, и от этого становится хуже?", opts: "Да / Нет" },
  { q: "Были ли за последний месяц моменты, когда вы хотели обратиться за поддержкой, но не сделали этого?", opts: "Да / Нет" },
  { q: "Если сейчас станет очень тяжело, есть ли хотя бы один человек, которому вы могли бы написать «мне плохо, поговори со мной»?", opts: "Да / Нет" },
  { q: "Насколько сложно вам начинать разговор с новыми людьми, даже если хочется пообщаться?", opts: "0–10" },
  { q: "Часто ли вы чувствуете, что не можете подобрать слова, чтобы рассказать о себе и показаться «нормальным»?", opts: "0–10" },
  { q: "Насколько быстро вы привязываетесь к людям, с которыми общаетесь (друзья, партнёры, знакомые)?", opts: "0–10" },
  { q: "Насколько тяжело вы переживаете потерю контакта с человеком (переезд, ссора, прекращение общения)?", opts: "0–10" },
  { q: "Бывает ли, что после разрыва дружбы или отношений вы долго считаете себя «виноватым» или «недостаточно хорошим»?", opts: "0–10" },
  { q: "Насколько сильно страх снова разочаровать кого‑то мешает вам открываться новым людям?", opts: "0–10" },
  { q: "Часто ли вы думаете: «Если я покажу настоящие эмоции, от меня отвернутся»?", opts: "Да / Нет" },
  { q: "Бывает ли, что вы стараетесь быть «удобным» в общении, чтобы точно не оттолкнуть человека?", opts: "Да / Нет" },
  { q: "Насколько трудно вам говорить «нет»?", opts: "0–10" }
];

// Состояние приложения
let currentUser = null;
let isAdmin = false;
let testProgress = { currentQuestion: 0, answers: [] };

// Элементы DOM
const sections = document.querySelectorAll('section');
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const loginToggle = document.getElementById('loginToggle');
const registerToggle = document.getElementById('registerToggle');
const progressFill = document.getElementById('progressFill');
const questionContainer = document.getElementById('questionContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const profileInfo = document.getElementById('profileInfo');
const historyTable = document.getElementById('historyTable');
const adminList = document.getElementById('adminList');

// Переключение экранов
function showSection(id) {
  sections.forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Приветственная страница → регистрация
document.getElementById('startBtn').addEventListener('click', () => showSection('auth'));

// Переключение между регистрацией и входом
loginToggle.addEventListener('click', () => {
  registerForm.style.display = 'none';
  loginForm.style.display = 'block';
});
registerToggle.addEventListener('click', () => {
  loginForm.style.display = 'none';
  registerForm.style.display = 'block';
});

// Проверка email обычными средствами
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Регистрация (и секретный вход админа NO/NO/NO)
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));

  // Секретный вход администратора: все три поля = NO
  if (
    data.surname.trim().toUpperCase() === 'NO' &&
    data.name.trim().toUpperCase() === 'NO' &&
    data.email.trim().toUpperCase() === 'NO'
  ) {
    isAdmin = true;
    e.target.reset();
    renderAdminPanel();
    return;
  }

  // Для обычных пользователей все поля обязательные
  for (const field of ['surname', 'name', 'email', 'age', 'grade', 'password']) {
    if (!data[field] || !data[field].trim()) {
      alert('Заполните все поля!');
      return;
    }
  }
  if (!isValidEmail(data.email.trim())) {
    alert('Введите корректный email (например: ivanov@mail.ru)');
    return;
  }
  const age = Number(data.age);
  if (!Number.isInteger(age) || age < 7 || age > 100) {
    alert('Возраст должен быть числом от 7 до 100');
    return;
  }

  const res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      surname: data.surname.trim(),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      age: age,
      grade: data.grade.trim(),
      password: data.password
    })
  });
  const json = await res.json();

  if (!res.ok) {
    alert(json.error || 'Ошибка регистрации');
    return;
  }
  currentUser = { name: data.name.trim(), email: data.email.trim().toLowerCase() };
  e.target.reset();
  showSection('mainMenu');
});

// Вход
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));

  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: data.email.trim().toLowerCase(),
      password: data.password
    })
  });
  const json = await res.json();

  if (!res.ok) {
    alert(json.error || 'Неверный email или пароль');
    return;
  }
  currentUser = json.user;
  e.target.reset();
  showSection('mainMenu');
});

// Главное меню
document.getElementById('startTestBtn').addEventListener('click', () => showSection('testStart'));
document.getElementById('profileBtn').addEventListener('click', renderProfile);
document.getElementById('logoutBtn').addEventListener('click', () => {
  currentUser = null;
  isAdmin = false;
  location.reload();
});
document.getElementById('beginTestBtn').addEventListener('click', startTest);
document.getElementById('backToMenuBtn').addEventListener('click', () => showSection('mainMenu'));
document.getElementById('backToMainMenuBtn').addEventListener('click', () => showSection('mainMenu'));

// Количество вопросов на стартовом экране
document.getElementById('testCount').textContent = questions.length;

// Начало теста
function startTest() {
  testProgress = { currentQuestion: 0, answers: [] };
  renderQuestion();
  showSection('test');
}

// Рендер вопроса
function renderQuestion() {
  const q = questions[testProgress.currentQuestion];
  const container = document.getElementById('questionContainer');
  container.innerHTML = `
    <h3>${q.q}</h3>
    <div class="options">
      ${generateOptions(q.opts)}
    </div>
  `;

  updateProgress();

  prevBtn.disabled = testProgress.currentQuestion === 0;
  const isLast = testProgress.currentQuestion === questions.length - 1;
  nextBtn.textContent = isLast ? 'Завершить тест ✓' : 'Дальше →';
  nextBtn.disabled = true;

  // Восстанавливаем ранее выбранный ответ
  const saved = testProgress.answers[testProgress.currentQuestion];
  if (saved !== undefined) {
    const savedRadio = container.querySelector(`input[value="${saved}"]`);
    if (savedRadio) {
      savedRadio.checked = true;
      savedRadio.parentElement.classList.add('option-selected');
      nextBtn.disabled = false;
    }
  }

  // Обработчики вариантов ответа
  const radios = container.querySelectorAll('input[type="radio"]');
  radios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      testProgress.answers[testProgress.currentQuestion] = Number(e.target.value);
      nextBtn.disabled = false;

      radios.forEach(r => {
        const label = r.parentElement;
        if (r.checked) {
          label.classList.add('option-selected');
        } else {
          label.classList.remove('option-selected');
        }
      });
    });
  });
}

// Генерация вариантов ответа (0–10 или Да/Нет)
function generateOptions(type) {
  let html = '';
  if (type === '0–10') {
    for (let i = 0; i <= 10; i++) {
      html += `<label><input type="radio" name="answer" value="${i}"> <span>${i}</span></label>`;
    }
  } else if (type === 'Да / Нет') {
    html = `
      <label><input type="radio" name="answer" value="1"> <span>Да</span></label>
      <label><input type="radio" name="answer" value="0"> <span>Нет</span></label>
    `;
  }
  return html;
}

function updateProgress() {
  const percent = ((testProgress.currentQuestion + 1) / questions.length) * 100;
  progressFill.style.width = percent + '%';
}

// Навигация по вопросам
prevBtn.addEventListener('click', () => {
  if (testProgress.currentQuestion > 0) {
    testProgress.currentQuestion--;
    renderQuestion();
  }
});
nextBtn.addEventListener('click', () => {
  if (testProgress.currentQuestion < questions.length - 1) {
    testProgress.currentQuestion++;
    renderQuestion();
  } else {
    finishTest();
  }
});

// Завершение теста и подсчёт результата
function finishTest() {
  const totalScore = testProgress.answers.reduce((sum, val) => sum + (val || 0), 0);
  const maxScore = questions.length * 10;
  const percentage = (totalScore / maxScore) * 100;

  let title, text, recommendation = '';
  let showRecommendation = false;

  if (percentage < 30) {
    title = "Всё в порядке!";
    text = "Ты в норме, у тебя хорошее эмоциональное состояние.";
  } else if (percentage < 70) {
    title = "Стоит обратить внимание";
    text = "В целом всё нормально, но есть моменты, на которые стоит обратить внимание. Возможно, стоит задуматься о своих интересах или занятиях, которые приносят радость.";
  } else {
    title = "Важно позаботиться о себе";
    text = "Сейчас тебе может быть непросто. Лучше всего обратиться к психологу — это нормально и полезно.";
    recommendation = `
      <strong>Куда можно обратиться в Братске:</strong><br>
      • Школьный психолог (обратись к классному руководителю)<br>
      • Городская психологическая служба (уточни в поликлинике или на сайте администрации города)<br>
      • Телефон доверия для детей и подростков: 8‑800‑2000‑122 (бесплатно, анонимно)
    `;
    showRecommendation = true;
  }

  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultText').textContent = text;
  const recBox = document.getElementById('recommendationBox');
  recBox.innerHTML = recommendation;
  recBox.style.display = showRecommendation ? 'block' : 'none';

  saveResult(percentage, totalScore);
  showSection('results');
}

// Сохранение результата в базу
async function saveResult(percentage, totalScore) {
  if (!currentUser) return;
  await fetch('/api/save_result', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: currentUser.email,
      percentage: percentage,
      total_score: totalScore
    })
  });
}

// Профиль и история
async function renderProfile() {
  if (!currentUser) {
    alert('Сначала войди или зарегистрируйся!');
    showSection('auth');
    return;
  }
  profileInfo.textContent = `Привет, ${currentUser.name}! (${currentUser.email})`;
  const tbody = historyTable.querySelector('tbody');
  tbody.innerHTML = '<tr><td colspan="4">Загрузка…</td></tr>';

  const res = await fetch(`/api/history?email=${encodeURIComponent(currentUser.email)}`);
  const history = await res.json();

  tbody.innerHTML = '';
  if (!history.length) {
    tbody.innerHTML = '<tr><td colspan="4">Пока нет результатов тестов</td></tr>';
  } else {
    history.forEach(r => {
      const tr = document.createElement('tr');
      const date = r.date ? r.date.slice(0, 16).replace('T', ' ') : '—';
      tr.innerHTML = `
        <td>${date}</td>
        <td>${Math.round(r.percentage)}%</td>
        <td>${r.total_score}</td>
        <td><span class="status-badge cell ${r.status_color}">${r.status_text}</span></td>
      `;
      tbody.appendChild(tr);
    });
  }
  showSection('profile');
}

// Админ-панель: результаты с именами и состоянием
async function renderAdminPanel() {
  if (!isAdmin) {
    showSection('auth');
    return;
  }
  adminList.innerHTML = '<p>Загрузка…</p>';

  const res = await fetch('/api/admin/results');
  const results = await res.json();

  if (!results.length) {
    adminList.innerHTML = '<p>Пока нет результатов.</p>';
  } else {
    adminList.innerHTML = results.map(r => {
      const date = r.date ? r.date.slice(0, 16).replace('T', ' ') : '—';
      return `
        <div class="user-row">
          <strong>${r.surname} ${r.name}</strong> <span class="muted">(${r.email})</span><br>
          Результат: <strong>${Math.round(r.percentage)}%</strong> · Баллы: ${r.total_score} · ${date}<br>
          <span class="status-badge ${r.status_color}">${r.status_text}</span>
        </div>
      `;
    }).join('');
  }
  showSection('adminPanel');
}

document.getElementById('adminLogout').addEventListener('click', () => {
  isAdmin = false;
  location.reload();
});

// Инициализация: первой показываем приветственную страницу
showSection('welcome');
