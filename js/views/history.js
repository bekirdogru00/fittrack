/**
 * FitTrack — Geçmiş Ekranı
 */
function renderHistory(container) {
  const logs = DB.getLogs();
  const program = DB.getProgram() || DEFAULT_PROGRAM;

  if (logs.length === 0) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-title">Geçmiş</div>
        <div class="page-subtitle">Tamamlanan antrenmanlar</div>
      </div>
      <div class="empty-state">
        <div class="empty-icon">📅</div>
        <div class="empty-title">Henüz antrenman yok</div>
        <div class="empty-sub">Antrenman tamamladığında burada görünecek.</div>
      </div>`;
    return;
  }

  // Group by week
  const weeks = groupByWeek(logs);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-title">Geçmiş</div>
      <div class="page-subtitle">${logs.length} antrenman kaydı</div>
    </div>
    ${weeks.map(week => buildWeekSection(week, program)).join('')}
  `;

  // Detail drawer bindings
  container.querySelectorAll('.history-item[data-log-idx]').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.logIdx);
      showLogDetail(logs[idx], program);
    });
  });
}

function groupByWeek(logs) {
  const map = {};
  logs.forEach((log, idx) => {
    const d = new Date(log.date + 'T12:00:00');
    // ISO week start (Monday)
    const day = d.getDay(); // 0=Sun
    const diff = (day === 0 ? -6 : 1) - day;
    const monday = new Date(d);
    monday.setDate(d.getDate() + diff);
    const weekKey = monday.toISOString().slice(0, 10);
    if (!map[weekKey]) map[weekKey] = { weekStart: weekKey, logs: [] };
    map[weekKey].logs.push({ log, idx });
  });
  return Object.values(map).sort((a, b) => b.weekStart.localeCompare(a.weekStart));
}

function buildWeekSection(week, program) {
  const { weekStart, logs } = week;
  const weekEnd = new Date(weekStart + 'T12:00:00');
  weekEnd.setDate(weekEnd.getDate() + 6);
  const totalVol = logs.reduce((sum, { log }) =>
    sum + (log.exercises || []).reduce((s2, ex) =>
      s2 + (ex.sets || []).reduce((s3, s) => s3 + Number(s.weight||0)*Number(s.reps||0), 0), 0), 0);

  const weekLabel = `${shortDate(weekStart)} — ${shortDate(weekEnd.toISOString().slice(0,10))}`;

  return `
    <div class="history-week">
      <div class="history-week-header">
        <div class="history-week-label">${weekLabel}</div>
        <div class="history-week-vol">${totalVol.toFixed(0)} kg hacim</div>
      </div>
      ${logs.map(({ log, idx }) => buildHistoryItem(log, idx, program)).join('')}
    </div>`;
}

function buildHistoryItem(log, idx, program) {
  const day = program.days[log.dayKey];
  const exNames = (log.exercises || []).slice(0, 4).map(ex => {
    const e = EXERCISES[ex.exerciseId];
    return e ? `<span class="history-tag">${e.nameTr}</span>` : '';
  }).join('');
  const more = (log.exercises || []).length > 4
    ? `<span class="history-tag">+${log.exercises.length - 4}</span>` : '';

  return `
    <div class="history-item" data-log-idx="${idx}">
      <div class="history-item-header">
        <div>
          <div class="history-item-date">${formatDate(log.date)}</div>
          <div class="history-item-day">${day ? day.emoji + ' ' + day.label : dayName(log.dayKey)}</div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--text-3)"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
      <div class="history-item-tags">${exNames}${more}</div>
    </div>`;
}

function showLogDetail(log, program) {
  const day = program.days[log.dayKey];

  const overlay = document.createElement('div');
  overlay.className = 'drawer-overlay';

  const drawer = document.createElement('div');
  drawer.className = 'drawer';

  const totalVol = (log.exercises || []).reduce((sum, ex) =>
    sum + (ex.sets || []).reduce((s2, s) => s2 + Number(s.weight||0)*Number(s.reps||0), 0), 0);

  drawer.innerHTML = `
    <div class="drawer-handle"></div>
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px">
      <div>
        <div style="font-size:18px;font-weight:800">${day ? day.emoji + ' ' + day.label : dayName(log.dayKey)}</div>
        <div style="font-size:13px;color:var(--text-3);margin-top:2px">${formatDate(log.date)}</div>
      </div>
      <div style="text-align:right">
        <div style="font-size:16px;font-weight:700;color:var(--primary-light)">${totalVol.toFixed(0)} kg</div>
        <div style="font-size:11px;color:var(--text-3)">toplam hacim</div>
      </div>
    </div>

    ${(log.exercises || []).map(ex => {
      const exercise = EXERCISES[ex.exerciseId];
      if (!exercise) return '';
      const vol = (ex.sets || []).reduce((s, set) => s + Number(set.weight||0)*Number(set.reps||0), 0);
      const maxW = Math.max(...(ex.sets || []).map(s => Number(s.weight||0)));
      const pr = DB.getPR(ex.exerciseId);
      const isPR = pr && (ex.sets || []).some(s => {
        const e1rm = Number(s.weight)*(1+Number(s.reps)/30);
        return Math.abs(e1rm - pr.estimated1rm) < 0.01;
      });

      return `
        <div style="margin-bottom:14px;padding:14px;background:var(--bg-2);border:1px solid var(--border);border-radius:14px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
            <div style="font-size:14px;font-weight:700;flex:1">${exercise.nameTr}</div>
            ${isPR ? `<span style="padding:2px 8px;background:var(--warning-dim);border:1px solid rgba(245,158,11,0.4);border-radius:999px;font-size:10px;font-weight:700;color:var(--warning)">🏆 PR</span>` : ''}
            <span class="muscle-badge"><span class="muscle-dot" style="background:${exercise.muscleColor}"></span>${exercise.muscleGroup}</span>
          </div>
          ${(ex.sets || []).map((set, i) => {
            const rirLabel = set.failure ? 'Failure' : `RIR ${set.rir ?? '?'}`;
            const rirColor = set.failure ? 'var(--danger)' : (Number(set.rir||2) <= 1 ? 'var(--warning)' : 'var(--success)');
            return `
              <div style="display:grid;grid-template-columns:24px 1fr 1fr 1fr;gap:6px;align-items:center;padding:7px 0;border-bottom:1px solid var(--border)">
                <span style="font-size:11px;font-weight:700;color:var(--text-3)">${i+1}</span>
                <span style="font-size:14px;font-weight:700;text-align:center">${set.weight}kg</span>
                <span style="font-size:14px;font-weight:700;text-align:center">${set.reps} tekrar</span>
                <span style="font-size:12px;font-weight:600;text-align:center;color:${rirColor}">${rirLabel}</span>
              </div>`;
          }).join('')}
          <div style="display:flex;justify-content:space-between;margin-top:8px">
            <span style="font-size:11px;color:var(--text-3)">Maks: ${maxW}kg</span>
            <span style="font-size:11px;color:var(--text-3)">Hacim: ${vol.toFixed(0)}kg</span>
          </div>
        </div>`;
    }).join('')}

    <button class="btn btn-secondary" style="width:100%;margin-top:8px" id="close-drawer-btn">Kapat</button>
  `;

  overlay.appendChild(drawer);
  document.body.appendChild(overlay);

  const close = () => { overlay.remove(); };
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  drawer.querySelector('#close-drawer-btn').addEventListener('click', close);
}

function shortDate(dateStr) {
  if (!dateStr) return '';
  const [,m,d] = dateStr.split('-');
  return `${d}/${m}`;
}
