let activeYear = "2025";
let activeIndex = 0;
let selectedTile = null;
let answers = {};
let checked = {};

const years = [...new Set(TASKS.map(t => t.year))].sort((a,b)=>b-a);
const yearTabs = document.getElementById('yearTabs');
const taskList = document.getElementById('taskList');
const taskCard = document.getElementById('taskCard');
const answerBox = document.getElementById('answerBox');
const scorePill = document.getElementById('scorePill');

document.getElementById('resetBtn').addEventListener('click', () => {
  if(!confirm('Reset all answers?')) return;
  answers = {}; checked = {}; selectedTile = null;
  renderAll();
});

function keyFor(task){ return `${task.year}-${task.q}-${task.title}`; }
function tasksForYear(){ return TASKS.filter(t => t.year === activeYear); }

function renderAll(){ renderTabs(); renderTaskList(); renderTask(); updateScore(); }

function renderTabs(){
  yearTabs.innerHTML = '';
  years.forEach(y => {
    const btn = document.createElement('button');
    btn.textContent = `June ${y}`;
    btn.className = y === activeYear ? 'active' : '';
    btn.onclick = () => { activeYear = y; activeIndex = 0; selectedTile = null; renderAll(); };
    yearTabs.appendChild(btn);
  });
}

function renderTaskList(){
  taskList.innerHTML = '';
  tasksForYear().forEach((task, i) => {
    const btn = document.createElement('button');
    const k = keyFor(task);
    btn.className = 'task-btn' + (i === activeIndex ? ' active' : '') + (checked[k] ? ' done' : '');
    btn.innerHTML = `<strong>${task.q} – ${task.topic}</strong><span>${task.title}</span>${checked[k] ? '<span class="mini">checked</span>' : ''}`;
    btn.onclick = () => { activeIndex = i; selectedTile = null; renderTask(); renderTaskList(); };
    taskList.appendChild(btn);
  });
}

function blankCount(task){ return task.blanks.length; }
function getAnswerArray(task){
  const k = keyFor(task);
  if(!answers[k]) answers[k] = Array(blankCount(task)).fill('');
  return answers[k];
}

function renderTask(){
  const task = tasksForYear()[activeIndex];
  const k = keyFor(task);
  const ans = getAnswerArray(task);
  answerBox.innerHTML = '<p class="muted">Check your answer or choose “Show answer” to see the explanation.</p>';
  let code = task.code;
  for(let i=0;i<task.blanks.length;i++){
    const value = ans[i];
    const cls = value ? 'blank filled' : 'blank';
    const label = value ? escapeHtml(value) : `<span class="blank-label">blank ${i+1}</span>`;
    code = code.replace(`[[blank${i+1}]]`, `<span class="${cls}" data-blank="${i}" draggable="false">${label}</span>`);
  }
  const usedCounts = {};
  ans.forEach(v => { if(v) usedCounts[v] = (usedCounts[v]||0)+1; });
  const tiles = task.tiles.map((tile, i) => `<button class="tile" draggable="true" data-tile="${escapeAttr(tile)}" data-tile-index="${i}">${escapeHtml(tile)}</button>`).join('');
  taskCard.innerHTML = `
    <div class="q-meta">
      <span class="badge">${task.paper}</span><span class="badge">${task.q}</span><span class="badge">${task.topic}</span>
      <a class="source-link" href="${task.pdf}" target="_blank">View source PDF</a>
    </div>
    <h2>${task.title}</h2>
    <div class="context"><strong>Context:</strong> ${task.context}</div>
    <div class="codebox">${code}</div>
    <div class="tile-bank"><h3>Drag or tap these code tiles</h3><div class="tiles">${tiles}</div></div>
    <div class="controls">
      <button class="primary" id="checkBtn">Check</button>
      <button class="secondary" id="showBtn">Show answer</button>
      <button class="ghost" id="clearBtn">Clear this question</button>
      <button class="ghost" id="nextBtn">Next</button>
    </div>
    <div id="resultBox"></div>
  `;
  wireTaskEvents(task);
  if(checked[k]) showResult(task, false);
}

