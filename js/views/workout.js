/**
 * FitTrack — Aktif Antrenman Girişi
 * En kritik view: set/tekrar/kilo/RIR girişi, PR tespiti, öneri sistemi.
 */

// ─── State ────────────────────────────────────────────────────────────────────
let wState = null; // { dayKey, date, exercises[], currentIndex, logs:{}, startTime }

// ─── Main Render ──────────────────────────────────────────────────────────────
function renderWorkout(container) {
  const session = DB.getActiveSession();

  if (!session) {
    container.innerHTML = `
      <div style="padding:24px">
        <div class="empty-state">
          <div class="empty-icon">🏋️</div>
          <div class="empty-title">Aktif antrenman yok</div>
          <div class="empty-sub">Ana ekrandan antrenmanını başlat.</div>
        </div>
        <button class="btn btn-primary btn-lg" onclick="navigate('#home')">← Ana Ekrana Dön</button>
      </div>`;
    return;
  }

  wState = session;
  renderCurrentExercise(container);
}

// ─── Main Exercise Renderer ───────────────────────────────────────────────────
function renderCurrentExercise(container) {
  const { exercises, currentIndex, dayKey, date } = wState;
  const program = DB.getProgram() || DEFAULT_PROGRAM;
  const dayInfo = program.days[dayKey];
  const total   = exercises.length;

  // Finished all exercises?
  if (currentIndex >= total) {
    renderWorkoutSummary(container);
    return;
  }

  const exId    = exercises[currentIndex];
  const exercise = EXERCISES[exId];
  if (!exercise) {
    wState.currentIndex++;
    DB.setActiveSession(wState);
    renderCurrentExercise(container);
    return;
  }

  // Get previous log for this exercise + recommendation
  const prevLogs  = DB.getExerciseHistory(exId, 2);
  const prevSets  = prevLogs.length > 0 ? prevLogs[0].sets : null;
  const rec       = Recommendation.getRecommendation(exercise, prevLogs[0] || null);

  // Get or init current log
  if (!wState.logs[exId]) {
    // Pre-fill one set from recommendation
    const startW = rec.nextWeight || exercise.defaultWeight;
    wState.logs[exId] = {
      sets: [{ weight: startW, reps: exercise.targetRepsMax, rir: 2, failure: false }]
    };
    DB.setActiveSession(wState);
  }
  const currentSets = wState.logs[exId].sets;

  const pct = Math.round((currentIndex / total) * 100);
  const prevBestW = prevSets ? Math.max(...prevSets.map(s => Number(s.weight))) : null;
  const prevAvgR  = prevSets ? (prevSets.reduce((a,s) => a+Number(s.reps),0)/prevSets.length).toFixed(1) : null;

  container.innerHTML = `
    <!-- Header -->
    <div class="workout-header">
      <div class="workout-nav">
        <div>
          <div style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:0.06em">${dayInfo ? dayInfo.emoji + ' ' + dayInfo.label : ''}</div>
        </div>
        <div class="workout-ex-progress">${currentIndex + 1} / ${total}</div>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:6px">
        <span style="font-size:11px;color:var(--text-3)">Egzersiz ${currentIndex+1}</span>
        <button class="btn btn-ghost btn-sm" id="quit-btn" style="padding:4px 10px;font-size:12px;min-height:28px">✕ Bırak</button>
      </div>
    </div>

    <!-- Exercise Body -->
    <div class="workout-body" id="workout-body">

      <!-- Animation + Name -->
      <div class="ex-card">
        <div class="ex-card-anim-area">
          <div class="anim-container">
            ${getExerciseAnimation(exercise.animationType)}
            <div class="anim-ring"></div>
          </div>
          <div>
            <div class="ex-name">${exercise.nameTr}</div>
            <div style="display:flex;justify-content:center;margin-top:6px">
              <span class="muscle-badge"><span class="muscle-dot" style="background:${exercise.muscleColor}"></span>${exercise.muscleGroup}</span>
            </div>
            <div class="ex-desc">${exercise.description}</div>
          </div>
        </div>

        <!-- Previous Performance -->
        ${prevSets ? `
          <div class="prev-block" id="prev-block">
            <div>
              <div class="prev-block-label">Geçen Antrenman</div>
              <div class="prev-block-val">${prevLogs[0].sets.length} set · ${prevAvgR} tekrar · ${prevBestW}kg</div>
              <div class="prev-block-date">${formatDate(prevLogs[0].date)}</div>
            </div>
            <div style="text-align:right">
              ${currentSets[0] && prevBestW !== null ? `
                <div class="diff-badge ${currentSets[0].weight > prevBestW ? 'diff-up' : currentSets[0].weight < prevBestW ? 'diff-down' : 'diff-same'}">
                  ${currentSets[0].weight > prevBestW ? '▲ +' : currentSets[0].weight < prevBestW ? '▼ ' : '= '}${Math.abs(currentSets[0].weight - prevBestW)}kg
                </div>` : ''}
            </div>
          </div>` : `
          <div style="padding:10px;background:var(--info-dim);border:1px solid rgba(56,189,248,0.2);border-radius:12px;font-size:13px;color:rgba(56,189,248,0.9);display:flex;gap:8px;align-items:center">
            <span>🌟</span><span>İlk antrenman! Başlangıç ağırlığını belirle.</span>
          </div>`}

        <!-- Recommendation -->
        <div class="rec-banner ${Recommendation.typeToClass(rec.type)}" style="margin-top:10px">
          <span style="font-size:16px">${rec.icon || '💡'}</span>
          <div style="flex:1">
            <span style="font-weight:700">${rec.nextWeight}kg</span>
            <span style="font-size:12px;opacity:0.85;margin-left:6px">${rec.message}</span>
          </div>
        </div>
      </div>

      <!-- Sets Card -->
      <div class="ex-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <div style="font-size:15px;font-weight:700">Setler</div>
          <div style="font-size:12px;color:var(--text-3)">Hedef: ${exercise.targetRepsMin}–${exercise.targetRepsMax} tekrar</div>
        </div>

        <div class="sets-header" style="margin-bottom:6px">
          <span></span>
          <span>KG</span>
          <span>TEKRAR</span>
          <span>ZORLUK</span>
          <span></span>
        </div>

        <div class="sets-table" id="sets-table">
          ${currentSets.map((s, i) => buildSetRow(i, s, exercise)).join('')}
        </div>

        <button class="btn btn-ghost" id="add-set-btn" style="width:100%;margin-top:12px;font-size:14px">
          + Set Ekle
        </button>
      </div>

    </div><!-- /workout-body -->

    <!-- Footer Navigation -->
    <div class="workout-footer">
      <button class="btn btn-secondary" id="prev-ex-btn" style="flex:none;width:48px;padding:0;font-size:20px" ${currentIndex === 0 ? 'disabled style="opacity:0.4"' : ''}>←</button>
      <button class="btn btn-primary" id="next-ex-btn" style="flex:1">
        ${currentIndex === total - 1 ? '✅ Bitir' : 'Sonraki Egzersiz →'}
      </button>
    </div>
  `;

  bindWorkoutEvents(container, exId, exercise, currentSets);
}

