/**
 * FitTrack — Ana Ekran (Bugün)
 */
function renderHome(container) {
  const program  = DB.getProgram() || DEFAULT_PROGRAM;
  const todayKey = getTodayKey();
  const todayPlan = program.days[todayKey] || null;
  const todayDate = getTodayDate();
  const todayLog  = todayPlan ? DB.getLogByDateAndDay(todayDate, todayKey) : null;
  const recentLogs = DB.getRecentLogs(30);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-title">FitTrack 🏋️</div>
      <div class="page-subtitle">${formatDate(todayDate)}</div>
    </div>

    ${buildTodayHero(todayPlan, todayLog)}

    <div class="section-title">Haftalık Durum</div>
    ${buildStreakRow(program, recentLogs)}

    ${buildRecentSection(recentLogs)}
  `;

  // Bind start button
  const startBtn = container.querySelector('#start-workout-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      // Build new session
      const session = {
        dayKey: todayKey,
        date: todayDate,
        exercises: todayPlan.exercises,
        currentIndex: 0,
        logs: {}
      };
      DB.setActiveSession(session);
      navigate('#workout');
    });
  }

  const continueBtn = container.querySelector('#continue-workout-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => navigate('#workout'));
  }
}

function buildTodayHero(todayPlan, todayLog) {
  const active = DB.getActiveSession();

  if (active) {
    const pct = Math.round((active.currentIndex / active.exercises.length) * 100);
    return `
      <div class="today-hero" style="margin:0 16px 16px; border-color:rgba(34,197,94,0.35); background:linear-gradient(135deg,rgba(34,197,94,0.12) 0%,rgba(16,185,129,0.08) 100%)">
        <div class="today-label" style="color:#4ade80">🔴 Antrenman Devam Ediyor</div>
        <div class="today-day-name">${todayPlan ? todayPlan.label : 'Antrenman'}</div>
        <div class="today-program-label" style="margin-top:10px">%${pct} tamamlandı — ${active.currentIndex}/${active.exercises.length} egzersiz</div>
        <div style="margin-top:12px">
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>
        <button id="continue-workout-btn" class="btn btn-primary btn-lg" style="margin-top:16px;background:linear-gradient(135deg,#10b981,#059669)">
          ▶ Antrenmanı Sürdür
        </button>
      </div>`;
  }

  if (!todayPlan) {
    return `
      <div class="rest-day-card" style="margin:0 16px 16px">
        <div class="rest-emoji">🛌</div>
        <div class="rest-title">Dinlenme Günü</div>
        <div class="rest-sub">Bugün programda antrenman yok.<br>İyi dinlenmeler!</div>
      </div>`;
  }

  const isDone = !!todayLog;
  return `
    <div class="today-hero">
      <div class="today-label">Bugünkü Antrenman</div>
      <div class="today-day-name">${todayPlan.emoji || '🏋️'} ${todayPlan.label}</div>
      <div class="today-program-label">${todayPlan.exercises.length} egzersiz</div>
      <div class="today-ex-chips">
        ${todayPlan.exercises.map(id => {
          const ex = EXERCISES[id];
          return ex ? `<span class="today-ex-chip">${ex.nameTr}</span>` : '';
        }).join('')}
      </div>
      ${isDone
        ? `<div style="margin-top:16px;padding:10px 14px;background:rgba(34,197,94,0.15);border:1px solid rgba(34,197,94,0.3);border-radius:12px;color:#4ade80;font-size:13px;font-weight:600">
             ✅ Bugünkü antrenman tamamlandı!
           </div>`
        : `<button id="start-workout-btn" class="btn btn-primary btn-lg" style="margin-top:16px">
             Antrenmanı Başlat →
           </button>`
      }
    </div>`;
}

function buildStreakRow(program, logs) {
  // Last 7 days
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayKey = String(d.getDay());
    const dateStr = d.toISOString().slice(0, 10);
    const hasProgram = !!program.days[dayKey];
    const hasLog = logs.some(l => l.date === dateStr && l.dayKey === dayKey);
    const isToday = i === 0;
    const dayShort = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'][d.getDay()];
    days.push({ dayShort, hasProgram, hasLog, isToday });
  }

  const dots = days.map(({ dayShort, hasProgram, hasLog, isToday }) => {
    let cls = 'streak-dot';
    if (isToday) cls += ' today';
    else if (hasLog) cls += ' done';
    else if (!hasProgram) cls += ' rest';
    const icon = hasLog ? '✓' : dayShort;
    return `<div class="${cls}">${icon}</div>`;
  }).join('');

  // Streak count
  let streak = 0;
  for (let i = 0; i < logs.length; i++) {
    const d = new Date(logs[i].date + 'T12:00:00');
    const today = new Date(); today.setHours(12,0,0,0);
    const diff = Math.round((today - d) / 86400000);
    if (diff === streak) streak++;
    else break;
  }

  return `
    <div style="padding:0 16px 20px">
      <div class="streak-row">${dots}</div>
      ${streak > 0 ? `<div style="margin-top:10px;font-size:12px;color:var(--text-3)">🔥 ${streak} günlük seri</div>` : ''}
    </div>`;
}

function buildRecentSection(logs) {
  if (logs.length === 0) return `
    <div class="section-title">Son Antrenmanlar</div>
    <div class="empty-state">
      <div class="empty-icon">📋</div>
      <div class="empty-title">Henüz antrenman yok</div>
      <div class="empty-sub">Yukarıdan antrenmanını başlat ve takibe başla!</div>
    </div>`;

  const recent = logs.slice(0, 5);
  return `
    <div class="section-title">Son Antrenmanlar</div>
    <div style="padding:0 16px 8px; display:flex; flex-direction:column; gap:8px">
      ${recent.map(log => {
        const program = DB.getProgram() || DEFAULT_PROGRAM;
        const day = program.days[log.dayKey];
        const totalVol = log.exercises?.reduce((sum, ex) => {
          return sum + (ex.sets || []).reduce((s2, set) => s2 + Number(set.weight||0) * Number(set.reps||0), 0);
        }, 0) || 0;
        return `
          <div class="history-item" onclick="navigate('#history')">
            <div class="history-item-header">
              <div>
                <div class="history-item-date">${formatDate(log.date)}</div>
                <div class="history-item-day">${day ? day.emoji + ' ' + day.label : dayName(log.dayKey)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:13px;font-weight:700;color:var(--primary-light)">${totalVol.toFixed(0)} kg</div>
                <div style="font-size:11px;color:var(--text-3)">toplam hacim</div>
              </div>
            </div>
          </div>`;
      }).join('')}
    </div>`;
}
