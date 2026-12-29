// Engine Utama Petualangan Garuda Muda — Game Edukasi PKn SD

(() => {
  const STORAGE_KEY = 'garuda_muda_pkn_v1';

  // -----------------------------
  // State & Persistence
  // -----------------------------
  const state = {
    playerName: 'Sahabat Garuda',
    playerGrade: 'Kelas 4 SD',
    playerSchool: 'SD Nusantara',
    score: 0,
    islandStars: {},
    minigamesDone: {},
    bestCerdasCermat: 0,
    lastResult: {
      headline: 'Sertifikat Kemajuan Belajar',
      subline: 'Rekap pencapaian belajar Pancasila & Kewarganegaraan:',
      accuracy: 100
    },
    activeScreen: 'start',
    activeIslandId: null,
    quiz: {
      mode: 'island', // 'island' | 'cerdas'
      title: '',
      tag: '',
      questions: [],
      index: 0,
      correct: 0,
      answered: false,
      combo: 0,
      hearts: 3,
      timeLeft: 15,
      timerId: null
    },
    replayAction: null
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.playerName === 'string' && saved.playerName.trim()) {
        state.playerName = saved.playerName.trim();
      }
      if (typeof saved.playerGrade === 'string' && saved.playerGrade.trim()) {
        state.playerGrade = saved.playerGrade;
      }
      if (typeof saved.playerSchool === 'string' && saved.playerSchool.trim()) {
        state.playerSchool = saved.playerSchool;
      }
      if (Number.isFinite(saved.score)) state.score = Math.max(0, saved.score);
      if (saved.islandStars && typeof saved.islandStars === 'object') {
        state.islandStars = saved.islandStars;
      }
      if (saved.minigamesDone && typeof saved.minigamesDone === 'object') {
        state.minigamesDone = saved.minigamesDone;
      }
      if (Number.isFinite(saved.bestCerdasCermat)) {
        state.bestCerdasCermat = Math.max(0, saved.bestCerdasCermat);
      }
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        playerName: state.playerName,
        playerGrade: state.playerGrade,
        playerSchool: state.playerSchool,
        score: state.score,
        islandStars: state.islandStars,
        minigamesDone: state.minigamesDone,
        bestCerdasCermat: state.bestCerdasCermat
      }));
    } catch (_) {}
  }

  // -----------------------------
  // Helpers
  // -----------------------------
  const $ = (id) => document.getElementById(id);

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function totalStars() {
    return PULAU_PKN.reduce((sum, p) => sum + (state.islandStars[p.id] || 0), 0);
  }

  function maxStars() {
    return PULAU_PKN.length * 3;
  }

  function computeRank() {
    const stars = totalStars();
    if (stars >= 13 || state.score >= 1000) return 'Duta Pancasila Utama ⭐⭐⭐';
    if (stars >= 8 || state.score >= 550) return 'Pelajar Pancasila Teladan ⭐⭐';
    if (stars >= 3 || state.score >= 200) return 'Tunas Garuda Berprestasi ⭐';
    return 'Penjelajah Garuda Muda';
  }

  function stopQuizTimer() {
    if (state.quiz.timerId) {
      clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
  }

  function syncProfileFromInputs() {
    const nameVal = $('input-name').value.trim();
    const schoolVal = $('input-school').value.trim();
    state.playerName = nameVal || 'Sahabat Garuda';
    state.playerGrade = $('input-grade').value || 'Kelas 4 SD';
    state.playerSchool = schoolVal || 'SD Nusantara';
    saveProgress();
    updateHud();
  }

  function updateHud() {
    $('hud-score').textContent = state.score;
    $('hud-stars').textContent = `${totalStars()}/${maxStars()}`;
    $('hud-player-badge').textContent = `${state.playerName} • ${state.playerGrade}`;
    const bestEl = $('hub-best-cerdas');
    if (bestEl) bestEl.textContent = `Rekor: ${state.bestCerdasCermat}`;
  }

  // -----------------------------
  // Screen Navigation
  // -----------------------------
  const SCREENS = ['start', 'hub', 'summary', 'quiz', 'minigame', 'encyclopedia', 'result'];

  function showScreen(name) {
    stopQuizTimer();
    state.activeScreen = name;
    SCREENS.forEach((s) => {
      const el = $(`screen-${s}`);
      if (el) el.classList.toggle('hidden', s !== name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // -----------------------------
  // Confetti Engine (Pauses when idle)
  // -----------------------------
  const confettiCanvas = $('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let particles = [];
  let animRunning = false;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfetti);
  resizeConfetti();

  function spawnConfetti(count, burstCenter = false) {
    const colors = ['#ef4444', '#fbbf24', '#22c55e', '#38bdf8', '#a855f7', '#ffffff'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: burstCenter ? window.innerWidth / 2 : Math.random() * window.innerWidth,
        y: burstCenter ? window.innerHeight * 0.45 : -15,
        vx: (Math.random() - 0.5) * (burstCenter ? 13 : 6),
        vy: burstCenter ? (Math.random() - 0.7) * 12 : Math.random() * 5 + 2.5,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: burstCenter ? 65 : 170
      });
    }
    if (!animRunning) {
      animRunning = true;
      requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.life -= 1;
      confettiCtx.fillStyle = p.color;
      confettiCtx.beginPath();
      confettiCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      confettiCtx.fill();
      if (p.life <= 0 || p.y > window.innerHeight + 20) {
        particles.splice(i, 1);
      }
    }
    if (particles.length > 0) {
      requestAnimationFrame(tickConfetti);
    } else {
      animRunning = false;
    }
  }

  // -----------------------------
  // Home & Hub Rendering
  // -----------------------------
  function renderHeroShields() {
    const strip = $('hero-shields');
    strip.innerHTML = SILA_LIST.map((s) => `
      <div class="mini-shield-pill" title="Sila ${s.num}: ${escapeHtml(s.sila)}">
        ${SILA_SVGS[s.key].replace('width="44" height="44"', 'width="26" height="26"')}
        <span>Sila ${s.num}: ${escapeHtml(s.symbol)}</span>
      </div>
    `).join('');
  }

  function renderHub() {
    updateHud();
    const grid = $('islands-grid');
    grid.innerHTML = PULAU_PKN.map((pulau, idx) => {
      const earned = state.islandStars[pulau.id] || 0;
      const starText = '★'.repeat(earned) + '☆'.repeat(3 - earned);
      return `
        <article class="island-card" style="border-top: 6px solid ${pulau.colorBorder};">
          <div>
            <div class="island-top">
              <div style="display:flex; align-items:center; gap:12px;">
                <div class="island-icon" style="background:${pulau.colorBg}; border:2px solid ${pulau.colorBorder};">
                  ${pulau.icon}
                </div>
                <div>
                  <span class="badge-pill ${pulau.badgeClass}">Pulau ${idx + 1} • ${escapeHtml(pulau.gradeTag)}</span>
                </div>
              </div>
              <div class="island-stars" title="${earned} dari 3 bintang">${starText}</div>
            </div>
            <h3 class="island-title" style="margin-top:10px;">${escapeHtml(pulau.name)}</h3>
            <p class="island-desc">${escapeHtml(pulau.subtitle)}</p>
          </div>

          <div class="island-actions">
            <button class="btn-3d btn-light" type="button" data-summary-id="${pulau.id}">
              📖 Materi
            </button>
            <button class="btn-3d btn-primary btn-play" type="button" data-play-id="${pulau.id}">
              🚀 Mulai Misi
            </button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-summary-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        openIslandSummary(btn.getAttribute('data-summary-id'));
      });
    });

    grid.querySelectorAll('[data-play-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        startIslandQuiz(btn.getAttribute('data-play-id'));
      });
    });

    showScreen('hub');
  }

  // -----------------------------
  // Island Summary Screen
  // -----------------------------
  function openIslandSummary(islandId) {
    const pulau = PULAU_PKN.find((p) => p.id === islandId);
    if (!pulau) return;
    state.activeIslandId = islandId;
    $('sum-icon').textContent = pulau.icon;
    $('sum-icon').style.background = pulau.colorBg;
    $('sum-grade').textContent = pulau.gradeTag;
    $('sum-title').textContent = pulau.name;

    $('sum-cards').innerHTML = pulau.summaryCards.map((c, i) => `
      <div class="ency-card" style="background:${pulau.colorBg}; border-color:${pulau.colorBorder};">
        <span class="badge-pill ${pulau.badgeClass}" style="align-self:flex-start;">Kartu Pintar ${i + 1}</span>
        <h4 class="font-game" style="font-size:1.1rem; color:#0f172a;">${escapeHtml(c.title)}</h4>
        <p style="font-size:0.9rem; color:#334155; line-height:1.5;">${escapeHtml(c.text)}</p>
      </div>
    `).join('');

    showScreen('summary');
  }

  // -----------------------------
  // Quiz Engine (Island & Cerdas Cermat)
  // -----------------------------
  function startIslandQuiz(islandId) {
    const pulau = PULAU_PKN.find((p) => p.id === islandId);
    if (!pulau) return;
    state.activeIslandId = islandId;

    const prepared = shuffle(pulau.questions).map((q) => ({
      ...q,
      answers: shuffle(q.answers)
    }));

    state.quiz = {
      mode: 'island',
      title: pulau.name,
      tag: `MISI ${pulau.name.toUpperCase()}`,
      questions: prepared,
      index: 0,
      correct: 0,
      answered: false,
      combo: 0,
      hearts: 3,
      timeLeft: 15,
      timerId: null
    };
    state.replayAction = () => startIslandQuiz(islandId);

    showScreen('quiz');
    renderQuizQuestion();
  }

  function startCerdasCermat() {
    const allQuestions = PULAU_PKN.flatMap((p) =>
      p.questions.map((q) => ({ ...q, islandName: p.name }))
    );
    const chosen = shuffle(allQuestions).slice(0, 10).map((q) => ({
      ...q,
      answers: shuffle(q.answers)
    }));

    state.quiz = {
      mode: 'cerdas',
      title: 'Cerdas Cermat Garuda (15 Detik/Soal)',
      tag: '⚡ MODE CEPAT',
      questions: chosen,
      index: 0,
      correct: 0,
      answered: false,
      combo: 0,
      hearts: 3,
      timeLeft: 15,
      timerId: null
    };
    state.replayAction = () => startCerdasCermat();

    showScreen('quiz');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    stopQuizTimer();
    const qState = state.quiz;
    const q = qState.questions[qState.index];
    if (!q) return finishQuiz();

    qState.answered = false;
    $('quiz-tag').textContent = qState.tag;
    $('quiz-title').textContent = qState.title;
    $('quiz-idx').textContent = qState.index + 1;
    $('quiz-total').textContent = qState.questions.length;
    $('quiz-progress').style.width = `${(qState.index / qState.questions.length) * 100}%`;

    const isCerdas = qState.mode === 'cerdas';
    $('quiz-hearts').classList.toggle('hidden', !isCerdas);
    $('quiz-timer-row').classList.toggle('hidden', !isCerdas);
    $('quiz-hearts').textContent = '❤️'.repeat(qState.hearts) + '🤍'.repeat(Math.max(0, 3 - qState.hearts));

    const comboBadge = $('quiz-combo-badge');
    if (qState.combo >= 2) {
      comboBadge.textContent = `Combo x${Math.min(qState.combo, 4)}`;
      comboBadge.classList.remove('hidden');
    } else {
      comboBadge.classList.add('hidden');
    }

    $('q-icon').textContent = q.icon;
    $('q-text').textContent = q.text;
    $('q-clue').textContent = `💡 Petunjuk: ${q.clue}`;

    const grid = $('answers-grid');
    grid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    q.answers.forEach((ans, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'answer-btn';
      btn.setAttribute('data-idx', String(idx));
      btn.innerHTML = `
        <span><strong>${letters[idx]}.</strong> ${escapeHtml(ans.text)}</span>
        <span class="key-badge">${idx + 1}</span>
      `;
      btn.addEventListener('click', () => handleQuizAnswer(ans.correct, btn, q));
      grid.appendChild(btn);
    });

    $('feedback-banner').classList.add('hidden');

    if (isCerdas) {
      qState.timeLeft = 15;
      $('quiz-timer-text').textContent = '15d';
      $('quiz-timer-bar').style.width = '100%';
      qState.timerId = setInterval(() => {
        qState.timeLeft -= 1;
        $('quiz-timer-text').textContent = `${Math.max(0, qState.timeLeft)}d`;
        $('quiz-timer-bar').style.width = `${(Math.max(0, qState.timeLeft) / 15) * 100}%`;
        if (qState.timeLeft <= 4 && qState.timeLeft > 0) SoundFX.tick();
        if (qState.timeLeft <= 0) {
          stopQuizTimer();
          handleQuizTimeout(q);
        }
      }, 1000);
    }
  }

  function lockAnswersAndHighlight(q) {
    const buttons = $('answers-grid').querySelectorAll('button');
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (q.answers[i] && q.answers[i].correct) {
        btn.classList.add('correct');
      }
    });
  }

  function handleQuizAnswer(isCorrect, buttonEl, q) {
    const qState = state.quiz;
    if (qState.answered) return;
    qState.answered = true;
    stopQuizTimer();

    lockAnswersAndHighlight(q);

    const banner = $('feedback-banner');
    banner.classList.remove('hidden', 'ok', 'err');

    if (isCorrect) {
      qState.correct += 1;
      qState.combo += 1;
      const mult = qState.mode === 'cerdas' ? Math.min(qState.combo, 4) : 1;
      const gained = 25 * mult;
      state.score += gained;
      if (qState.mode === 'cerdas' && state.score > state.bestCerdasCermat) {
        state.bestCerdasCermat = state.score;
      }
      SoundFX.correct(qState.combo);
      spawnConfetti(28, true);

      banner.classList.add('ok');
      $('feedback-text').innerHTML = `
        <strong>✅ Hebat! (+${gained} Poin${mult > 1 ? ` • Combo x${mult}` : ''})</strong><br>
        <span>${escapeHtml(q.explanation)}</span>
      `;
    } else {
      qState.combo = 0;
      if (qState.mode === 'cerdas') qState.hearts = Math.max(0, qState.hearts - 1);
      buttonEl.classList.add('wrong');
      SoundFX.wrong();

      banner.classList.add('err');
      $('feedback-text').innerHTML = `
        <strong>❌ Hampir tepat! Ayo ingat penjelasannya:</strong><br>
        <span>${escapeHtml(q.explanation)}</span>
      `;
    }

    $('quiz-hearts').textContent = '❤️'.repeat(qState.hearts) + '🤍'.repeat(Math.max(0, 3 - qState.hearts));
    saveProgress();
    updateHud();

    $('btn-next-question').textContent =
      (qState.mode === 'cerdas' && qState.hearts <= 0) || qState.index + 1 >= qState.questions.length
        ? 'Lihat Hasil 🏆'
        : 'Lanjut ➡️';
    $('btn-next-question').focus();
  }

  function handleQuizTimeout(q) {
    const qState = state.quiz;
    if (qState.answered) return;
    qState.answered = true;
    qState.combo = 0;
    qState.hearts = Math.max(0, qState.hearts - 1);
    SoundFX.wrong();
    lockAnswersAndHighlight(q);

    const banner = $('feedback-banner');
    banner.classList.remove('hidden', 'ok', 'err');
    banner.classList.add('err');
    $('feedback-text').innerHTML = `
      <strong>⏱️ Waktu habis!</strong><br>
      <span>${escapeHtml(q.explanation)}</span>
    `;
    $('quiz-hearts').textContent = '❤️'.repeat(qState.hearts) + '🤍'.repeat(Math.max(0, 3 - qState.hearts));
    $('btn-next-question').textContent =
      qState.hearts <= 0 || qState.index + 1 >= qState.questions.length ? 'Lihat Hasil 🏆' : 'Lanjut ➡️';
  }

  function advanceQuiz() {
    SoundFX.click();
    const qState = state.quiz;
    if (qState.mode === 'cerdas' && qState.hearts <= 0) {
      return finishQuiz();
    }
    qState.index += 1;
    if (qState.index >= qState.questions.length) {
      finishQuiz();
    } else {
      renderQuizQuestion();
    }
  }

  function finishQuiz() {
    stopQuizTimer();
    const qState = state.quiz;
    const totalQ = qState.questions.length || 1;
    const accuracy = Math.round((qState.correct / totalQ) * 100);

    if (qState.mode === 'island' && state.activeIslandId) {
      let stars = 1;
      if (accuracy >= 80) stars = 3;
      else if (accuracy >= 50) stars = 2;
      const prev = state.islandStars[state.activeIslandId] || 0;
      state.islandStars[state.activeIslandId] = Math.max(prev, stars);
    }

    if (qState.mode === 'cerdas') {
      const sessionBonus = qState.correct * 10;
      state.score += sessionBonus;
      if (state.score > state.bestCerdasCermat) {
        state.bestCerdasCermat = state.score;
      }
    }

    saveProgress();
    updateHud();
    showResultScreen({
      headline: qState.mode === 'cerdas' ? 'CERDAS CERMAT GARUDA SELESAI!' : `MISI ${qState.title.toUpperCase()} TUNTAS!`,
      subline: 'Diberikan atas ketekunan dan semangat belajar nilai-nilai Pancasila kepada:',
      accuracy
    });
  }

  // -----------------------------
  // 4 Interactive Mini-Games
  // -----------------------------
  function openMiniGame(kind) {
    SoundFX.click();
    $('mg-feedback').classList.add('hidden');
    $('btn-mg-next').classList.add('hidden');

    if (kind === 'match') return initMatchMiniGame();
    if (kind === 'hak') return initHakMiniGame();
    if (kind === 'sikap') return initSikapMiniGame();
    if (kind === 'order') return initOrderMiniGame();
  }

  // Mini-Game A: Pasangkan Simbol & Sila
  function initMatchMiniGame() {
    state.replayAction = () => initMatchMiniGame();
    $('mg-badge').textContent = 'Mini-Game 1 • Simbol Garuda';
    $('mg-title').textContent = 'Pasangkan 5 Simbol & Sila Pancasila';
    $('mg-subtitle').textContent = 'Klik satu gambar perisai di sebelah kiri, lalu klik bunyi sila pasangannya di sebelah kanan.';

    const leftItems = shuffle(MATCH_SILAS);
    const rightItems = shuffle(MATCH_SILAS);
    let selectedSymbolId = null;
    const matchedIds = new Set();
    let mistakes = 0;

    function render() {
      const stage = $('mg-stage');
      stage.innerHTML = `
        <div class="match-board">
          <div class="match-col" id="mg-left-col">
            ${leftItems.map((item) => {
              const isMatched = matchedIds.has(item.id);
              const isSel = selectedSymbolId === item.id;
              return `
                <button type="button" class="match-card ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-sym-id="${item.id}" ${isMatched ? 'disabled' : ''}>
                  ${item.svg}
                  <div>
                    <div style="font-weight:700;">${escapeHtml(item.symbol)}</div>
                    <div style="font-size:0.78rem; color:#64748b;">Perisai Pancasila</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
          <div class="match-col" id="mg-right-col">
            ${rightItems.map((item) => {
              const isMatched = matchedIds.has(item.id);
              return `
                <button type="button" class="match-card ${isMatched ? 'matched' : ''}" data-sila-id="${item.id}" ${isMatched ? 'disabled' : ''}>
                  <span class="seq-num" style="background:${isMatched ? '#16a34a' : '#0284c7'};">${isMatched ? '✓' : '?'}</span>
                  <span>${escapeHtml(item.sila)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-sym-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          SoundFX.click();
          selectedSymbolId = Number(btn.getAttribute('data-sym-id'));
          render();
        });
      });

      stage.querySelectorAll('[data-sila-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = Number(btn.getAttribute('data-sila-id'));
          const fb = $('mg-feedback');
          if (!selectedSymbolId) {
            fb.classList.remove('hidden', 'ok', 'err');
            fb.classList.add('err');
            $('mg-feedback-text').textContent = 'Pilih salah satu gambar simbol perisai di kolom kiri terlebih dahulu ya!';
            return;
          }

          if (selectedSymbolId === targetId) {
            matchedIds.add(targetId);
            const item = MATCH_SILAS.find((m) => m.id === targetId);
            selectedSymbolId = null;
            state.score += 20;
            SoundFX.correct(matchedIds.size);
            spawnConfetti(20, true);
            saveProgress();
            updateHud();

            fb.classList.remove('hidden', 'ok', 'err');
            fb.classList.add('ok');
            $('mg-feedback-text').innerHTML = `<strong>✅ Cocok!</strong> Sila ke-${item.id} (${escapeHtml(item.sila)}) berlambang <strong>${escapeHtml(item.symbol)}</strong>.`;
            render();

            if (matchedIds.size === MATCH_SILAS.length) {
              state.score += 50;
              state.minigamesDone.match = true;
              saveProgress();
              updateHud();
              const accuracy = Math.max(40, Math.round((5 / (5 + mistakes)) * 100));
              setTimeout(() => {
                showResultScreen({
                  headline: 'PAHLAWAN 5 PERISAI PANCASILA!',
                  subline: 'Berhasil memasangkan seluruh simbol Garuda Pancasila dengan tepat:',
                  accuracy
                });
              }, 900);
            }
          } else {
            mistakes += 1;
            SoundFX.wrong();
            btn.classList.add('shake');
            fb.classList.remove('hidden', 'ok', 'err');
            fb.classList.add('err');
            $('mg-feedback-text').textContent = '❌ Belum cocok! Coba ingat kembali arti simbol yang sedang dipilih.';
          }
        });
      });
    }

    render();
    showScreen('minigame');
  }

  // Mini-Game B: Pilah Hak vs Kewajiban
  function initHakMiniGame() {
    state.replayAction = () => initHakMiniGame();
    const cards = shuffle(HAK_KEWAJIBAN_CARDS);
    let idx = 0;
    let correct = 0;

    $('mg-badge').textContent = 'Mini-Game 2 • Aturan & Tanggung Jawab';
    $('mg-title').textContent = 'Kotak Pilah: Hak atau Kewajiban Anak SD?';
    $('mg-subtitle').textContent = 'Tentukan apakah kalimat kegiatan berikut termasuk HAK yang diterima atau KEWAJIBAN yang harus dilakukan!';

    function renderCard() {
      const card = cards[idx];
      $('mg-feedback').classList.add('hidden');
      $('btn-mg-next').classList.add('hidden');

      $('mg-stage').innerHTML = `
        <div style="display:flex; flex-direction:column; gap:14px;">
          <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:700; color:#475569;">
            <span>Kartu ${idx + 1} dari ${cards.length}</span>
            <span>Benar: ${correct}</span>
          </div>
          <div class="sort-card">
            <div style="font-size:3rem;">${card.icon}</div>
            <h3 class="font-game" style="font-size:1.35rem; color:#0f172a; max-width:600px;">${escapeHtml(card.text)}</h3>
          </div>
          <div class="sort-buttons">
            <button id="btn-pick-hak" class="btn-3d btn-blue" type="button">🎁 HAK ANAK (1)</button>
            <button id="btn-pick-kewajiban" class="btn-3d btn-green" type="button">🛠️ KEWAJIBAN ANAK (2)</button>
          </div>
        </div>
      `;

      const handlePick = (choice) => {
        $('btn-pick-hak').disabled = true;
        $('btn-pick-kewajiban').disabled = true;
        const ok = choice === card.type;
        const fb = $('mg-feedback');
        fb.classList.remove('hidden', 'ok', 'err');
        if (ok) {
          correct += 1;
          state.score += 20;
          SoundFX.correct(correct);
          spawnConfetti(18, true);
          fb.classList.add('ok');
          $('mg-feedback-text').innerHTML = `<strong>✅ Tepat! (${card.type.toUpperCase()})</strong><br><span>${escapeHtml(card.reason)}</span>`;
        } else {
          SoundFX.wrong();
          fb.classList.add('err');
          $('mg-feedback-text').innerHTML = `<strong>❌ Ini termasuk ${card.type.toUpperCase()}</strong><br><span>${escapeHtml(card.reason)}</span>`;
        }
        saveProgress();
        updateHud();

        const nextBtn = $('btn-mg-next');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = idx + 1 >= cards.length ? 'Lihat Hasil 🏆' : 'Kartu Berikutnya ➡️';
        nextBtn.onclick = () => {
          SoundFX.click();
          idx += 1;
          if (idx >= cards.length) {
            state.minigamesDone.hak = true;
            saveProgress();
            showResultScreen({
              headline: 'DUTA BUDAYA TERTIB: HAK & KEWAJIBAN!',
              subline: 'Berhasil memilah hak dan kewajiban anak SD dengan penuh tanggung jawab:',
              accuracy: Math.round((correct / cards.length) * 100)
            });
          } else {
            renderCard();
          }
        };
      };

      $('btn-pick-hak').addEventListener('click', () => handlePick('hak'));
      $('btn-pick-kewajiban').addEventListener('click', () => handlePick('kewajiban'));
    }

    renderCard();
    showScreen('minigame');
  }

  // Mini-Game C: Detektif Sikap Pancasila
  function initSikapMiniGame() {
    state.replayAction = () => initSikapMiniGame();
    const cards = shuffle(SIKAP_CARDS);
    let idx = 0;
    let correct = 0;

    $('mg-badge').textContent = 'Mini-Game 3 • Budi Pekerti Pancasila';
    $('mg-title').textContent = 'Detektif Sikap Pancasila';
    $('mg-subtitle').textContent = 'Periksa setiap kejadian di sekolah/rumah. Apakah sikap ini Terpuji atau Perlu Diperbaiki?';

    function renderScene() {
      const item = cards[idx];
      $('mg-feedback').classList.add('hidden');
      $('btn-mg-next').classList.add('hidden');

      $('mg-stage').innerHTML = `
        <div style="display:flex; flex-direction:column; gap:14px;">
          <div style="display:flex; justify-content:space-between; font-size:0.9rem; font-weight:700; color:#475569;">
            <span>Kasus ${idx + 1} dari ${cards.length}</span>
            <span>Terpecahkan: ${correct}</span>
          </div>
          <div class="sort-card" style="background:#f0fdf4; border-color:#86efac; border-bottom-color:#22c55e;">
            <div style="font-size:3rem;">${item.icon}</div>
            <h3 class="font-game" style="font-size:1.3rem; color:#0f172a; max-width:620px;">${escapeHtml(item.scene)}</h3>
          </div>
          <div class="sort-buttons">
            <button id="btn-sikap-good" class="btn-3d btn-green" type="button">👍 Sikap Terpuji (1)</button>
            <button id="btn-sikap-bad" class="btn-3d btn-primary" type="button">⚠️ Perlu Diperbaiki (2)</button>
          </div>
        </div>
      `;

      const pick = (isGoodChoice) => {
        $('btn-sikap-good').disabled = true;
        $('btn-sikap-bad').disabled = true;
        const ok = isGoodChoice === item.good;
        const fb = $('mg-feedback');
        fb.classList.remove('hidden', 'ok', 'err');

        if (ok) {
          correct += 1;
          state.score += 20;
          SoundFX.correct(correct);
          spawnConfetti(18, true);
          fb.classList.add('ok');
          $('mg-feedback-text').innerHTML = `<strong>✅ Analisis Detektif Tepat!</strong> (${escapeHtml(item.sila)})<br><span>${escapeHtml(item.reason)}</span>`;
        } else {
          SoundFX.wrong();
          fb.classList.add('err');
          $('mg-feedback-text').innerHTML = `<strong>❌ Cek lagi!</strong> (${escapeHtml(item.sila)})<br><span>${escapeHtml(item.reason)}</span>`;
        }

        saveProgress();
        updateHud();

        const nextBtn = $('btn-mg-next');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = idx + 1 >= cards.length ? 'Lihat Hasil 🏆' : 'Kasus Berikutnya ➡️';
        nextBtn.onclick = () => {
          SoundFX.click();
          idx += 1;
          if (idx >= cards.length) {
            state.minigamesDone.sikap = true;
            saveProgress();
            showResultScreen({
              headline: 'DETEKTIF SIKAP PANCASILA HEBAT!',
              subline: 'Berhasil membedakan perilaku terpuji dan tindakan yang perlu diperbaiki:',
              accuracy: Math.round((correct / cards.length) * 100)
            });
          } else {
            renderScene();
          }
        };
      };

      $('btn-sikap-good').addEventListener('click', () => pick(true));
      $('btn-sikap-bad').addEventListener('click', () => pick(false));
    }

    renderScene();
    showScreen('minigame');
  }

  // Mini-Game D: Susun Urutan Pancasila & Sumpah Pemuda
  function initOrderMiniGame() {
    state.replayAction = () => initOrderMiniGame();
    let round = 0;
    let totalAttempts = 0;
    let totalSuccess = 0;

    function startRound() {
      const puzzle = SEQUENCE_PUZZLES[round];
      const pool = shuffle(puzzle.items.map((text, idx) => ({ idx, text })));
      const slots = new Array(puzzle.items.length).fill(null);

      $('mg-badge').textContent = `Mini-Game 4 • Ronde ${round + 1} dari ${SEQUENCE_PUZZLES.length}`;
      $('mg-title').textContent = puzzle.title;
      $('mg-subtitle').textContent = puzzle.instruction;
      $('mg-feedback').classList.add('hidden');
      $('btn-mg-next').classList.add('hidden');

      function renderBoard() {
        const usedIndices = new Set(slots.filter(Boolean).map((s) => s.idx));
        const allFilled = slots.every(Boolean);

        $('mg-stage').innerHTML = `
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div class="seq-slots">
              ${slots.map((item, pos) => `
                <div class="seq-slot ${item ? 'filled' : ''}" data-slot="${pos}" title="Klik untuk mengosongkan kotak">
                  <span class="seq-num">${pos + 1}</span>
                  <span class="font-game" style="font-size:0.96rem; color:${item ? '#0f172a' : '#94a3b8'};">
                    ${item ? escapeHtml(item.text) : `Pilih urutan ke-${pos + 1} dari pilihan di bawah...`}
                  </span>
                </div>
              `).join('')}
            </div>

            <div class="seq-pool">
              ${pool.map((chip) => `
                <button type="button" class="seq-chip" data-chip-idx="${chip.idx}" ${usedIndices.has(chip.idx) ? 'disabled' : ''}>
                  ${escapeHtml(chip.text)}
                </button>
              `).join('')}
            </div>

            <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              <button id="btn-seq-reset" class="btn-3d btn-light" type="button">🔄 Ulangi Susunan</button>
              <button id="btn-seq-check" class="btn-3d btn-primary" type="button" ${allFilled ? '' : 'disabled style="opacity:0.5; cursor:not-allowed;"'}>
                ✅ Periksa Urutan
              </button>
            </div>
          </div>
        `;

        $('mg-stage').querySelectorAll('[data-chip-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const cIdx = Number(btn.getAttribute('data-chip-idx'));
            const emptyPos = slots.findIndex((s) => s === null);
            if (emptyPos === -1) return;
            SoundFX.click();
            slots[emptyPos] = pool.find((p) => p.idx === cIdx);
            renderBoard();
          });
        });

        $('mg-stage').querySelectorAll('[data-slot]').forEach((slotEl) => {
          slotEl.addEventListener('click', () => {
            const pos = Number(slotEl.getAttribute('data-slot'));
            if (!slots[pos]) return;
            SoundFX.click();
            slots[pos] = null;
            renderBoard();
          });
        });

        $('btn-seq-reset').addEventListener('click', () => {
          SoundFX.click();
          for (let i = 0; i < slots.length; i++) slots[i] = null;
          $('mg-feedback').classList.add('hidden');
          renderBoard();
        });

        $('btn-seq-check').addEventListener('click', () => {
          if (!slots.every(Boolean)) return;
          totalAttempts += 1;
          const isAllCorrect = slots.every((item, pos) => item.idx === pos);
          const fb = $('mg-feedback');
          fb.classList.remove('hidden', 'ok', 'err');

          if (isAllCorrect) {
            totalSuccess += 1;
            state.score += 60;
            SoundFX.correct(3);
            spawnConfetti(30, true);
            saveProgress();
            updateHud();

            fb.classList.add('ok');
            $('mg-feedback-text').innerHTML = `<strong>✅ Sempurna!</strong> Urutan ${escapeHtml(puzzle.title)} 100% tepat! (+60 Poin)`;
            const nextBtn = $('btn-mg-next');
            nextBtn.classList.remove('hidden');
            nextBtn.textContent = round + 1 < SEQUENCE_PUZZLES.length ? 'Ronde Berikutnya: Sumpah Pemuda ➡️' : 'Lihat Sertifikat 🏆';
            nextBtn.onclick = () => {
              SoundFX.click();
              round += 1;
              if (round < SEQUENCE_PUZZLES.length) {
                startRound();
              } else {
                state.minigamesDone.order = true;
                saveProgress();
                showResultScreen({
                  headline: 'AHLI TEKS PANCASILA & SUMPAH PEMUDA!',
                  subline: 'Berhasil menyusun sila Pancasila dan ikrar Sumpah Pemuda secara runtut:',
                  accuracy: Math.min(100, Math.round((totalSuccess / totalAttempts) * 100))
                });
              }
            };
          } else {
            SoundFX.wrong();
            fb.classList.add('err');
            const firstWrong = slots.findIndex((item, pos) => item.idx !== pos);
            $('mg-feedback-text').innerHTML = `<strong>❌ Urutan nomor ${firstWrong + 1} belum tepat.</strong> Klik kotak yang ingin ditukar atau tekan Ulangi Susunan.`;
          }
        });
      }

      renderBoard();
    }

    startRound();
    showScreen('minigame');
  }

  // -----------------------------
  // Encyclopedia Screen
  // -----------------------------
  function openEncyclopedia(tab = 'sila') {
    SoundFX.click();
    renderEncyclopediaTab(tab);
    showScreen('encyclopedia');
  }

  function renderEncyclopediaTab(tab) {
    $('ency-tabs').querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
    });

    const box = $('ency-content');
    if (tab === 'sila') {
      box.innerHTML = `
        <div class="ency-grid">
          ${SILA_LIST.map((s) => `
            <div class="ency-card">
              <div style="display:flex; align-items:center; gap:10px;">
                ${SILA_SVGS[s.key]}
                <div>
                  <span class="badge-pill badge-red">Sila ke-${s.num}</span>
                  <h4 class="font-game" style="font-size:1.05rem; margin-top:4px;">${escapeHtml(s.symbol)}</h4>
                </div>
              </div>
              <strong style="font-size:0.95rem; color:#0f172a;">"${escapeHtml(s.sila)}"</strong>
              <p style="font-size:0.86rem; color:#475569; line-height:1.45;">${escapeHtml(s.meaning)}</p>
              <div style="font-size:0.82rem; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:8px; color:#14532d;">
                <strong>Contoh SD:</strong> ${escapeHtml(s.example)}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'garuda') {
      box.innerHTML = `
        <div class="ency-grid">
          ${ENCYCLOPEDIA_DATA.garudaFacts.map((f) => `
            <div class="ency-card">
              <span class="badge-pill badge-gold" style="align-self:flex-start;">${escapeHtml(f.badge)}</span>
              <h4 class="font-game" style="font-size:1.1rem;">${escapeHtml(f.title)}</h4>
              <p style="font-size:0.88rem; color:#475569; line-height:1.5;">${escapeHtml(f.desc)}</p>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'hak') {
      box.innerHTML = `
        <div class="ency-grid">
          ${ENCYCLOPEDIA_DATA.hakKewajibanSummary.map((row) => `
            <div class="ency-card">
              <span class="badge-pill badge-blue" style="align-self:flex-start;">${escapeHtml(row.place)}</span>
              <div style="background:#eff6ff; border-radius:12px; padding:10px; font-size:0.86rem;">
                <strong>🎁 Hak Anak:</strong><br>${escapeHtml(row.hak)}
              </div>
              <div style="background:#f0fdf4; border-radius:12px; padding:10px; font-size:0.86rem;">
                <strong>🛠️ Kewajiban Anak:</strong><br>${escapeHtml(row.kewajiban)}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      box.innerHTML = `
        <div class="ency-grid">
          ${ENCYCLOPEDIA_DATA.budayaNusantara.map((b) => `
            <div class="ency-card">
              <div style="font-size:2.1rem;">${b.icon}</div>
              <h4 class="font-game" style="font-size:1.08rem;">${escapeHtml(b.region)}</h4>
              <p style="font-size:0.88rem; color:#475569; line-height:1.5;">${escapeHtml(b.items)}</p>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // -----------------------------
  // Result & Printable Certificate
  // -----------------------------
  function showResultScreen(opts = {}) {
    SoundFX.fanfare();
    spawnConfetti(110, false);

    if (opts.headline) state.lastResult.headline = opts.headline;
    if (opts.subline) state.lastResult.subline = opts.subline;
    if (Number.isFinite(opts.accuracy)) state.lastResult.accuracy = opts.accuracy;

    $('res-headline').textContent = state.lastResult.headline;
    $('res-subline').textContent = state.lastResult.subline;
    $('cert-name').textContent = state.playerName;
    $('cert-school-grade').textContent = `${state.playerGrade} • ${state.playerSchool}`;
    $('cert-rank').textContent = computeRank();
    $('cert-score').textContent = state.score;
    $('cert-stars').textContent = `${totalStars()}/${maxStars()}`;
    $('cert-accuracy').textContent = `${state.lastResult.accuracy}%`;

    try {
      $('cert-date').textContent = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (_) {
      $('cert-date').textContent = '2026';
    }

    showScreen('result');
  }

  // -----------------------------
  // Event Binding & Boot
  // -----------------------------
  function bindEvents() {
    $('btn-start-adventure').addEventListener('click', () => {
      SoundFX.click();
      syncProfileFromInputs();
      renderHub();
    });

    $('btn-quick-cerdas').addEventListener('click', () => {
      SoundFX.click();
      syncProfileFromInputs();
      startCerdasCermat();
    });

    $('btn-quick-match').addEventListener('click', () => {
      SoundFX.click();
      syncProfileFromInputs();
      openMiniGame('match');
    });

    $('btn-nav-hub').addEventListener('click', () => {
      SoundFX.click();
      syncProfileFromInputs();
      renderHub();
    });

    $('btn-nav-ency').addEventListener('click', () => {
      syncProfileFromInputs();
      openEncyclopedia('sila');
    });

    $('btn-audio-toggle').addEventListener('click', () => {
      const active = SoundFX.toggle();
      $('btn-audio-toggle').textContent = active ? '🔊' : '🔇';
    });

    $('btn-fullscreen').addEventListener('click', () => {
      SoundFX.click();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    $('btn-hub-cerdas').addEventListener('click', () => {
      SoundFX.click();
      startCerdasCermat();
    });

    $('btn-hub-cert').addEventListener('click', () => {
      showResultScreen({
        headline: 'SERTIFIKAT PENJELAJAH GARUDA MUDA',
        subline: 'Rekapitulasi pencapaian belajar PKn & nilai-nilai Pancasila kepada:',
        accuracy: 100
      });
    });

    document.querySelectorAll('[data-minigame]').forEach((tile) => {
      tile.addEventListener('click', () => {
        openMiniGame(tile.getAttribute('data-minigame'));
      });
    });

    $('btn-sum-back').addEventListener('click', () => {
      SoundFX.click();
      renderHub();
    });

    $('btn-sum-play').addEventListener('click', () => {
      SoundFX.click();
      if (state.activeIslandId) startIslandQuiz(state.activeIslandId);
    });

    $('btn-next-question').addEventListener('click', advanceQuiz);

    $('btn-mg-back').addEventListener('click', () => {
      SoundFX.click();
      renderHub();
    });

    $('btn-ency-back').addEventListener('click', () => {
      SoundFX.click();
      renderHub();
    });

    $('ency-tabs').querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        SoundFX.click();
        renderEncyclopediaTab(btn.getAttribute('data-tab'));
      });
    });

    $('btn-res-replay').addEventListener('click', () => {
      SoundFX.click();
      if (typeof state.replayAction === 'function') {
        state.replayAction();
      } else {
        renderHub();
      }
    });

    $('btn-res-hub').addEventListener('click', () => {
      SoundFX.click();
      renderHub();
    });

    $('btn-res-print').addEventListener('click', () => {
      SoundFX.click();
      window.print();
    });

    // Keyboard & Smart TV Remote support
    window.addEventListener('keydown', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
        if (e.key === 'Enter' && state.activeScreen === 'start') {
          $('btn-start-adventure').click();
        }
        return;
      }

      if (state.activeScreen === 'quiz') {
        if (!state.quiz.answered && ['1', '2', '3', '4'].includes(e.key)) {
          const btn = $('answers-grid').querySelector(`[data-idx="${Number(e.key) - 1}"]`);
          if (btn) btn.click();
        } else if (state.quiz.answered && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          advanceQuiz();
        }
      } else if (state.activeScreen === 'minigame') {
        if (e.key === '1') {
          const b1 = $('btn-pick-hak') || $('btn-sikap-good');
          if (b1 && !b1.disabled) b1.click();
        } else if (e.key === '2') {
          const b2 = $('btn-pick-kewajiban') || $('btn-sikap-bad');
          if (b2 && !b2.disabled) b2.click();
        }
      }
    });
  }

  function init() {
    loadProgress();
    $('input-name').value = state.playerName;
    $('input-grade').value = state.playerGrade;
    $('input-school').value = state.playerSchool;
    renderHeroShields();
    updateHud();
    bindEvents();
  }

  init();
})();