// ─── Set Row Builder ──────────────────────────────────────────────────────────
function buildSetRow(idx, set, exercise) {
  const rirOptions = ['F','0','1','2','3+'];
  const selectedRIR = set.failure ? 'F' : (set.rir !== undefined ? (set.rir >= 3 ? '3+' : String(set.rir)) : '2');

  return `
    <div class="set-row ${set.done ? 'set-completed' : ''}" data-set-idx="${idx}">
      <div class="set-num">${idx+1}</div>

      <!-- KG Stepper -->
      <div class="set-field-wrap">
        <div class="set-col-label">KG</div>
        <div class="stepper">
          <button class="stepper-btn" data-action="dec-weight" data-idx="${idx}" data-step="${exercise.weightStep}">−</button>
          <input type="number" class="stepper-val" data-field="weight" data-idx="${idx}"
            value="${set.weight}" min="0" max="500" step="${exercise.weightStep}"
            inputmode="decimal" style="min-width:52px">
          <button class="stepper-btn" data-action="inc-weight" data-idx="${idx}" data-step="${exercise.weightStep}">+</button>
        </div>
      </div>

      <!-- Reps Stepper -->
      <div class="set-field-wrap">
        <div class="set-col-label">TEKRAR</div>
        <div class="stepper">
          <button class="stepper-btn" data-action="dec-reps" data-idx="${idx}">−</button>
          <input type="number" class="stepper-val" data-field="reps" data-idx="${idx}"
            value="${set.reps}" min="1" max="100" inputmode="numeric" style="min-width:44px">
          <button class="stepper-btn" data-action="inc-reps" data-idx="${idx}">+</button>
        </div>
      </div>

      <!-- RIR -->
      <div class="set-field-wrap">
        <div class="set-col-label">ZORLUK</div>
        <div class="rir-group" data-set-idx="${idx}">
          ${rirOptions.map(opt => `
            <div class="rir-chip rir-${opt === 'F' ? 'failure' : opt === '3+' ? '3' : opt} ${selectedRIR === opt ? 'selected' : ''}"
              data-rir="${opt}" data-idx="${idx}">${opt}</div>
          `).join('')}
        </div>
      </div>

      <!-- Delete -->
      <button class="set-delete-btn" data-action="del-set" data-idx="${idx}" aria-label="Seti sil">✕</button>
    </div>`;
}

