const HIRAGANA_DATA = [
  { kana: 'あ', romaji: 'a', row: 0, col: 0 },
  { kana: 'い', romaji: 'i', row: 0, col: 1 },
  { kana: 'う', romaji: 'u', row: 0, col: 2 },
  { kana: 'え', romaji: 'e', row: 0, col: 3 },
  { kana: 'お', romaji: 'o', row: 0, col: 4 },
  { kana: 'か', romaji: 'ka', row: 1, col: 0 },
  { kana: 'き', romaji: 'ki', row: 1, col: 1 },
  { kana: 'く', romaji: 'ku', row: 1, col: 2 },
  { kana: 'け', romaji: 'ke', row: 1, col: 3 },
  { kana: 'こ', romaji: 'ko', row: 1, col: 4 },
  { kana: 'さ', romaji: 'sa', row: 2, col: 0 },
  { kana: 'し', romaji: 'shi', row: 2, col: 1 },
  { kana: 'す', romaji: 'su', row: 2, col: 2 },
  { kana: 'せ', romaji: 'se', row: 2, col: 3 },
  { kana: 'そ', romaji: 'so', row: 2, col: 4 },
  { kana: 'た', romaji: 'ta', row: 3, col: 0 },
  { kana: 'ち', romaji: 'chi', row: 3, col: 1 },
  { kana: 'つ', romaji: 'tsu', row: 3, col: 2 },
  { kana: 'て', romaji: 'te', row: 3, col: 3 },
  { kana: 'と', romaji: 'to', row: 3, col: 4 },
  { kana: 'な', romaji: 'na', row: 4, col: 0 },
  { kana: 'に', romaji: 'ni', row: 4, col: 1 },
  { kana: 'ぬ', romaji: 'nu', row: 4, col: 2 },
  { kana: 'ね', romaji: 'ne', row: 4, col: 3 },
  { kana: 'の', romaji: 'no', row: 4, col: 4 },
  { kana: 'は', romaji: 'ha', row: 5, col: 0 },
  { kana: 'ひ', romaji: 'hi', row: 5, col: 1 },
  { kana: 'ふ', romaji: 'fu', row: 5, col: 2 },
  { kana: 'へ', romaji: 'he', row: 5, col: 3 },
  { kana: 'ほ', romaji: 'ho', row: 5, col: 4 },
  { kana: 'ま', romaji: 'ma', row: 6, col: 0 },
  { kana: 'み', romaji: 'mi', row: 6, col: 1 },
  { kana: 'む', romaji: 'mu', row: 6, col: 2 },
  { kana: 'め', romaji: 'me', row: 6, col: 3 },
  { kana: 'も', romaji: 'mo', row: 6, col: 4 },
  { kana: 'や', romaji: 'ya', row: 7, col: 0 },
  { kana: 'ゆ', romaji: 'yu', row: 7, col: 2 },
  { kana: 'よ', romaji: 'yo', row: 7, col: 4 },
  { kana: 'ら', romaji: 'ra', row: 8, col: 0 },
  { kana: 'り', romaji: 'ri', row: 8, col: 1 },
  { kana: 'る', romaji: 'ru', row: 8, col: 2 },
  { kana: 'れ', romaji: 're', row: 8, col: 3 },
  { kana: 'ろ', romaji: 'ro', row: 8, col: 4 },
  { kana: 'わ', romaji: 'wa', row: 9, col: 0 },
  { kana: 'を', romaji: 'wo', row: 9, col: 3 },
  { kana: 'ん', romaji: 'n', row: 9, col: 4 }
];

