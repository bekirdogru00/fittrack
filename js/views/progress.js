/**
 * FitTrack — İlerleme Ekranı
 */
let progressSelectedEx = null;

function renderProgress(container) {
  const exerciseIds = Object.keys(EXERCISES);

  // Default to first exercise with history data, fallback to first
  if (!progressSelectedEx) {
    progressSelectedEx = exerciseIds.find(id => DB.getExerciseHistory(id, 1).length > 0)
      || exerciseIds[0];
  }

  container.innerHTML = `
    <div class="page-header">
      <div class="page-title">İlerleme 📈</div>
      <div class="page-subtitle">Egzersiz bazlı gelişim grafiği</div>
    </div>

    <div class="progress-ex-selector" id="ex-selector">
      ${exerciseIds.map(id => {
        const ex = EXERCISES[id];
        return `
          <button class="ex-pill ${id === progressSelectedEx ? 'active' : ''}" data-ex-id="${id}">
            ${ex.nameTr}
          </button>`;
      }).join('')}
    </div>

    <div id="progress-content">
      ${buildProgressContent(progressSelectedEx)}
    </div>
  `;

  // Pill click handlers
  container.querySelectorAll('.ex-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      progressSelectedEx = btn.dataset.exId;
      container.querySelectorAll('.ex-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('progress-content').innerHTML = buildProgressContent(progressSelectedEx);
      initProgressChart(progressSelectedEx);
    });
  });

  // Init chart after render
  setTimeout(() => initProgressChart(progressSelectedEx), 60);
}

function buildProgressContent(exId) {
  const exercise = EXERCISES[exId];
  const history  = DB.getExerciseHistory(exId, 12); // max 12 sessions
  const pr       = DB.getPR(exId);

  if (history.length === 0) {
    return `
      <div class="chart-wrap" style="display:flex;align-items:center;justify-content:center;height:200px">
        <div class="empty-state" style="padding:20px">
          <div class="empty-icon" style="font-size:36px">🌱</div>
          <div class="empty-title" style="font-size:16px">Veri yok</div>
          <div class="empty-sub">Bu egzersizi tamamladığında grafik burada belirecek.</div>
        </div>
      </div>
      ${buildExerciseTip(exercise)}`;
  }

  const weights  = history.map(h => ({ date: h.date, weight: Math.max(...h.sets.map(s => Number(s.weight))) }));
  const first    = history[history.length - 1];
  const last     = history[0];
  const firstW   = Math.max(...first.sets.map(s => Number(s.weight)));
  const lastW    = Math.max(...last.sets.map(s => Number(s.weight)));
  const delta    = lastW - firstW;
  const totalVol = last.sets.reduce((sum, s) => sum + Number(s.weight)*Number(s.reps), 0);
  const maxReps  = Math.max(...last.sets.map(s => Number(s.reps)));

  // Last recommendation
  const prev = history[1] || null;
  const rec  = Recommendation.getRecommendation(exercise, prev);

  return `
    <div class="chart-wrap" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <div>
          <div style="font-size:15px;font-weight:700">${exercise.nameTr}</div>
          <div>
            <span class="muscle-badge" style="margin-top:4px"><span class="muscle-dot" style="background:${exercise.muscleColor}"></span>${exercise.muscleGroup}</span>
          </div>
        </div>
        ${delta !== 0 ? `
          <div class="diff-badge ${delta > 0 ? 'diff-up' : 'diff-down'}" style="font-size:13px">
            ${delta > 0 ? '▲ +' : '▼ '}${Math.abs(delta)}kg
          </div>` : ''}
      </div>
      <div class="chart-canvas-wrap">
        <canvas class="chart-canvas" id="progress-chart-${exId}"></canvas>
      </div>
    </div>

    <div class="stat-grid">
      <div class="stat-card ${pr ? 'stat-card-pr' : ''}">
        <div class="stat-card-label">Kişisel Rekor</div>
        <div class="stat-card-val">${pr ? pr.weight + 'kg' : '—'}</div>
        <div class="stat-card-sub">${pr ? `${pr.reps} tekrar — ${formatDate(pr.date)}` : 'Henüz PR yok'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">Son Ağırlık</div>
        <div class="stat-card-val">${lastW}kg</div>
        <div class="stat-card-sub">${formatDate(last.date)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">Son Hacim</div>
        <div class="stat-card-val">${totalVol.toFixed(0)}</div>
        <div class="stat-card-sub">kg × tekrar</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">Oturum</div>
        <div class="stat-card-val">${history.length}</div>
        <div class="stat-card-sub">kayıtlı antrenman</div>
      </div>
    </div>

    <div style="margin:0 16px 8px">
      <div class="section-title" style="padding:16px 0 8px">Sonraki Antrenman Önerisi</div>
      <div class="rec-banner ${Recommendation.typeToClass(rec.type)}">
        <span style="font-size:18px">${rec.icon || '💡'}</span>
        <div>
          <div style="font-weight:700">${rec.nextWeight}kg öneriliyor</div>
          <div style="font-size:12px;opacity:0.85;margin-top:1px">${rec.message}</div>
        </div>
      </div>
    </div>

    ${buildExerciseTip(exercise)}

    <div style="margin:16px 16px 24px">
      <div class="section-title" style="padding:0 0 10px">Son ${Math.min(history.length,5)} Oturum</div>
      ${history.slice(0,5).map(h => {
        const maxW2 = Math.max(...h.sets.map(s=>Number(s.weight)));
        const vol = h.sets.reduce((sum,s)=>sum+Number(s.weight)*Number(s.reps),0);
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border)">
            <span style="font-size:13px;color:var(--text-2)">${formatDate(h.date)}</span>
            <div style="display:flex;gap:16px">
              <span style="font-size:13px;font-weight:700">${maxW2}kg</span>
              <span style="font-size:12px;color:var(--text-3)">${h.sets.length} set</span>
              <span style="font-size:12px;color:var(--text-3)">${vol.toFixed(0)}kg vol</span>
            </div>
          </div>`;
      }).join('')}
    </div>
  `;
}

function buildExerciseTip(exercise) {
  return `
    <div style="margin:0 16px 16px;padding:14px;background:var(--info-dim);border:1px solid rgba(56,189,248,0.2);border-radius:14px;display:flex;gap:10px;align-items:flex-start">
      <span style="font-size:18px;flex-shrink:0">💡</span>
      <div>
        <div style="font-size:12px;font-weight:700;color:var(--info);margin-bottom:3px">Egzersiz İpucu</div>
        <div style="font-size:12px;color:var(--text-2);line-height:1.55">${exercise.description}</div>
        <div style="font-size:11px;color:var(--text-3);margin-top:5px">Hedef: ${exercise.targetRepsMin}–${exercise.targetRepsMax} tekrar × ${exercise.defaultSets} set</div>
      </div>
    </div>`;
}

function initProgressChart(exId) {
  const canvas = document.getElementById(`progress-chart-${exId}`);
  if (!canvas) return;
  const history = DB.getExerciseHistory(exId, 10);
  if (history.length < 2) { Chart.drawProgressChart(canvas, [], { emptyText: 'En az 2 oturum gerekli' }); return; }
  const dataPoints = history.map(h => ({
    date: h.date,
    weight: Math.max(...h.sets.map(s => Number(s.weight)))
  }));
  Chart.drawProgressChart(canvas, dataPoints);
}