function wireTaskEvents(task){
  document.querySelectorAll('.tile').forEach(tile => {
    tile.addEventListener('click', () => {
      document.querySelectorAll('.tile').forEach(t => t.classList.remove('selected'));
      selectedTile = tile.dataset.tile;
      tile.classList.add('selected');
    });
    tile.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', tile.dataset.tile);
    });
  });
  document.querySelectorAll('.blank').forEach(blank => {
    blank.addEventListener('click', () => {
      if(selectedTile) fillBlank(task, Number(blank.dataset.blank), selectedTile);
      else fillBlank(task, Number(blank.dataset.blank), '');
    });
    blank.addEventListener('dragover', e => e.preventDefault());
    blank.addEventListener('drop', e => {
      e.preventDefault();
      fillBlank(task, Number(blank.dataset.blank), e.dataTransfer.getData('text/plain'));
    });
  });
  document.getElementById('checkBtn').onclick = () => { checked[keyFor(task)] = true; showResult(task, true); renderTaskList(); updateScore(); };
  document.getElementById('showBtn').onclick = () => showAnswer(task);
  document.getElementById('clearBtn').onclick = () => { answers[keyFor(task)] = Array(blankCount(task)).fill(''); checked[keyFor(task)] = false; selectedTile = null; renderTask(); renderTaskList(); updateScore(); };
  document.getElementById('nextBtn').onclick = () => { activeIndex = (activeIndex + 1) % tasksForYear().length; selectedTile = null; renderTask(); renderTaskList(); };
}

function fillBlank(task, index, value){
  const arr = getAnswerArray(task);
  arr[index] = value;
  selectedTile = null;
  renderTask();
}

function showResult(task, updateBlanks){
  const k = keyFor(task);
  const arr = getAnswerArray(task);
  const correct = arr.every((v,i) => normalise(v) === normalise(task.blanks[i]));
  const result = document.getElementById('resultBox');
  if(result){
    result.className = 'result ' + (correct ? 'good' : 'bad');
    result.innerHTML = correct ? '<strong>Correct.</strong> Well done.' : '<strong>Not quite.</strong> Check the highlighted blanks or use Show answer.';
  }
  document.querySelectorAll('.blank').forEach((b, i) => {
    b.classList.remove('correct','incorrect');
    if(arr[i]) b.classList.add(normalise(arr[i]) === normalise(task.blanks[i]) ? 'correct' : 'incorrect');
  });
  answerBox.innerHTML = `<p><strong>${correct ? 'Correct' : 'Review this one'}</strong></p><p>${task.explanation}</p><div class="fact"><strong>OCR fact / misconception:</strong> ${task.fact}</div>`;
}

function showAnswer(task){
  answers[keyFor(task)] = [...task.blanks];
  checked[keyFor(task)] = true;
  renderTask();
  showResult(task, false);
  answerBox.innerHTML = `<p><strong>Answer</strong></p><div class="answer-code">${escapeHtml(task.blanks.map((b,i)=>`Blank ${i+1}: ${b}`).join('\n'))}</div><p>${task.explanation}</p><div class="fact"><strong>OCR fact / misconception:</strong> ${task.fact}</div>`;
  renderTaskList(); updateScore();
}

function updateScore(){
  const totalChecked = Object.values(checked).filter(Boolean).length;
  let correct = 0;
  TASKS.forEach(t => {
    const k = keyFor(t);
    if(checked[k]){
      const arr = getAnswerArray(t);
      if(arr.every((v,i)=>normalise(v)===normalise(t.blanks[i]))) correct++;
    }
  });
  scorePill.textContent = `${correct} correct / ${totalChecked} checked`;
}

function normalise(s){ return String(s||'').replace(/\s+/g,' ').trim().toLowerCase(); }
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); }
function escapeAttr(s){ return escapeHtml(s).replace(/"/g,'&quot;'); }

renderAll();
