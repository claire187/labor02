import { LEVELS } from "./questions.js";
import { createMedalCanvas, downloadCanvasPng } from "./medal.js";

const app = document.getElementById("app");
const modalRoot = document.getElementById("modalRoot");

const STORAGE_KEY = "labor-camp-progress-v1";

const state = loadState();

renderHome();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    return { ...freshState(), ...parsed };
  } catch {
    return freshState();
  }
}

function freshState() {
  return {
    scores: Object.fromEntries(LEVELS.map((l) => [l.id, 0])),
    completed: Object.fromEntries(LEVELS.map((l) => [l.id, false])),
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetProgress() {
  const fresh = freshState();
  state.scores = fresh.scores;
  state.completed = fresh.completed;
  saveState();
}

function renderFrame({ titleRight, body }) {
  app.innerHTML = "";
  const frame = document.createElement("div");
  frame.className = "frame";
  frame.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <h1>五育劳动趣味闯关营</h1>
        <p>以劳树德·以劳增智·以劳强体·以劳育美</p>
      </div>
      <div class="pill"><span class="dot"></span><span>${titleRight}</span></div>
    </header>
    <main class="content"></main>
  `;
  frame.querySelector(".content").appendChild(body);
  app.appendChild(frame);
}

function renderHome() {
  const body = document.createElement("div");
  const totalDone = Object.values(state.completed).filter(Boolean).length;
  body.innerHTML = `
    <div class="rules">
      <b>闯关规则：</b>共四关，每关 8 题。答题后即时反馈对错与知识点提示。<br/>
      <b>勋章奖励：</b>完成全部关卡即可获得 <b>勤劳小达人</b>；若四关全优满分，将解锁 <b>五育劳动之星</b>（可保存图片）。
    </div>
    <section class="home-grid" id="homeGrid"></section>
  `;

  const grid = body.querySelector("#homeGrid");
  LEVELS.forEach((level) => {
    const done = state.completed[level.id];
    const score = state.scores[level.id] ?? 0;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-hero">
        <img src="${level.hero}" alt="${level.name}" />
      </div>
      <div class="card-body">
        <h3 class="card-title">${labelShort(level)} <small>${done ? `已完成 ${score}/8` : "8题挑战"}</small></h3>
        <p class="card-desc">${level.tagline}</p>
        <button class="btn ${done ? "btn-warm" : "btn-primary"}">${homeButtonText(level.id, done)}</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => startLevel(level.id));
    grid.appendChild(card);
  });

  if (totalDone === LEVELS.length) {
    const toSummary = document.createElement("div");
    toSummary.style.marginTop = "16px";
    const btn = document.createElement("button");
    btn.className = "btn btn-warm";
    btn.textContent = "查看全部通关汇总页";
    btn.addEventListener("click", renderSummary);
    toSummary.appendChild(btn);
    body.appendChild(toSummary);
  }

  renderFrame({ titleRight: `已通关 ${totalDone}/${LEVELS.length}`, body });
}

function labelShort(level) {
  // 去掉 “｜xx关卡”
  return level.name.split("｜")[0] || level.name;
}

function homeButtonText(id, done) {
  const map = {
    de: "【德行关卡 进入挑战】",
    zhi: "【智慧关卡 进入挑战】",
    ti: "【体魄关卡 进入挑战】",
    mei: "【美育关卡 进入挑战】",
  };
  return done ? "重新挑战" : map[id] || "进入挑战";
}

function startLevel(levelId) {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level) return;

  const session = {
    levelId,
    index: 0,
    correct: 0,
  };

  renderLevel(session);
}

function renderLevel(session) {
  const level = LEVELS.find((l) => l.id === session.levelId);
  const total = level.questions.length;
  const remaining = total - session.index;
  const q = level.questions[session.index];

  const body = document.createElement("div");
  body.className = "level-layout";

  // 主题面板
  const mainPanel = document.createElement("section");
  mainPanel.className = "panel";
  mainPanel.innerHTML = `
    <div class="panel-head">
      <h2>${level.name}</h2>
      <span class="pill"><span class="dot"></span><span>剩余答题数：${remaining}</span></span>
    </div>
    <div class="panel-body">
      <p class="question-text">${session.index + 1}. ${q.text}</p>
      <div class="scene"><img src="${level.scene}" alt="场景插画" /></div>
      <div class="choices" id="choices"></div>
    </div>
  `;

  const choices = mainPanel.querySelector("#choices");
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `<span class="choice-prefix">${String.fromCharCode(65 + idx)}</span>${opt}`;
    btn.addEventListener("click", () => answerQuestion(session, idx));
    choices.appendChild(btn);
  });

  // 侧边栏
  const side = document.createElement("aside");
  side.className = "side";

  const progressPanel = document.createElement("section");
  progressPanel.className = "panel";
  progressPanel.innerHTML = `
    <div class="panel-head">
      <h2>进度</h2>
      <span class="pill"><span class="dot"></span><span>${session.correct}/${session.index}</span></span>
    </div>
    <div class="panel-body">
      <div class="progress"><div id="bar"></div></div>
      <p class="stat" style="margin-top:12px;">当前正确：<b>${session.correct}</b> / 已答：<b>${session.index}</b></p>
      <p class="stat">提示：认真审题，选择后会立即反馈正确/错误。</p>
      <div class="side-actions" style="margin-top:14px;">
        <button class="btn btn-ghost" id="toHome">返回首页</button>
        <button class="btn btn-ghost" id="restart">本关重来</button>
      </div>
    </div>
  `;

  const bar = progressPanel.querySelector("#bar");
  const progressPercent = Math.round((session.index / total) * 100);
  bar.style.width = `${progressPercent}%`;

  progressPanel.querySelector("#toHome").addEventListener("click", renderHome);
  progressPanel.querySelector("#restart").addEventListener("click", () => startLevel(level.id));

  side.appendChild(progressPanel);

  body.appendChild(mainPanel);
  body.appendChild(side);

  renderFrame({ titleRight: labelShort(level), body });
}

function answerQuestion(session, chosenIndex) {
  const level = LEVELS.find((l) => l.id === session.levelId);
  const q = level.questions[session.index];
  const correct = chosenIndex === q.answerIndex;
  if (correct) session.correct += 1;

  const title = correct ? "回答正确！" : "回答错误";
  const detail = correct
    ? pickEncourage()
    : `知识点提示：${q.explain}`;

  showModal({
    title,
    body: `<p style="margin:0;">${detail}</p>`,
    primaryText: session.index + 1 >= level.questions.length ? "查看通关结果" : "继续下一题",
    onPrimary: () => {
      hideModal();
      nextStep(session);
    },
    secondaryText: "返回首页",
    onSecondary: () => {
      hideModal();
      renderHome();
    },
  });
}

function nextStep(session) {
  const level = LEVELS.find((l) => l.id === session.levelId);
  session.index += 1;

  if (session.index >= level.questions.length) {
    // 本关结束
    state.scores[level.id] = session.correct;
    state.completed[level.id] = true;
    saveState();

    showLevelComplete(level, session.correct, level.questions.length);
    return;
  }

  renderLevel(session);
}

function showLevelComplete(level, score, total) {
  const doneCount = Object.values(state.completed).filter(Boolean).length;
  const percent = Math.round((doneCount / LEVELS.length) * 100);

  const nextLevel = getNextLevel(level.id);
  const primaryText = nextLevel ? "前往下一关" : "查看全部通关汇总页";

  showModal({
    title: "通关成功！",
    body: `
      <p style="margin:0 0 10px;">你完成了 <b>${level.name}</b>，本关得分：<b>${score}/${total}</b>。</p>
      <div class="progress" style="margin-top:10px;"><div style="width:${percent}%"></div></div>
      <p class="stat" style="margin:10px 0 0;">总进度：${doneCount}/${LEVELS.length}（${percent}%）</p>
    `,
    primaryText,
    onPrimary: () => {
      hideModal();
      if (nextLevel) startLevel(nextLevel.id);
      else renderSummary();
    },
    secondaryText: "返回首页",
    onSecondary: () => {
      hideModal();
      renderHome();
    },
  });
}

function renderSummary() {
  const total = LEVELS.reduce((sum, l) => sum + l.questions.length, 0);
  const score = LEVELS.reduce((sum, l) => sum + (state.scores[l.id] ?? 0), 0);
  const isFull = score === total;

  const body = document.createElement("div");
  body.className = "summary-grid";

  const left = document.createElement("section");
  left.className = "panel";
  left.innerHTML = `
    <div class="panel-head">
      <h2>全部通关汇总页</h2>
      <span class="pill"><span class="dot"></span><span>总分：${score}/${total}</span></span>
    </div>
    <div class="panel-body">
      <p class="stat">四关成绩如下（点击可回到对应关卡重挑战）：</p>
      <div class="score-list" id="scoreList"></div>
      <div class="side-actions" style="margin-top:14px;">
        <button class="btn btn-ghost" id="backHome">返回首页</button>
        <button class="btn btn-ghost" id="reset">清空记录重闯</button>
      </div>
    </div>
  `;

  const list = left.querySelector("#scoreList");
  LEVELS.forEach((level) => {
    const row = document.createElement("div");
    row.className = "score-row";
    row.innerHTML = `<b>${level.name}</b><span class="pill"><span class="dot"></span><span>${state.scores[level.id] ?? 0}/${level.questions.length}</span></span>`;
    row.style.cursor = "pointer";
    row.addEventListener("click", () => startLevel(level.id));
    list.appendChild(row);
  });

  left.querySelector("#backHome").addEventListener("click", renderHome);
  left.querySelector("#reset").addEventListener("click", () => {
    resetProgress();
    renderHome();
  });

  const right = document.createElement("section");
  right.className = "panel";
  right.innerHTML = `
    <div class="panel-head">
      <h2>专属劳动电子勋章</h2>
      <span class="pill"><span class="dot"></span><span>${isFull ? "全优解锁" : "通关获得"}</span></span>
    </div>
    <div class="panel-body medal-wrap">
      <div id="medalMount"></div>
      <p class="hint">${isFull ? "你解锁了『五育劳动之星』！" : "继续努力，争取四关全优！"}</p>
      <div class="side-actions" style="margin-top:12px;">
        <button class="btn btn-warm" id="saveMedal">保存勋章图片</button>
      </div>
    </div>
  `;

  const canvas = createMedalCanvas({ score, total, theme: isFull ? "full" : "base" });
  right.querySelector("#medalMount").appendChild(canvas);
  right.querySelector("#saveMedal").addEventListener("click", () => {
    downloadCanvasPng(canvas, isFull ? "五育劳动之星.png" : "勤劳小达人.png");
  });

  body.appendChild(left);
  body.appendChild(right);

  renderFrame({ titleRight: "汇总页", body });
}

function getNextLevel(currentId) {
  const idx = LEVELS.findIndex((l) => l.id === currentId);
  if (idx < 0 || idx === LEVELS.length - 1) return null;
  return LEVELS[idx + 1];
}

function pickEncourage() {
  const lines = [
    "真棒！劳动精神+1。",
    "太厉害了！继续保持！",
    "回答得很稳，给你点赞！",
    "你掌握得很好，再接再厉！",
    "优秀！把好习惯坚持下去！",
  ];
  return lines[Math.floor(Math.random() * lines.length)];
}

function showModal({ title, body, primaryText, onPrimary, secondaryText, onSecondary }) {
  modalRoot.hidden = false;
  modalRoot.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-head">
        <h3>${title}</h3>
        <button class="btn btn-ghost" id="closeBtn" style="min-width:auto;padding:8px 12px;">关闭</button>
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-actions">
        ${secondaryText ? `<button class="btn btn-ghost" id="secondaryBtn">${secondaryText}</button>` : ""}
        <button class="btn btn-primary" id="primaryBtn">${primaryText}</button>
      </div>
    </div>
  `;

  const close = () => {
    hideModal();
  };

  modalRoot.querySelector("#closeBtn").addEventListener("click", close);
  modalRoot.addEventListener("click", (e) => {
    if (e.target === modalRoot) close();
  });

  if (secondaryText) {
    modalRoot.querySelector("#secondaryBtn").addEventListener("click", onSecondary);
  }
  modalRoot.querySelector("#primaryBtn").addEventListener("click", onPrimary);
}

function hideModal() {
  modalRoot.hidden = true;
  modalRoot.innerHTML = "";
}

