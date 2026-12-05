// Điều phối toàn bộ luồng Phòng Phỏng Vấn Pixel RPG (15 câu · Ưu tiên Điện thoại)

(() => {
  const config = window.INTERVIEW_CONFIG || {};
  const charData = window.CHARACTERS_DATA || { candidates: [] };

  function validateConfig(cfg) {
    if (!cfg || !Array.isArray(cfg.questions) || cfg.questions.length === 0) {
      throw new Error("Danh sách câu hỏi trong data/questions.js đang trống hoặc sai cú pháp.");
    }
    cfg.questions.forEach((q, idx) => {
      if (!q.question || !Array.isArray(q.answers) || q.answers.length !== 3) {
        throw new Error(`Câu hỏi số ${idx + 1} cần có nội dung câu hỏi và đúng 3 phương án trả lời.`);
      }
      q.answers.forEach((a) => {
        if (typeof a.score !== "number") {
          throw new Error(`Một phương án ở câu ${idx + 1} bị thiếu trường điểm số (score).`);
        }
      });
    });
  }

  // DOM Elements
  const elTitle = document.getElementById("app-title");
  const elSubtitle = document.getElementById("app-subtitle");
  const btnMute = document.getElementById("btn-mute");
  const muteIcon = document.getElementById("mute-icon");
  const muteLabel = document.getElementById("mute-label");

  const screenStart = document.getElementById("screen-start");
  const screenInterview = document.getElementById("screen-interview");
  const screenResult = document.getElementById("screen-result");

  const startForm = document.getElementById("start-form");
  const inputName = document.getElementById("player-name");
  const nameError = document.getElementById("name-error");
  const charGrid = document.getElementById("character-grid");

  const hudProgress = document.getElementById("hud-progress");
  const hudCandidate = document.getElementById("hud-candidate");
  const hudTimerBox = document.getElementById("hud-timer-box");
  const timerText = document.getElementById("timer-text");
  const timerBar = document.getElementById("timer-bar");
  const stageContainer = document.getElementById("stage-container");
  const dialogueBox = document.getElementById("dialogue-box");
  const speakerName = document.getElementById("speaker-name");
  const dialogueText = document.getElementById("dialogue-text");
  const skipHint = document.getElementById("skip-hint");
  const answersContainer = document.getElementById("answers-container");
  const nextActionBar = document.getElementById("next-action-bar");
  const btnNext = document.getElementById("btn-next");

  const resultAvatar = document.getElementById("result-avatar");
  const resultPlayerName = document.getElementById("result-player-name");
  const resultMeta = document.getElementById("result-meta");
  const resultBadge = document.getElementById("result-badge");
  const resultTotalScore = document.getElementById("result-total-score");
  const resultMaxScore = document.getElementById("result-max-score");
  const resultComment = document.getElementById("result-comment");
  const breakdownList = document.getElementById("breakdown-list");
  const btnExportPng = document.getElementById("btn-export-png");
  const btnDevReset = document.getElementById("btn-dev-reset");

  let selectedCharId = charData.candidates[0] ? charData.candidates[0].id : "";
  let session = null;
  let timerInterval = null;
  let typingTimer = null;
  let fullTypingText = "";
  let isTyping = false;
  let currentTalkMode = false;
  let lastBeepSec = -1;

  function showScreen(target) {
    [screenStart, screenInterview, screenResult].forEach((sc) => {
      sc.hidden = sc !== target;
      sc.classList.toggle("active", sc === target);
    });
  }

  function findCandidate(id) {
    return charData.candidates.find((c) => c.id === id) || charData.candidates[0];
  }

  function makeShuffledOrder(length = 3) {
    const order = Array.from({ length }, (_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function syncMuteUi() {
    const muted = window.AudioFX.isMuted();
    muteIcon.textContent = muted ? "🔇" : "🔊";
    muteLabel.textContent = muted ? "TẮT" : "BẬT";
  }

  function renderCharacterSelector() {
    charGrid.innerHTML = "";
    charData.candidates.forEach((c) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "char-card" + (c.id === selectedCharId ? " selected" : "");
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", c.id === selectedCharId ? "true" : "false");
      card.innerHTML = `
        <div class="char-avatar-wrap">${c.avatarSvg}</div>
        <div class="char-info">
          <div class="char-name pixel-font">${c.name}</div>
          <div class="char-tag">${c.roleTag}</div>
        </div>
      `;
      card.addEventListener("click", () => {
        selectedCharId = c.id;
        window.AudioFX.playClick();
        renderCharacterSelector();
      });
      charGrid.appendChild(card);
    });
  }

  // Chạy chữ trong bong bóng lời thoại + biểu tượng sóng âm đang nói
  function startTypewriter(text, talkMood = true) {
    stopTypewriter(false);
    fullTypingText = text;
    currentTalkMode = talkMood;
    dialogueText.textContent = "";
    isTyping = true;
    skipHint.hidden = false;

    if (talkMood) {
      speakerName.textContent = `${config.interviewerName || "Nhà tuyển dụng"} đang nói...`;
      stageContainer.classList.add("is-talking");
      dialogueBox.classList.add("is-speaking");
    }

    let idx = 0;
    typingTimer = setInterval(() => {
      idx++;
      dialogueText.textContent = fullTypingText.slice(0, idx);
      if (idx % 3 === 0 && talkMood) window.AudioFX.playBlip();
      if (idx >= fullTypingText.length) {
        stopTypewriter(true);
      }
    }, 18);
  }

  function stopTypewriter(fillText = true) {
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
    if (fillText && fullTypingText) {
      dialogueText.textContent = fullTypingText;
    }
    if (currentTalkMode && fillText) {
      speakerName.textContent = config.interviewerName || "Nhà tuyển dụng";
    }
    isTyping = false;
    skipHint.hidden = true;
    stageContainer.classList.remove("is-talking");
    dialogueBox.classList.remove("is-speaking");
  }

  function clearCountdown() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    hudTimerBox.classList.remove("urgent");
    stageContainer.classList.remove("is-urgent");
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateTimerDisplay(remainingMs) {
    const totalMs = (config.timePerQuestion || 60) * 1000;
    const remSec = Math.max(0, Math.ceil(remainingMs / 1000));
    const pct = Math.max(0, Math.min(100, (remainingMs / totalMs) * 100));
    timerText.textContent = formatSec(remSec);
    timerBar.style.width = `${pct}%`;

    const urgent = remSec <= 10 && remSec > 0;
    hudTimerBox.classList.toggle("urgent", urgent);
    stageContainer.classList.toggle("is-urgent", urgent);
    if (urgent && remSec !== lastBeepSec) {
      lastBeepSec = remSec;
      window.AudioFX.playTickWarning();
    }
  }

  function startCountdown() {
    clearCountdown();
    lastBeepSec = -1;
    const tick = () => {
      if (!session || session.awaitingNext || session.status === "completed") {
        clearCountdown();
        return;
      }
      const remainingMs = session.questionDeadline - Date.now();
      updateTimerDisplay(remainingMs);
      if (remainingMs <= 0) {
        clearCountdown();
        handleTimeout();
      }
    };
    tick();
    timerInterval = setInterval(tick, 250);
  }

  function renderStageAndHud() {
    const cand = findCandidate(session.characterId);
    const totalQ = config.questions.length;
    hudProgress.textContent = `CÂU ${session.currentIndex + 1}/${totalQ}`;
    hudCandidate.textContent = `${session.playerName} · ${cand.name}`;
    stageContainer.innerHTML = charData.buildStageSvg(cand);
  }

  function renderCurrentQuestion() {
    showScreen(screenInterview);
    renderStageAndHud();

    const qObj = config.questions[session.currentIndex];
    if (!Array.isArray(session.shuffledOrder) || session.shuffledOrder.length !== 3) {
      session.shuffledOrder = makeShuffledOrder(3);
      window.StorageManager.saveSession(session);
    }

    if (session.awaitingNext) {
      const mood = session.lastReaction === "timeout" ? "serious" : session.lastReaction || "neutral";
      stageContainer.setAttribute("data-mood", mood);
      dialogueBox.classList.add("reaction-mode");
      speakerName.textContent = session.lastReaction === "timeout" ? "Hết thời gian" : "Ghi nhận phản hồi";
      const line =
        (config.reactionLines && config.reactionLines[session.lastReaction]) ||
        "Nhà tuyển dụng đã ghi nhận câu trả lời của bạn.";
      currentTalkMode = false;
      stopTypewriter(false);
      dialogueText.textContent = line;
      timerText.textContent = "--:--";
      timerBar.style.width = "0%";
      renderAnswerButtons(qObj, session.chosenShuffledPos, true);
      showNextButton();
      return;
    }

    if (session.questionDeadline && Date.now() >= session.questionDeadline) {
      renderAnswerButtons(qObj, -1, true);
      handleTimeout();
      return;
    }

    if (!session.questionDeadline) {
      session.questionDeadline = Date.now() + (config.timePerQuestion || 60) * 1000;
      window.StorageManager.saveSession(session);
    }

    stageContainer.setAttribute("data-mood", "neutral");
    dialogueBox.classList.remove("reaction-mode");
    nextActionBar.hidden = true;

    renderAnswerButtons(qObj, null, false);
    startTypewriter(qObj.question, true);
    startCountdown();
  }

  function renderAnswerButtons(qObj, chosenPos, locked) {
    answersContainer.innerHTML = "";
    const labels = ["A", "B", "C"];
    session.shuffledOrder.forEach((origIdx, pos) => {
      const ans = qObj.answers[origIdx];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer-btn";
      if (locked) {
        btn.disabled = true;
        if (pos === chosenPos) btn.classList.add("chosen");
        else btn.classList.add("dimmed");
      }
      btn.innerHTML = `
        <span class="answer-key">${labels[pos]}</span>
        <span class="answer-content">${ans.text}</span>
      `;
      btn.addEventListener("click", () => handleSelectAnswer(ans, pos, qObj));
      answersContainer.appendChild(btn);
    });
  }

  function showNextButton() {
    const isLast = session.currentIndex >= config.questions.length - 1;
    btnNext.textContent = isLast ? "XEM KẾT QUẢ CHUNG CUỘC ▶" : "CÂU TIẾP THEO ▶";
    nextActionBar.hidden = false;
  }

  function handleSelectAnswer(ans, pos, qObj) {
    if (!session || session.awaitingNext) return;
    clearCountdown();
    stopTypewriter(true);
    window.AudioFX.playClick();

    const reaction = ans.reaction || (ans.score === 3 ? "happy" : ans.score === 2 ? "thinking" : "serious");
    session.answers[session.currentIndex] = {
      questionIndex: session.currentIndex,
      questionText: qObj.question,
      chosenText: ans.text,
      score: ans.score,
      timedOut: false
    };
    session.awaitingNext = true;
    session.lastReaction = reaction;
    session.chosenShuffledPos = pos;
    session.questionDeadline = null;
    window.StorageManager.saveSession(session);

    stageContainer.setAttribute("data-mood", reaction);
    dialogueBox.classList.add("reaction-mode");
    speakerName.textContent = "Ghi nhận phản hồi";
    const reactionMsg =
      (config.reactionLines && config.reactionLines[reaction]) ||
      "Nhà tuyển dụng ghi nhận câu trả lời của bạn.";
    startTypewriter(reactionMsg, false);

    renderAnswerButtons(qObj, pos, true);
    showNextButton();
  }

  function handleTimeout() {
    if (!session || session.awaitingNext) return;
    clearCountdown();
    stopTypewriter(true);
    window.AudioFX.playTimeout();

    const qObj = config.questions[session.currentIndex];
    session.answers[session.currentIndex] = {
      questionIndex: session.currentIndex,
      questionText: qObj.question,
      chosenText: "",
      score: 0,
      timedOut: true
    };
    session.awaitingNext = true;
    session.lastReaction = "timeout";
    session.chosenShuffledPos = -1;
    session.questionDeadline = null;
    window.StorageManager.saveSession(session);

    timerText.textContent = "00:00";
    timerBar.style.width = "0%";
    stageContainer.setAttribute("data-mood", "serious");
    dialogueBox.classList.add("reaction-mode");
    speakerName.textContent = "Hết thời gian";
    const timeoutMsg =
      (config.reactionLines && config.reactionLines.timeout) ||
      "Đã hết 60 giây suy nghĩ! Câu này được ghi nhận 0 điểm.";
    startTypewriter(timeoutMsg, false);

    renderAnswerButtons(qObj, -1, true);
    showNextButton();
  }

  function evaluateResult() {
    const answers = session.answers || [];
    const totalScore = answers.reduce((sum, a) => sum + (a ? a.score : 0), 0);
    const maxScore = config.questions.length * 3;
    const pct = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;

    const passPct = (config.thresholds && config.thresholds.passPercent) ?? 75;
    const considerPct = (config.thresholds && config.thresholds.considerPercent) ?? 55;

    let tierKey = "fail";
    if (pct >= passPct) tierKey = "pass";
    else if (pct >= considerPct) tierKey = "consider";

    const defaults = {
      pass: { badge: "ĐẬU PHỎNG VẤN", message: "Chúc mừng bạn đã vượt qua buổi phỏng vấn!" },
      consider: { badge: "CÂN NHẮC", message: "Hồ sơ của bạn đang được đưa vào danh sách cân nhắc thêm." },
      fail: { badge: "TRƯỢT", message: "Cảm ơn bạn đã tham gia, hẹn gặp lại ở cơ hội khác phù hợp hơn." }
    };
    const tierInfo = (config.resultSummaries && config.resultSummaries[tierKey]) || defaults[tierKey];
    return { totalScore, maxScore, tierKey, tierInfo };
  }

  function renderResultScreen(playFanfare = false) {
    clearCountdown();
    stopTypewriter(false);
    showScreen(screenResult);
    window.scrollTo({ top: 0, behavior: "smooth" });

    const cand = findCandidate(session.characterId);
    const { totalScore, maxScore, tierKey, tierInfo } = evaluateResult();

    if (playFanfare) window.AudioFX.playResult(tierKey);

    resultAvatar.innerHTML = cand ? cand.avatarSvg : "";
    resultPlayerName.textContent = session.playerName;
    const finishedDate = session.completedAt
      ? new Date(session.completedAt).toLocaleString("vi-VN")
      : "";
    resultMeta.textContent = `Nhân vật: ${cand ? cand.name : ""} · ${finishedDate}`;

    resultBadge.textContent = tierInfo.badge;
    resultBadge.className = `result-badge pixel-font tier-${tierKey}`;
    resultTotalScore.textContent = String(totalScore);
    resultMaxScore.textContent = `/ ${maxScore} điểm`;
    resultComment.textContent = tierInfo.message;

    const breakdownTitle = document.querySelector(".breakdown-title");
    if (breakdownTitle) {
      breakdownTitle.textContent = `BẢNG ĐIỂM CHI TIẾT (${config.questions.length} CÂU)`;
    }

    breakdownList.innerHTML = "";
    config.questions.forEach((q, idx) => {
      const rec = (session.answers && session.answers[idx]) || {
        questionText: q.question,
        chosenText: "",
        score: 0,
        timedOut: true
      };
      const row = document.createElement("div");
      row.className = "breakdown-item";

      const head = document.createElement("div");
      head.className = "bd-head";

      const qP = document.createElement("p");
      qP.className = "bd-q";
      qP.textContent = `Câu ${idx + 1}: ${q.question}`;

      const scoreBadge = document.createElement("div");
      scoreBadge.className = `bd-score pixel-font s-${rec.score}`;
      scoreBadge.textContent = `${rec.score} điểm`;

      head.appendChild(qP);
      head.appendChild(scoreBadge);

      const aP = document.createElement("p");
      aP.className = "bd-a" + (rec.timedOut ? " timeout-ans" : "");
      aP.textContent = rec.timedOut
        ? "⏱ Hết giờ (Không chọn phương án nào)"
        : `Lựa chọn: “${rec.chosenText}”`;

      row.appendChild(head);
      row.appendChild(aP);
      breakdownList.appendChild(row);
    });

    btnDevReset.hidden = !config.DEV_ALLOW_REPLAY;

    btnExportPng.onclick = () => {
      window.AudioFX.playClick();
      window.ExportCard.downloadResultPng({
        session,
        candidate: cand,
        config,
        totalScore,
        maxScore,
        tierKey,
        tierInfo
      });
    };
  }

  // Sự kiện UI
  btnMute.addEventListener("click", () => {
    window.AudioFX.toggleMute();
    syncMuteUi();
  });

  dialogueBox.addEventListener("click", () => {
    if (isTyping) stopTypewriter(true);
  });

  startForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleanName = inputName.value.trim();
    if (!cleanName) {
      nameError.hidden = false;
      inputName.focus();
      return;
    }
    nameError.hidden = true;
    window.AudioFX.playClick();

    session = {
      status: "in_progress",
      playerName: cleanName,
      characterId: selectedCharId,
      currentIndex: 0,
      shuffledOrder: makeShuffledOrder(3),
      questionDeadline: Date.now() + (config.timePerQuestion || 60) * 1000,
      awaitingNext: false,
      lastReaction: "neutral",
      chosenShuffledPos: null,
      answers: [],
      startedAt: new Date().toISOString(),
      completedAt: null
    };
    window.StorageManager.saveSession(session);
    window.scrollTo({ top: 0, behavior: "smooth" });
    renderCurrentQuestion();
  });

  inputName.addEventListener("input", () => {
    if (inputName.value.trim()) nameError.hidden = true;
  });

  btnNext.addEventListener("click", () => {
    if (!session) return;
    window.AudioFX.playClick();

    if (session.currentIndex >= config.questions.length - 1) {
      session.status = "completed";
      session.awaitingNext = false;
      session.completedAt = new Date().toISOString();
      window.StorageManager.saveSession(session);
      renderResultScreen(true);
    } else {
      session.currentIndex += 1;
      session.shuffledOrder = makeShuffledOrder(3);
      session.questionDeadline = Date.now() + (config.timePerQuestion || 60) * 1000;
      session.awaitingNext = false;
      session.lastReaction = "neutral";
      session.chosenShuffledPos = null;
      window.StorageManager.saveSession(session);
      window.scrollTo({ top: 0, behavior: "smooth" });
      renderCurrentQuestion();
    }
  });

  btnDevReset.addEventListener("click", async () => {
    if (!config.DEV_ALLOW_REPLAY) return;
    await window.StorageManager.resetForDev();
    session = null;
    inputName.value = "";
    showScreen(screenStart);
  });

  async function boot() {
    try {
      validateConfig(config);
    } catch (err) {
      screenStart.innerHTML = `<section class="panel pixel-box"><h2 class="pixel-font">Lỗi cấu hình câu hỏi</h2><p>${err.message}</p></section>`;
      return;
    }

    if (config.title) {
      elTitle.textContent = config.title;
      document.title = config.title;
    }
    if (config.subtitle) {
      elSubtitle.textContent = config.subtitle;
    }

    syncMuteUi();
    renderCharacterSelector();

    const saved = await window.StorageManager.loadSession();
    if (saved && saved.status === "completed") {
      session = saved;
      renderResultScreen(false);
    } else if (saved && saved.status === "in_progress" && saved.currentIndex < config.questions.length) {
      session = saved;
      renderCurrentQuestion();
    } else {
      showScreen(screenStart);
    }
  }

  boot();
})();