// ─── Event Binding ────────────────────────────────────────────────────────────
function bindWorkoutEvents(container, exId, exercise, currentSets) {
  const setsTable = container.querySelector('#sets-table');
  const save = () => {
    wState.logs[exId] = { sets: currentSets };
    DB.setActiveSession(wState);
  };

  // ── Stepper & Field Events (delegated) ───────────────────────────────────
  setsTable?.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const idx   = parseInt(btn.dataset.idx);
    const step  = parseFloat(btn.dataset.step) || 1;
    const set   = currentSets[idx];
    if (!set) return;

    if (btn.dataset.action === 'inc-weight') {
      set.weight = Math.round((set.weight + step) * 2) / 2;
      updateSetField(setsTable, idx, 'weight', set.weight);
    }
    if (btn.dataset.action === 'dec-weight') {
      set.weight = Math.max(0, Math.round((set.weight - step) * 2) / 2);
      updateSetField(setsTable, idx, 'weight', set.weight);
    }
    if (btn.dataset.action === 'inc-reps') {
      set.reps = Math.min(100, set.reps + 1);
      updateSetField(setsTable, idx, 'reps', set.reps);
    }
    if (btn.dataset.action === 'dec-reps') {
      set.reps = Math.max(1, set.reps - 1);
      updateSetField(setsTable, idx, 'reps', set.reps);
    }
    if (btn.dataset.action === 'del-set') {
      if (currentSets.length === 1) { showToast('En az 1 set gerekli'); return; }
      currentSets.splice(idx, 1);
      refreshSetsTable(setsTable, currentSets, exercise);
    }
    save();
  });

  // RIR chip selection
  setsTable?.addEventListener('click', e => {
    const chip = e.target.closest('.rir-chip[data-rir]');
    if (!chip) return;
    const idx = parseInt(chip.dataset.idx);
    const val = chip.dataset.rir;
    const set = currentSets[idx];
    if (!set) return;

    set.failure = (val === 'F');
    set.rir = val === 'F' ? 0 : val === '3+' ? 3 : parseInt(val);

    // Update UI
    const row = setsTable.querySelector(`.set-row[data-set-idx="${idx}"]`);
    row?.querySelectorAll('.rir-chip').forEach(c => {
      c.classList.toggle('selected', c.dataset.rir === val);
    });
    save();
  });

  // Direct input change
  setsTable?.addEventListener('change', e => {
    const inp = e.target.closest('input[data-field]');
    if (!inp) return;
    const idx   = parseInt(inp.dataset.idx);
    const field = inp.dataset.field;
    const val   = parseFloat(inp.value);
    if (isNaN(val)) return;
    currentSets[idx][field] = val;
    save();
  });

  // ── Add Set ───────────────────────────────────────────────────────────────
  container.querySelector('#add-set-btn')?.addEventListener('click', () => {
    const last = currentSets[currentSets.length - 1];
    currentSets.push({
      weight: last?.weight ?? exercise.defaultWeight,
      reps:   last?.reps   ?? exercise.targetRepsMax,
      rir:    last?.rir    ?? 2,
      failure: false
    });
    refreshSetsTable(setsTable, currentSets, exercise);
    save();
    // Scroll to new set
    setsTable.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // ── Prev Exercise ─────────────────────────────────────────────────────────
  container.querySelector('#prev-ex-btn')?.addEventListener('click', () => {
    if (wState.currentIndex > 0) {
      wState.currentIndex--;
      DB.setActiveSession(wState);
      renderCurrentExercise(container);
    }
  });

  // ── Next Exercise / Finish ────────────────────────────────────────────────
  container.querySelector('#next-ex-btn')?.addEventListener('click', () => {
    // Validate at least 1 set has data
    const sets = currentSets.filter(s => s.weight > 0 && s.reps > 0);
    if (sets.length === 0) { showToast('En az 1 set doldur!'); return; }

    // Check PR
    const isPR = Recommendation.checkPR(exId, sets);
    if (isPR) {
      const maxSet = sets.reduce((best, s) => {
        const e = Number(s.weight)*(1+Number(s.reps)/30);
        return e > Number(best.weight)*(1+Number(best.reps)/30) ? s : best;
      });
      showPR(exercise.nameTr, maxSet.weight, maxSet.reps);
    }

    // Advance
    wState.currentIndex++;
    DB.setActiveSession(wState);
    renderCurrentExercise(container);
    container.parentElement?.scrollTo(0, 0);
  });

  // ── Quit ─────────────────────────────────────────────────────────────────
  container.querySelector('#quit-btn')?.addEventListener('click', () => {
    if (confirm('Antrenmanı bırakmak istediğinden emin misin?\nGirilen veriler kaydedilecek.')) {
      saveWorkoutLog();
      navigate('#home');
    }
  });
}

// ─── Refresh Sets Table ───────────────────────────────────────────────────────
function refreshSetsTable(table, sets, exercise) {
  if (!table) return;
  table.innerHTML = sets.map((s, i) => buildSetRow(i, s, exercise)).join('');
}

function updateSetField(table, idx, field, val) {
  const inp = table?.querySelector(`input[data-field="${field}"][data-idx="${idx}"]`);
  if (inp) inp.value = val;
}

// ─── Summary Screen ───────────────────────────────────────────────────────────
function renderWorkoutSummary(container) {
  const { exercises, logs, dayKey, date } = wState;
  const program = DB.getProgram() || DEFAULT_PROGRAM;
  const dayInfo = program.days[dayKey];

  let totalVol = 0, totalSets = 0;
  exercises.forEach(exId => {
    const exLog = logs[exId];
    if (!exLog) return;
    exLog.sets.forEach(s => {
      totalVol += Number(s.weight||0) * Number(s.reps||0);
      totalSets++;
    });
  });

  const exercisesWithData = exercises.filter(id => logs[id]?.sets?.length > 0);

  container.innerHTML = `
    <div style="padding:24px 16px">
      <!-- Trophy header -->
      <div style="text-align:center;padding:32px 0 24px">
        <div style="font-size:60px;margin-bottom:12px">🎉</div>
        <div style="font-size:26px;font-weight:900;background:linear-gradient(135deg,#f1f5f9,#94a3b8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;letter-spacing:-0.5px">
          Antrenman Tamamlandı!
        </div>
        <div style="font-size:14px;color:var(--text-3);margin-top:6px">
          ${dayInfo ? dayInfo.emoji + ' ' + dayInfo.label : ''} · ${formatDate(date)}
        </div>
      </div>

      <!-- Stats -->
      <div class="summary-card" style="margin-bottom:20px">
        <div class="summary-stat">
          <span class="summary-stat-label">Toplam Hacim</span>
          <span class="summary-stat-val" style="color:var(--primary-light)">${totalVol.toFixed(0)} kg</span>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-label">Toplam Set</span>
          <span class="summary-stat-val">${totalSets}</span>
        </div>
        <div class="summary-stat">
          <span class="summary-stat-label">Egzersiz Sayısı</span>
          <span class="summary-stat-val">${exercisesWithData.length}</span>
        </div>
      </div>

      <!-- Per-exercise summary + recommendations -->
      <div style="font-size:15px;font-weight:700;margin-bottom:12px">Egzersiz Özeti & Öneriler</div>
      ${exercisesWithData.map(exId => {
        const ex   = EXERCISES[exId];
        const exLog = logs[exId];
        if (!ex || !exLog) return '';
        const prevLogs = DB.getExerciseHistory(exId, 2);
        const rec = Recommendation.getRecommendation(ex, exLog);
        const maxW = Math.max(...exLog.sets.map(s => Number(s.weight)));
        return `
          <div style="margin-bottom:10px;padding:14px;background:var(--surface);border:1px solid var(--border);border-radius:16px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <div style="font-size:14px;font-weight:700">${ex.nameTr}</div>
              <span class="muscle-badge"><span class="muscle-dot" style="background:${ex.muscleColor}"></span>${ex.muscleGroup}</span>
            </div>
            <div style="font-size:13px;color:var(--text-3);margin-bottom:8px">
              ${exLog.sets.length} set · Maks ${maxW}kg
            </div>
            <div class="rec-banner ${Recommendation.typeToClass(rec.type)}">
              <span>${rec.icon||'💡'}</span>
              <div style="flex:1">
                <span style="font-weight:700">Sonraki: ${rec.nextWeight}kg</span>
                <span style="font-size:11px;opacity:0.85;margin-left:6px">${rec.message}</span>
              </div>
            </div>
          </div>`;
      }).join('')}

      <div style="height:12px"></div>

      <button class="btn btn-primary btn-lg" id="finish-workout-btn">
        Kaydet & Ana Ekrana Dön ✓
      </button>
    </div>
  `;

  container.querySelector('#finish-workout-btn')?.addEventListener('click', () => {
    saveWorkoutLog();
    navigate('#home');
  });
}

// ─── Save Workout Log ─────────────────────────────────────────────────────────
function saveWorkoutLog() {
  if (!wState) return;
  const { exercises, logs, dayKey, date } = wState;

  const logEntry = {
    id: `${date}_${dayKey}_${Date.now()}`,
    date,
    dayKey,
    exercises: exercises
      .filter(exId => logs[exId])
      .map(exId => ({
        exerciseId: exId,
        sets: logs[exId].sets.filter(s => s.weight > 0 && s.reps > 0)
      }))
      .filter(ex => ex.sets.length > 0)
  };

  DB.addLog(logEntry);
  DB.clearActiveSession();
  wState = null;
  showToast('Antrenman kaydedildi! 💪');
}