const KATAKANA_DATA = [
  { kana: 'ア', romaji: 'a', row: 0, col: 0 },
  { kana: 'イ', romaji: 'i', row: 0, col: 1 },
  { kana: 'ウ', romaji: 'u', row: 0, col: 2 },
  { kana: 'エ', romaji: 'e', row: 0, col: 3 },
  { kana: 'オ', romaji: 'o', row: 0, col: 4 },
  { kana: 'カ', romaji: 'ka', row: 1, col: 0 },
  { kana: 'キ', romaji: 'ki', row: 1, col: 1 },
  { kana: 'ク', romaji: 'ku', row: 1, col: 2 },
  { kana: 'ケ', romaji: 'ke', row: 1, col: 3 },
  { kana: 'コ', romaji: 'ko', row: 1, col: 4 },
  { kana: 'サ', romaji: 'sa', row: 2, col: 0 },
  { kana: 'シ', romaji: 'shi', row: 2, col: 1 },
  { kana: 'ス', romaji: 'su', row: 2, col: 2 },
  { kana: 'セ', romaji: 'se', row: 2, col: 3 },
  { kana: 'ソ', romaji: 'so', row: 2, col: 4 },
  { kana: 'タ', romaji: 'ta', row: 3, col: 0 },
  { kana: 'チ', romaji: 'chi', row: 3, col: 1 },
  { kana: 'ツ', romaji: 'tsu', row: 3, col: 2 },
  { kana: 'テ', romaji: 'te', row: 3, col: 3 },
  { kana: 'ト', romaji: 'to', row: 3, col: 4 },
  { kana: 'ナ', romaji: 'na', row: 4, col: 0 },
  { kana: 'ニ', romaji: 'ni', row: 4, col: 1 },
  { kana: 'ヌ', romaji: 'nu', row: 4, col: 2 },
  { kana: 'ネ', romaji: 'ne', row: 4, col: 3 },
  { kana: 'ノ', romaji: 'no', row: 4, col: 4 },
  { kana: 'ハ', romaji: 'ha', row: 5, col: 0 },
  { kana: 'ヒ', romaji: 'hi', row: 5, col: 1 },
  { kana: 'フ', romaji: 'fu', row: 5, col: 2 },
  { kana: 'ヘ', romaji: 'he', row: 5, col: 3 },
  { kana: 'ホ', romaji: 'ho', row: 5, col: 4 },
  { kana: 'マ', romaji: 'ma', row: 6, col: 0 },
  { kana: 'ミ', romaji: 'mi', row: 6, col: 1 },
  { kana: 'ム', romaji: 'mu', row: 6, col: 2 },
  { kana: 'メ', romaji: 'me', row: 6, col: 3 },
  { kana: 'モ', romaji: 'mo', row: 6, col: 4 },
  { kana: 'ヤ', romaji: 'ya', row: 7, col: 0 },
  { kana: 'ユ', romaji: 'yu', row: 7, col: 2 },
  { kana: 'ヨ', romaji: 'yo', row: 7, col: 4 },
  { kana: 'ラ', romaji: 'ra', row: 8, col: 0 },
  { kana: 'リ', romaji: 'ri', row: 8, col: 1 },
  { kana: 'ル', romaji: 'ru', row: 8, col: 2 },
  { kana: 'レ', romaji: 're', row: 8, col: 3 },
  { kana: 'ロ', romaji: 'ro', row: 8, col: 4 },
  { kana: 'ワ', romaji: 'wa', row: 9, col: 0 },
  { kana: 'ヲ', romaji: 'wo', row: 9, col: 3 },
  { kana: 'ン', romaji: 'n', row: 9, col: 4 }
];

const ROW_NAMES = ['あ行', 'か行', 'さ行', 'た行', 'な行', 'は行', 'ま行', 'や行', 'ら行', 'わ行'];

const STORAGE_KEY = 'kana_practice_stats';

let stats = {};
let practiceQueue = [];
let currentKanaIndex = 0;
let sessionResults = [];
let isPracticing = false;

function loadStats() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      stats = JSON.parse(saved);
    } catch (e) {
      stats = {};
    }
  }
  if (!stats.hiragana) stats.hiragana = {};
  if (!stats.katakana) stats.katakana = {};
}

function saveStats() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function getKanaAccuracy(type, kana) {
  const s = stats[type][kana];
  if (!s || s.total === 0) return null;
  return s.correct / s.total;
}

function updateKanaStat(type, kana, isCorrect) {
  if (!stats[type][kana]) {
    stats[type][kana] = { correct: 0, total: 0 };
  }
  stats[type][kana].total++;
  if (isCorrect) {
    stats[type][kana].correct++;
  }
  saveStats();
}

function getColorForAccuracy(accuracy) {
  if (accuracy === null) return '#cccccc';
  const r = Math.round(255 * (1 - accuracy));
  const g = Math.round(255 * accuracy);
  return `rgb(${r}, ${g}, 68)`;
}

function initRowSelector() {
  const select = document.getElementById('rowSelect');
  ROW_NAMES.forEach((name, index) => {
    const option = document.createElement('option');
    option.value = index.toString();
    option.textContent = name;
    select.appendChild(option);
  });
}

function buildPracticeQueue() {
  const kanaType = document.querySelector('input[name="kanaType"]:checked').value;
  const rowValue = document.getElementById('rowSelect').value;

  let candidates = [];

  if (kanaType === 'hiragana' || kanaType === 'mixed') {
    HIRAGANA_DATA.forEach(k => {
      if (rowValue === 'all' || k.row === parseInt(rowValue)) {
        candidates.push({ ...k, type: 'hiragana' });
      }
    });
  }

  if (kanaType === 'katakana' || kanaType === 'mixed') {
    KATAKANA_DATA.forEach(k => {
      if (rowValue === 'all' || k.row === parseInt(rowValue)) {
        candidates.push({ ...k, type: 'katakana' });
      }
    });
  }

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  return candidates;
}

function startPractice() {
  practiceQueue = buildPracticeQueue();
  if (practiceQueue.length === 0) {
    alert('没有可选的假名，请调整练习设置');
    return;
  }

  currentKanaIndex = 0;
  sessionResults = [];
  isPracticing = true;

  document.getElementById('practiceArea').style.display = 'block';
  document.getElementById('resultArea').style.display = 'none';
  document.getElementById('startBtn').disabled = true;
  document.getElementById('stopBtn').disabled = false;
  document.getElementById('currentCount').textContent = '0';
  document.getElementById('totalCount').textContent = practiceQueue.length;

  showCurrentKana();
  document.getElementById('inputField').focus();
}

