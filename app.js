(() => {
  "use strict";

  const DATA = window.BSEB_DATA;
  const STORE_KEY = "bseb_hub_pwa_state_v1";

  // Assign stable IDs to plan tasks
  DATA.days.forEach((d, di) => {
    d.id = `d${di}`;
    d.tasks.forEach((t, ti) => {
      t.id = `d${di}_t${ti}`;
    });
  });

  const defaultState = {
    theme: "auto",
    checked: {},
    openDays: { d0: true, d1: true },
    customTasks: [],
    notes: [],
    mocks: [],
    quizHistory: [],
    focusLog: {}, // { "YYYY-MM-DD": minutes }
    focusSessions: 0,
    bestStreak: 0,
  };

  let state = loadState();
  let ui = {
    view: "plan",
    phase: "all",
    subject: "all",
    hideDone: false,
    quizSubject: "All",
    quizRun: null,
    sheetSubject: "Physics",
    sheetQuery: "",
    noteQuery: "",
    timer: {
      mode: "Focus",
      totalSec: 25 * 60,
      remainingSec: 25 * 60,
      running: false,
      interval: null,
    },
    deferredInstall: null,
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {}
  }

  function todayKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[s]);
  }

  // Theme
  function applyTheme() {
    if (state.theme === "dark" || state.theme === "light") {
      document.documentElement.setAttribute("data-theme", state.theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const isDark = state.theme === "dark" ||
      (state.theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.getElementById("theme-icon").innerHTML = isDark
      ? `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`
      : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
  }

  document.getElementById("btn-theme").addEventListener("click", () => {
    const isDark = state.theme === "dark" ||
      (state.theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    state.theme = isDark ? "light" : "dark";
    saveState();
    applyTheme();
  });

  // Navigation
  function switchView(view) {
    ui.view = view;
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${view}`));
    document.querySelectorAll("#side-nav button, #bottom-nav button").forEach(b => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("#side-nav button, #bottom-nav button").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Streak calculation
  function recordActivity(minutes = 0) {
    const k = todayKey();
    state.focusLog[k] = (state.focusLog[k] || 0) + minutes;
    if (minutes === 0 && !state.focusLog[k]) state.focusLog[k] = 1; // mark day active
    const cur = calcStreak();
    if (cur > state.bestStreak) state.bestStreak = cur;
    saveState();
    updateStreakUI();
  }

  function calcStreak() {
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const k = todayKey(-i);
      if (state.focusLog[k] && state.focusLog[k] > 0) {
        streak++;
      } else if (i === 0) {
        continue; // allow today to be pending without breaking yesterday's streak
      } else {
        break;
      }
    }
    return streak;
  }

  function updateStreakUI() {
    const cur = calcStreak();
    if (cur > state.bestStreak) { state.bestStreak = cur; saveState(); }
    document.getElementById("top-streak").textContent = `🔥 ${cur}d streak`;
    document.getElementById("streak-current").textContent = `${cur} day${cur === 1 ? "" : "s"}`;
    document.getElementById("streak-best").textContent = `${state.bestStreak} day${state.bestStreak === 1 ? "" : "s"}`;
    document.getElementById("focus-today").textContent = `${state.focusLog[todayKey()] || 0} min`;
    document.getElementById("focus-sessions").textContent = state.focusSessions;

    const cal = document.getElementById("streak-calendar");
    cal.innerHTML = "";
    const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = todayKey(-i);
      const mins = state.focusLog[k] || 0;
      const box = document.createElement("div");
      box.style.cssText = `
        text-align:center; padding:8px 4px; border-radius:10px;
        border:1px solid ${mins > 0 ? "var(--primary)" : "var(--border)"};
        background:${mins > 0 ? "var(--primary-soft)" : "var(--surface-2)"};
        font-size:11.5px;
      `;
      box.innerHTML = `<div class="muted" style="font-size:11px;">${labels[d.getDay()]}</div><div style="font-weight:700;margin-top:2px;">${mins > 0 ? mins + "m" : "—"}</div>`;
      cal.appendChild(box);
    }
  }

  // ========== VIEW 1: STUDY PLAN ==========
  function renderExamStrip() {
    const el = document.getElementById("exam-strip");
    el.innerHTML = DATA.examDates.map(e =>
      `<span class="exam-chip">${e.label} <strong>${e.date}</strong></span>`
    ).join("");
  }

  function renderPlanStats() {
    let total = 0, done = 0, daysDone = 0;
    DATA.days.forEach(d => {
      let dd = 0;
      d.tasks.forEach(t => {
        total++;
        if (state.checked[t.id]) { done++; dd++; }
      });
      if (dd === d.tasks.length) daysDone++;
    });
    state.customTasks.forEach(ct => {
      total++;
      if (ct.done) done++;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("stat-pct").textContent = `${pct}%`;
    document.getElementById("stat-tasks").textContent = `${done} / ${total}`;
    document.getElementById("stat-days").textContent = `${daysDone} / ${DATA.days.length}`;
    document.getElementById("overall-progress-fill").style.width = `${pct}%`;

    const heroRing = document.getElementById("hero-ring-fill");
    if (heroRing) {
      const circ = 2 * Math.PI * 30;
      heroRing.style.strokeDashoffset = String(circ * (1 - pct / 100));
    }

    const bioDate = new Date("2027-02-01T09:30:00+05:30");
    const diffDays = Math.max(0, Math.ceil((bioDate - new Date()) / 86400000));
    document.getElementById("stat-countdown").textContent = `${diffDays}d`;
  }

  function renderCustomTasks() {
    const list = document.getElementById("custom-task-list");
    if (!state.customTasks.length) {
      list.innerHTML = `<li class="muted" style="padding:4px 0;font-size:12.5px;">No custom tasks added yet.</li>`;
      return;
    }
    list.innerHTML = "";
    state.customTasks.forEach(ct => {
      const li = document.createElement("li");
      li.className = "task-item";
      li.style.padding = "8px 0";
      li.innerHTML = `
        <input type="checkbox" ${ct.done ? "checked" : ""} aria-label="Complete custom task" />
        <span class="task-label">
          <span class="subj-tag subj-${ct.subject}">${ct.subject}</span>
          <span class="task-text ${ct.done ? "done" : ""}">${escapeHtml(ct.text)}</span>
        </span>
        <button class="btn btn-sm btn-danger" style="padding:3px 8px;" aria-label="Delete task">×</button>
      `;
      li.querySelector("input").addEventListener("change", e => {
        ct.done = e.target.checked;
        if (ct.done) recordActivity(0);
        saveState();
        renderPlanStats();
        renderCustomTasks();
      });
      li.querySelector("button").addEventListener("click", () => {
        state.customTasks = state.customTasks.filter(x => x.id !== ct.id);
        saveState();
        renderPlanStats();
        renderCustomTasks();
      });
      list.appendChild(li);
    });
  }

  document.getElementById("custom-task-form").addEventListener("submit", e => {
    e.preventDefault();
    const textEl = document.getElementById("custom-task-text");
    const subjEl = document.getElementById("custom-task-subject");
    const text = textEl.value.trim();
    if (!text) return;
    state.customTasks.unshift({ id: `ct_${Date.now()}`, text, subject: subjEl.value, done: false });
    textEl.value = "";
    saveState();
    renderPlanStats();
    renderCustomTasks();
    showToast("Task added");
  });

  function renderPhaseTabs() {
    const el = document.getElementById("phase-tabs");
    el.innerHTML = "";
    DATA.phases.forEach(p => {
      const btn = document.createElement("button");
      btn.className = `pill ${ui.phase === p.id ? "active" : ""}`;
      btn.textContent = p.label;
      btn.onclick = () => { ui.phase = p.id; renderPhaseTabs(); renderDays(); };
      el.appendChild(btn);
    });
  }

  function renderSubjectFilters() {
    const el = document.getElementById("subject-filters");
    el.innerHTML = "";
    ["all", ...DATA.subjects].forEach(s => {
      const btn = document.createElement("button");
      btn.className = `pill ${ui.subject === s ? "active" : ""}`;
      btn.textContent = s === "all" ? "All Subjects" : s;
      btn.onclick = () => { ui.subject = s; renderSubjectFilters(); renderDays(); };
      el.appendChild(btn);
    });
  }

  function renderDays() {
    const container = document.getElementById("days-list");
    container.innerHTML = "";
    const filtered = DATA.days.filter(d => ui.phase === "all" || d.phase === ui.phase);
    let shown = 0;

    filtered.forEach(d => {
      const tasks = d.tasks.filter(t => {
        const sOk = ui.subject === "all" || t.subject === ui.subject;
        const hOk = !ui.hideDone || !state.checked[t.id];
        return sOk && hOk;
      });
      if (!tasks.length) return;
      shown++;

      const doneCount = d.tasks.filter(t => state.checked[t.id]).length;
      const allDone = doneCount === d.tasks.length;
      const isOpen = !!state.openDays[d.id] || ui.subject !== "all" || ui.hideDone;

      const card = document.createElement("article");
      card.className = "day-card";
      const header = document.createElement("button");
      header.type = "button";
      header.className = "day-header";
      header.innerHTML = `
        <div>
          <div class="day-meta"><span>${d.date} • ${d.day}</span>${allDone ? `<span class="done-badge">✓ Done</span>` : ""}</div>
          <div class="day-title">${escapeHtml(d.title)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="day-count-pill">${doneCount}/${d.tasks.length}</span>
          <span class="chevron ${isOpen ? "open" : ""}" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </span>
        </div>
      `;
      header.onclick = () => {
        state.openDays[d.id] = !state.openDays[d.id];
        saveState();
        renderDays();
      };
      card.appendChild(header);

      if (isOpen) {
        const ul = document.createElement("ul");
        ul.className = "task-list";
        tasks.forEach(t => {
          const checked = !!state.checked[t.id];
          const li = document.createElement("li");
          li.className = "task-item";
          li.innerHTML = `
            <input id="${t.id}" type="checkbox" ${checked ? "checked" : ""} />
            <label for="${t.id}" class="task-label">
              <span class="subj-tag subj-${t.subject}">${t.subject}</span>
              <span class="task-text ${checked ? "done" : ""}">${escapeHtml(t.text)}</span>
            </label>
          `;
          li.querySelector("input").addEventListener("change", e => {
            state.checked[t.id] = e.target.checked;
            if (e.target.checked) recordActivity(0);
            saveState();
            renderPlanStats();
            renderDays();
          });
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }
      container.appendChild(card);
    });

    if (!shown) {
      container.innerHTML = `<div class="card empty-state">No tasks match the current filters.</div>`;
    }
  }

  document.getElementById("hide-done-toggle").addEventListener("change", e => {
    ui.hideDone = e.target.checked;
    renderDays();
  });

  document.getElementById("btn-expand-all").addEventListener("click", () => {
    const anyClosed = DATA.days.some(d => !state.openDays[d.id]);
    DATA.days.forEach(d => { state.openDays[d.id] = anyClosed; });
    document.getElementById("btn-expand-all").textContent = anyClosed ? "Collapse All" : "Expand All";
    saveState();
    renderDays();
  });

  document.getElementById("btn-reset-plan").addEventListener("click", () => {
    if (confirm("Reset all checked plan tasks?")) {
      state.checked = {};
      saveState();
      renderPlanStats();
      renderDays();
      showToast("Plan progress reset");
    }
  });

  // ========== VIEW 2: MCQ QUIZ ==========
  function renderQuizTabs() {
    const el = document.getElementById("quiz-subject-tabs");
    el.innerHTML = "";
    ["All", "Biology", "Physics", "Chemistry", "English", "Hindi"].forEach(s => {
      const btn = document.createElement("button");
      btn.className = `pill ${ui.quizSubject === s ? "active" : ""}`;
      btn.textContent = s;
      btn.onclick = () => {
        ui.quizSubject = s;
        ui.quizRun = null;
        renderQuizTabs();
        renderQuizStage();
      };
      el.appendChild(btn);
    });
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startQuiz(questions) {
    ui.quizRun = {
      questions,
      index: 0,
      selected: null,
      score: 0,
      missed: [],
      finished: false,
    };
    renderQuizStage();
  }

  function renderQuizStage() {
    const el = document.getElementById("quiz-stage");
    const pool = ui.quizSubject === "All"
      ? DATA.mcqs
      : DATA.mcqs.filter(q => q.subject === ui.quizSubject);

    if (!ui.quizRun) {
      el.innerHTML = `
        <div class="stack" style="text-align:center;padding:12px 0;">
          <h2 style="margin:0;font-size:18px;">${ui.quizSubject} Objective Quiz</h2>
          <p class="muted" style="margin:0;">${pool.length} high-yield BSEB Class 12 MCQs ready offline.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button id="btn-start-quiz" class="btn btn-primary">Start Quiz (${Math.min(10, pool.length)} Qs)</button>
            <button id="btn-start-all-quiz" class="btn">All ${pool.length} Questions</button>
          </div>
        </div>
      `;
      el.querySelector("#btn-start-quiz").onclick = () => startQuiz(shuffle(pool).slice(0, 10));
      el.querySelector("#btn-start-all-quiz").onclick = () => startQuiz(shuffle(pool));
      return;
    }

    const run = ui.quizRun;
    if (run.finished) {
      const pct = Math.round((run.score / run.questions.length) * 100);
      el.innerHTML = `
        <div class="stack" style="text-align:center;padding:12px 0;">
          <div class="muted" style="font-weight:700;">Quiz Complete!</div>
          <div style="font-size:36px;font-weight:800;color:var(--primary);">${run.score} / ${run.questions.length} (${pct}%)</div>
          <p class="muted" style="margin:0;">${pct >= 80 ? "Awesome work — keep revising!" : "Good practice! Review the missed questions to lock them in."}</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button id="btn-retry-quiz" class="btn btn-primary">New Quiz</button>
            ${run.missed.length ? `<button id="btn-retry-missed" class="btn">Retry Missed (${run.missed.length})</button>` : ""}
          </div>
        </div>
      `;
      el.querySelector("#btn-retry-quiz").onclick = () => { ui.quizRun = null; renderQuizStage(); };
      const rm = el.querySelector("#btn-retry-missed");
      if (rm) rm.onclick = () => startQuiz(shuffle(run.missed));
      return;
    }

    const q = run.questions[run.index];
    const keys = ["A", "B", "C", "D"];
    const answered = run.selected !== null;

    el.innerHTML = `
      <div class="stack">
        <div class="row-between">
          <span class="subj-tag subj-${q.subject}">${q.subject}</span>
          <span class="muted" style="font-weight:700;font-variant-numeric:tabular-nums;">Q ${run.index + 1} / ${run.questions.length} • Score ${run.score}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${((run.index + (answered ? 1 : 0)) / run.questions.length) * 100}%"></div>
        </div>
        <h3 style="margin:4px 0;font-size:16.5px;line-height:1.45;">${escapeHtml(q.q)}</h3>
        <div class="stack" style="gap:8px;" id="quiz-opts"></div>
        ${answered ? `<div class="explanation"><strong>${run.selected === q.ans ? "Correct!" : "Not quite."}</strong> ${escapeHtml(q.exp)}</div>` : ""}
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <button id="btn-quit-quiz" class="btn btn-sm">Exit</button>
          ${answered ? `<button id="btn-next-q" class="btn btn-primary">${run.index + 1 < run.questions.length ? "Next Question →" : "Finish Quiz"}</button>` : `<span class="muted" style="font-size:12px;">Pick an option</span>`}
        </div>
      </div>
    `;

    const optsEl = el.querySelector("#quiz-opts");
    q.options.forEach((opt, oi) => {
      const btn = document.createElement("button");
      let cls = "quiz-option";
      if (answered) {
        if (oi === q.ans) cls += " correct";
        else if (oi === run.selected) cls += " wrong";
      }
      btn.className = cls;
      btn.disabled = answered;
      btn.innerHTML = `<span class="quiz-key">${keys[oi]}</span><span>${escapeHtml(opt)}</span>`;
      btn.onclick = () => {
        run.selected = oi;
        if (oi === q.ans) run.score++;
        else run.missed.push(q);
        renderQuizStage();
      };
      optsEl.appendChild(btn);
    });

    el.querySelector("#btn-quit-quiz").onclick = () => { ui.quizRun = null; renderQuizStage(); };
    const nextBtn = el.querySelector("#btn-next-q");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (run.index + 1 < run.questions.length) {
          run.index++;
          run.selected = null;
        } else {
          run.finished = true;
          state.quizHistory.unshift({
            subject: ui.quizSubject,
            score: run.score,
            total: run.questions.length,
            date: todayKey(),
          });
          state.quizHistory = state.quizHistory.slice(0, 15);
          recordActivity(0);
          saveState();
          renderQuizHistory();
        }
        renderQuizStage();
      };
    }
  }

  function renderQuizHistory() {
    const el = document.getElementById("quiz-history");
    if (!state.quizHistory.length) {
      el.innerHTML = `<div class="muted">No quizzes taken yet.</div>`;
      return;
    }
    el.innerHTML = `<table><thead><tr><th>Date</th><th>Subject</th><th>Score</th><th>%</th></tr></thead><tbody>${
      state.quizHistory.map(h => `
        <tr>
          <td>${h.date}</td>
          <td>${h.subject}</td>
          <td>${h.score}/${h.total}</td>
          <td><strong>${Math.round((h.score / h.total) * 100)}%</strong></td>
        </tr>
      `).join("")
    }</tbody></table>`;
  }

  document.getElementById("btn-clear-quiz-history").addEventListener("click", () => {
    state.quizHistory = [];
    saveState();
    renderQuizHistory();
  });

  // ========== VIEW 3: POMODORO TIMER ==========
  const RING_CIRC = 2 * Math.PI * 96;

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 660;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch {}
  }

  function renderTimer() {
    const m = Math.floor(ui.timer.remainingSec / 60);
    const s = ui.timer.remainingSec % 60;
    document.getElementById("timer-display").textContent =
      `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    document.getElementById("timer-mode-label").textContent = ui.timer.mode;
    const ratio = ui.timer.remainingSec / ui.timer.totalSec;
    document.getElementById("timer-progress-circle").style.strokeDashoffset =
      String(RING_CIRC * (1 - ratio));
    document.getElementById("btn-timer-start").textContent = ui.timer.running ? "Pause" : "Start";
  }

  function stopTimer() {
    ui.timer.running = false;
    clearInterval(ui.timer.interval);
    ui.timer.interval = null;
    renderTimer();
  }

  document.querySelectorAll("#timer-presets button").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#timer-presets button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      stopTimer();
      const mins = Number(btn.dataset.mins);
      ui.timer.mode = btn.dataset.mode;
      ui.timer.totalSec = mins * 60;
      ui.timer.remainingSec = mins * 60;
      renderTimer();
    });
  });

  document.getElementById("btn-timer-start").addEventListener("click", () => {
    if (ui.timer.running) {
      stopTimer();
      return;
    }
    ui.timer.running = true;
    renderTimer();
    ui.timer.interval = setInterval(() => {
      ui.timer.remainingSec--;
      if (ui.timer.remainingSec <= 0) {
        stopTimer();
        ui.timer.remainingSec = 0;
        renderTimer();
        playChime();
        const isStudy = ui.timer.mode === "Focus" || ui.timer.mode === "Deep Study";
        if (isStudy) {
          const mins = Math.round(ui.timer.totalSec / 60);
          state.focusSessions++;
          recordActivity(mins);
          showToast(`Session complete! +${mins} min logged`);
        } else {
          showToast("Break finished — back to study!");
        }
        ui.timer.remainingSec = ui.timer.totalSec;
        renderTimer();
      } else {
        renderTimer();
      }
    }, 1000);
  });

  document.getElementById("btn-timer-reset").addEventListener("click", () => {
    stopTimer();
    ui.timer.remainingSec = ui.timer.totalSec;
    renderTimer();
  });

  document.getElementById("btn-timer-log").addEventListener("click", () => {
    state.focusSessions++;
    recordActivity(25);
    showToast("+25 min focus logged");
  });

  // ========== VIEW 4: CHEAT-SHEETS ==========
  function renderSheetTabs() {
    const el = document.getElementById("sheet-subject-tabs");
    el.innerHTML = "";
    Object.keys(DATA.cheatSheets).forEach(s => {
      const btn = document.createElement("button");
      btn.className = `pill ${ui.sheetSubject === s ? "active" : ""}`;
      btn.textContent = s;
      btn.onclick = () => { ui.sheetSubject = s; renderSheetTabs(); renderSheets(); };
      el.appendChild(btn);
    });
  }

  function renderSheets() {
    const grid = document.getElementById("sheet-grid");
    const q = ui.sheetQuery.trim().toLowerCase();
    const cards = DATA.cheatSheets[ui.sheetSubject] || [];
    const filtered = cards.filter(c => {
      if (!q) return true;
      const hay = [c.title, ...(c.items || []), ...(c.rows || []).flat()].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="card empty-state" style="grid-column:1/-1;">No matching cheat-sheet items found.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(c => {
      if (c.type === "table") {
        return `
          <div class="card sheet-card">
            <h3>${escapeHtml(c.title)}</h3>
            <table class="compare-table">
              <thead><tr>${c.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
              <tbody>${c.rows.map(r => `<tr>${r.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        `;
      }
      return `
        <div class="card sheet-card">
          <h3>${escapeHtml(c.title)}</h3>
          <ul class="sheet-list">${c.items.map(it => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
        </div>
      `;
    }).join("");
  }

  document.getElementById("sheet-search").addEventListener("input", e => {
    ui.sheetQuery = e.target.value;
    renderSheets();
  });

  // ========== VIEW 5: NOTES ==========
  let editingNoteId = null;

  document.getElementById("note-form").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("note-title").value.trim();
    const subject = document.getElementById("note-subject").value;
    const body = document.getElementById("note-body").value.trim();
    if (!title || !body) return;

    if (editingNoteId) {
      const idx = state.notes.findIndex(n => n.id === editingNoteId);
      if (idx !== -1) state.notes[idx] = { ...state.notes[idx], title, subject, body, updated: todayKey() };
      editingNoteId = null;
      document.getElementById("note-submit-btn").textContent = "Save Note";
      showToast("Note updated");
    } else {
      state.notes.unshift({ id: `n_${Date.now()}`, title, subject, body, updated: todayKey() });
      showToast("Note saved");
    }

    document.getElementById("note-form").reset();
    saveState();
    renderNotes();
  });

  document.getElementById("note-search").addEventListener("input", e => {
    ui.noteQuery = e.target.value;
    renderNotes();
  });

  function renderNotes() {
    const el = document.getElementById("notes-list");
    const q = ui.noteQuery.trim().toLowerCase();
    const list = state.notes.filter(n =>
      !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q) || n.subject.toLowerCase().includes(q)
    );

    if (!list.length) {
      el.innerHTML = `<div class="card empty-state">${state.notes.length ? "No notes match your search." : "No notes yet. Save your first revision note above!"}</div>`;
      return;
    }

    el.innerHTML = "";
    list.forEach(n => {
      const card = document.createElement("article");
      card.className = "card note-card";
      card.innerHTML = `
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="subj-tag subj-${n.subject}">${n.subject}</span>
            <strong style="font-size:15px;">${escapeHtml(n.title)}</strong>
          </div>
          <span class="muted" style="font-size:11.5px;">${n.updated}</span>
        </div>
        <p class="note-content">${escapeHtml(n.body)}</p>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button class="btn btn-sm" data-act="edit">Edit</button>
          <button class="btn btn-sm btn-danger" data-act="del">Delete</button>
        </div>
      `;
      card.querySelector('[data-act="edit"]').onclick = () => {
        editingNoteId = n.id;
        document.getElementById("note-title").value = n.title;
        document.getElementById("note-subject").value = n.subject;
        document.getElementById("note-body").value = n.body;
        document.getElementById("note-submit-btn").textContent = "Update Note";
        document.getElementById("note-title").focus();
      };
      card.querySelector('[data-act="del"]').onclick = () => {
        state.notes = state.notes.filter(x => x.id !== n.id);
        saveState();
        renderNotes();
      };
      el.appendChild(card);
    });
  }

  // ========== VIEW 6: MOCK SCORES ==========
  document.getElementById("mock-date").value = todayKey();
  document.getElementById("mock-subject").addEventListener("change", e => {
    document.getElementById("mock-total").value = (e.target.value === "English" || e.target.value === "Hindi") ? 100 : 70;
  });

  document.getElementById("mock-form").addEventListener("submit", e => {
    e.preventDefault();
    const subject = document.getElementById("mock-subject").value;
    const score = Number(document.getElementById("mock-score").value);
    const total = Number(document.getElementById("mock-total").value);
    const date = document.getElementById("mock-date").value || todayKey();
    const label = document.getElementById("mock-label").value.trim() || `${subject} Mock`;
    if (score > total || total <= 0) {
      showToast("Score cannot exceed total marks");
      return;
    }
    state.mocks.unshift({ id: `m_${Date.now()}`, subject, score, total, date, label });
    document.getElementById("mock-score").value = "";
    document.getElementById("mock-label").value = "";
    saveState();
    renderMocks();
    showToast("Mock score saved");
  });

  function renderMocks() {
    document.getElementById("mock-count").textContent = `${state.mocks.length} test${state.mocks.length === 1 ? "" : "s"}`;

    const analyticsEl = document.getElementById("mock-analytics");
    const subjects = ["Biology", "Physics", "Chemistry", "English", "Hindi"];
    analyticsEl.innerHTML = subjects.map(subj => {
      const items = state.mocks.filter(m => m.subject === subj);
      if (!items.length) {
        return `<div class="score-bar-row"><span>${subj}</span><div class="progress-track"></div><span class="muted" style="text-align:right;">—</span></div>`;
      }
      const avg = Math.round(items.reduce((acc, m) => acc + (m.score / m.total) * 100, 0) / items.length);
      return `
        <div class="score-bar-row">
          <strong style="font-size:13px;">${subj}</strong>
          <div class="progress-track"><div class="progress-fill" style="width:${avg}%"></div></div>
          <strong style="text-align:right;font-variant-numeric:tabular-nums;">${avg}%</strong>
        </div>
      `;
    }).join("");

    const wrap = document.getElementById("mock-table-wrap");
    if (!state.mocks.length) {
      wrap.innerHTML = `<div class="empty-state" style="padding:18px 0;">Log your first model paper or PYQ above to track progress.</div>`;
      return;
    }

    wrap.innerHTML = `<table><thead><tr><th>Date</th><th>Subject</th><th>Paper</th><th>Marks</th><th>%</th><th></th></tr></thead><tbody>${
      state.mocks.map(m => `
        <tr>
          <td>${m.date}</td>
          <td><span class="subj-tag subj-${m.subject}">${m.subject}</span></td>
          <td>${escapeHtml(m.label)}</td>
          <td>${m.score} / ${m.total}</td>
          <td><strong>${Math.round((m.score / m.total) * 100)}%</strong></td>
          <td><button class="btn btn-sm btn-danger" data-del="${m.id}" style="padding:2px 7px;">×</button></td>
        </tr>
      `).join("")
    }</tbody></table>`;

    wrap.querySelectorAll("[data-del]").forEach(btn => {
      btn.onclick = () => {
        state.mocks = state.mocks.filter(x => x.id !== btn.dataset.del);
        saveState();
        renderMocks();
      };
    });
  }

  // ========== PWA INSTALL & OFFLINE STATUS ==========
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    ui.deferredInstall = e;
    document.getElementById("install-banner").classList.add("show");
  });

  document.getElementById("btn-install").addEventListener("click", async () => {
    if (!ui.deferredInstall) return;
    ui.deferredInstall.prompt();
    await ui.deferredInstall.userChoice;
    ui.deferredInstall = null;
    document.getElementById("install-banner").classList.remove("show");
  });

  document.getElementById("btn-dismiss-install").addEventListener("click", () => {
    document.getElementById("install-banner").classList.remove("show");
  });

  function updateOnlineStatus() {
    const online = navigator.onLine;
    document.getElementById("offline-dot-desk").classList.toggle("off", !online);
    document.getElementById("offline-label-desk").textContent = online ? "Online • Cached offline" : "Offline mode active";
    document.getElementById("mobile-status").textContent = online ? "PCB • Offline ready" : "PCB • Offline mode";
  }

  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Initial render
  applyTheme();
  updateOnlineStatus();
  updateStreakUI();
  renderExamStrip();
  renderPlanStats();
  renderCustomTasks();
  renderPhaseTabs();
  renderSubjectFilters();
  renderDays();
  renderQuizTabs();
  renderQuizStage();
  renderQuizHistory();
  renderTimer();
  renderSheetTabs();
  renderSheets();
  renderNotes();
  renderMocks();
})();