function stopPractice() {
  isPracticing = false;
  document.getElementById('practiceArea').style.display = 'none';
  document.getElementById('startBtn').disabled = false;
  document.getElementById('stopBtn').disabled = true;
  showResults();
  drawChart();
}

function showCurrentKana() {
  if (currentKanaIndex >= practiceQueue.length) {
    stopPractice();
    return;
  }
  const current = practiceQueue[currentKanaIndex];
  document.getElementById('kanaDisplay').textContent = current.kana;
  document.getElementById('inputField').value = '';
  document.getElementById('feedback').textContent = '';
  document.getElementById('feedback').className = 'feedback';
  document.getElementById('currentCount').textContent = currentKanaIndex.toString();
  document.getElementById('inputField').focus();
}

function checkAnswer() {
  if (!isPracticing) return;

  const input = document.getElementById('inputField').value.trim().toLowerCase();
  const current = practiceQueue[currentKanaIndex];
  const feedback = document.getElementById('feedback');

  if (input === '') return;

  const isCorrect = input === current.romaji;

  if (isCorrect) {
    feedback.textContent = '✓ 正确！';
    feedback.className = 'feedback correct';
  } else {
    feedback.textContent = `✗ 错误！正确答案: ${current.romaji}`;
    feedback.className = 'feedback incorrect';
  }

  updateKanaStat(current.type, current.kana, isCorrect);
  sessionResults.push({
    ...current,
    isCorrect,
    userInput: input
  });

  currentKanaIndex++;
  setTimeout(showCurrentKana, 800);
}

function showResults() {
  if (sessionResults.length === 0) return;

  const correctCount = sessionResults.filter(r => r.isCorrect).length;
  const accuracy = (correctCount / sessionResults.length * 100).toFixed(1);
  document.getElementById('totalAccuracy').textContent = accuracy + '%';

  const sessionKanaStats = {};
  sessionResults.forEach(r => {
    const key = `${r.type}-${r.kana}`;
    if (!sessionKanaStats[key]) {
      sessionKanaStats[key] = {
        kana: r.kana,
        romaji: r.romaji,
        type: r.type,
        correct: 0,
        total: 0
      };
    }
    sessionKanaStats[key].total++;
    if (r.isCorrect) {
      sessionKanaStats[key].correct++;
    }
  });

  const sessionStatsArray = Object.values(sessionKanaStats).map(s => ({
    ...s,
    accuracy: s.correct / s.total
  }));

  sessionStatsArray.sort((a, b) => a.accuracy - b.accuracy);
  const weakest = sessionStatsArray.slice(0, 5);

  const list = document.getElementById('weakestList');
  list.innerHTML = '';
  weakest.forEach(w => {
    const li = document.createElement('li');
    const typeLabel = w.type === 'hiragana' ? '平' : '片';
    li.innerHTML = `
      <div class="kana-info">
        <span class="kana-char">${w.kana}</span>
        <span class="romaji">${w.romaji} (${typeLabel})</span>
      </div>
      <span class="accuracy">${(w.accuracy * 100).toFixed(0)}%</span>
    `;
    list.appendChild(li);
  });

  if (weakest.length === 0) {
    const li = document.createElement('li');
    li.textContent = '本次练习没有答错的假名，太棒了！';
    list.appendChild(li);
  }

  document.getElementById('resultArea').style.display = 'block';
}

function drawChart() {
  const canvas = document.getElementById('kanaChart');
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  const cellWidth = width / 5;
  const cellHeight = height / 10;
  const padding = 4;

  HIRAGANA_DATA.forEach(k => {
    const x = k.col * cellWidth;
    const y = k.row * cellHeight;
    const acc = getKanaAccuracy('hiragana', k.kana);
    const color = getColorForAccuracy(acc);

    ctx.fillStyle = color;
    ctx.fillRect(x + padding, y + padding, cellWidth - padding * 2, cellHeight - padding * 2);

    ctx.fillStyle = '#333';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(k.kana, x + cellWidth / 2, y + cellHeight / 2 - 8);

    ctx.font = '12px sans-serif';
    ctx.fillStyle = '#666';
    ctx.fillText(k.romaji, x + cellWidth / 2, y + cellHeight / 2 + 18);
  });

  ctx.strokeStyle = '#999';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cellWidth, 0);
    ctx.lineTo(i * cellWidth, height);
    ctx.stroke();
  }
  for (let i = 0; i <= 10; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * cellHeight);
    ctx.lineTo(width, i * cellHeight);
    ctx.stroke();
  }
}

function resetData() {
  if (confirm('确定要重置所有练习数据吗？此操作不可撤销。')) {
    localStorage.removeItem(STORAGE_KEY);
    stats = { hiragana: {}, katakana: {} };
    drawChart();
    alert('数据已重置');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadStats();
  initRowSelector();
  drawChart();

  document.getElementById('startBtn').addEventListener('click', startPractice);
  document.getElementById('stopBtn').addEventListener('click', stopPractice);
  document.getElementById('resetBtn').addEventListener('click', resetData);

  document.getElementById('inputField').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      checkAnswer();
    }
  });

  document.querySelectorAll('input[name="kanaType"]').forEach(radio => {
    radio.addEventListener('change', drawChart);
  });
});
