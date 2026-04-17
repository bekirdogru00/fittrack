/**
 * FitTrack — Program Düzenleyici
 */
function renderProgram(container) {
  const program = DB.getProgram() || JSON.parse(JSON.stringify(DEFAULT_PROGRAM));
  const dayKeys = ['1','2','3','4','5','6','0'];
  const dayNames = { '0':'Pazar','1':'Pazartesi','2':'Salı','3':'Çarşamba','4':'Perşembe','5':'Cuma','6':'Cumartesi' };

  container.innerHTML = `
    <div class="page-header">
      <div class="page-title">Program ⚙️</div>
      <div class="page-subtitle">${program.name}</div>
    </div>

    <div style="padding:0 16px 12px;display:flex;gap:8px">
      <button class="btn btn-secondary btn-sm" id="reset-program-btn">↺ Varsayılana Dön</button>
      <button class="btn btn-ghost btn-sm" id="rename-program-btn">✏️ İsim Değiştir</button>
    </div>

    <div id="program-days">
      ${dayKeys.map(dk => buildDayCard(dk, program, dayNames)).join('')}
    </div>

    <div style="height:32px"></div>
  `;

  bindProgramEvents(container, program, dayNames);
}

function buildDayCard(dayKey, program, dayNames) {
  const day = program.days[dayKey];
  const hasDay = !!day;

  return `
    <div class="program-day-card" data-day-key="${dayKey}">
      <div class="program-day-header" data-day-key="${dayKey}">
        <span class="program-day-emoji">${hasDay && day.emoji ? day.emoji : '📅'}</span>
        <div style="flex:1">
          <div class="program-day-name">${dayNames[dayKey]}</div>
          <div class="program-day-label">${hasDay ? day.label : 'Dinlenme günü'}</div>
        </div>
        ${hasDay ? `<span style="font-size:12px;color:var(--text-3);margin-right:8px">${day.exercises.length} egzersiz</span>` : ''}
        <span class="program-day-toggle ${hasDay ? 'open' : ''}">▾</span>
      </div>

      <div class="program-day-body" style="${hasDay ? '' : 'display:none'}">
        ${hasDay ? buildDayBody(dayKey, day, program) : ''}
      </div>
    </div>`;
}

function buildDayBody(dayKey, day, program) {
  const exRows = (day.exercises || []).map((exId, idx) => {
    const ex = EXERCISES[exId];
    if (!ex) return '';
    return `
      <div class="program-ex-row" data-ex-id="${exId}" data-idx="${idx}">
        <div style="width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0" style="background:${ex.muscleColor}20">
          ${getExerciseAnimation(ex.animationType).substring(0,200).replace(/<style>.*<\/style>/s,'').substring(0,0)}
          <span style="font-size:16px">${muscleEmoji(ex.muscleGroup)}</span>
        </div>
        <div style="flex:1;min-width:0">
          <div class="program-ex-name">${ex.nameTr}</div>
          <div class="program-ex-meta">${day.exercises.length > 1 ? `${ex.targetRepsMin}–${ex.targetRepsMax} tekrar · ` : ''}${ex.muscleGroup}</div>
        </div>
        <button class="program-ex-del" data-action="remove-ex" data-day="${dayKey}" data-ex="${exId}" data-idx="${idx}" aria-label="Sil">✕</button>
      </div>`;
  }).join('');

  return `
    ${day.exercises.length === 0
      ? `<div style="text-align:center;padding:16px;color:var(--text-3);font-size:13px">Egzersiz yok — "Egzersiz Ekle" ile başla</div>`
      : exRows
    }

    <button class="btn btn-ghost btn-sm" style="width:100%;margin-top:4px" data-action="add-ex" data-day="${dayKey}">
      + Egzersiz Ekle
    </button>

    <div class="divider"></div>

    <div style="display:flex;gap:8px">
      <button class="btn btn-danger btn-sm" style="flex:1" data-action="remove-day" data-day="${dayKey}">🗑 Günü Kaldır</button>
    </div>`;
}

function bindProgramEvents(container, program, dayNames) {
  const saveProg = () => DB.setProgram(program);

  // Toggle day body
  container.querySelectorAll('.program-day-header').forEach(header => {
    header.addEventListener('click', e => {
      if (e.target.closest('[data-action]')) return;
      const dk = header.dataset.dayKey;
      const card = header.closest('.program-day-card');
      const body = card.querySelector('.program-day-body');
      const toggle = header.querySelector('.program-day-toggle');
      const isOpen = toggle.classList.contains('open');
      if (isOpen) {
        body.style.display = 'none';
        toggle.classList.remove('open');
      } else {
        // If day doesn't exist, ask to add
        if (!program.days[dk]) {
          addNewDay(dk, program, dayNames, container);
        } else {
          body.style.display = '';
          toggle.classList.add('open');
        }
      }
    });
  });

  // Action buttons (delegated)
  container.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const dk     = btn.dataset.day;

    if (action === 'remove-ex') {
      const idx = parseInt(btn.dataset.idx);
      program.days[dk].exercises.splice(idx, 1);
      saveProg();
      refreshDayCard(container, dk, program, dayNames);
    }

    if (action === 'remove-day') {
      if (confirm(`"${dayNames[dk]}" gününü programdan kaldır?`)) {
        delete program.days[dk];
        saveProg();
        refreshDayCard(container, dk, program, dayNames);
      }
    }

    if (action === 'add-ex') {
      showAddExerciseSheet(container, dk, program, dayNames, saveProg);
    }
  });

  // Reset
  container.querySelector('#reset-program-btn')?.addEventListener('click', () => {
    if (confirm('Programı varsayılana döndür?')) {
      const fresh = JSON.parse(JSON.stringify(DEFAULT_PROGRAM));
      Object.assign(program, fresh);
      saveProg();
      renderProgram(container.parentElement);
    }
  });

  // Rename
  container.querySelector('#rename-program-btn')?.addEventListener('click', () => {
    const name = prompt('Program adı:', program.name);
    if (name && name.trim()) {
      program.name = name.trim();
      saveProg();
      container.querySelector('.page-subtitle').textContent = program.name;
    }
  });
}

function addNewDay(dayKey, program, dayNames, container) {
  const label = prompt(`${dayNames[dayKey]} için antrenman adı (örn: Göğüs + Triceps):`);
  if (!label) return;
  program.days[dayKey] = { name: dayNames[dayKey], label: label.trim(), emoji: '🏋️', exercises: [] };
  DB.setProgram(program);
  refreshDayCard(container, dayKey, program, dayNames);
}

function refreshDayCard(container, dayKey, program, dayNames) {
  const card = container.querySelector(`.program-day-card[data-day-key="${dayKey}"]`);
  if (!card) return;
  const dayNames2 = { '0':'Pazar','1':'Pazartesi','2':'Salı','3':'Çarşamba','4':'Perşembe','5':'Cuma','6':'Cumartesi' };
  const newCard = document.createElement('div');
  newCard.innerHTML = buildDayCard(dayKey, program, dayNames2);
  const newEl = newCard.firstElementChild;
  card.replaceWith(newEl);
  bindProgramEvents(container, program, dayNames2);
}

function showAddExerciseSheet(container, dayKey, program, dayNames, saveProg) {
  const existing = program.days[dayKey]?.exercises || [];
  const available = Object.keys(EXERCISES).filter(id => !existing.includes(id));

  const overlay = document.createElement('div');
  overlay.className = 'drawer-overlay';
  const drawer = document.createElement('div');
  drawer.className = 'drawer';

  // Group by muscle
  const grouped = {};
  available.forEach(id => {
    const ex = EXERCISES[id];
    const g = ex.muscleGroup;
    if (!grouped[g]) grouped[g] = [];
    grouped[g].push(id);
  });

  drawer.innerHTML = `
    <div class="drawer-handle"></div>
    <div style="font-size:17px;font-weight:800;margin-bottom:14px">Egzersiz Ekle</div>
    <input class="input" id="ex-search" placeholder="Ara..." style="margin-bottom:12px">
    <div class="add-ex-sheet" id="ex-list">
      ${Object.entries(grouped).map(([group, ids]) => `
        <div style="font-size:11px;font-weight:700;color:var(--text-3);text-transform:uppercase;letter-spacing:0.06em;padding:8px 0 4px">${group}</div>
        ${ids.map(id => {
          const ex = EXERCISES[id];
          return `
            <div class="add-ex-item" data-ex-id="${id}">
              <span style="font-size:20px">${muscleEmoji(ex.muscleGroup)}</span>
              <div style="flex:1">
                <div class="add-ex-item-name">${ex.nameTr}</div>
                <div class="add-ex-item-muscle">${ex.targetRepsMin}–${ex.targetRepsMax} tekrar · ${ex.defaultSets} set</div>
              </div>
              <span style="color:var(--primary-light);font-size:18px">+</span>
            </div>`;
        }).join('')}
      `).join('')}
      ${Object.keys(grouped).length === 0 ? '<div style="text-align:center;color:var(--text-3);padding:20px">Tüm egzersizler eklendi</div>' : ''}
    </div>
  `;

  overlay.appendChild(drawer);
  document.body.appendChild(overlay);

  // Search
  drawer.querySelector('#ex-search')?.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    drawer.querySelectorAll('.add-ex-item').forEach(item => {
      const name = item.querySelector('.add-ex-item-name')?.textContent.toLowerCase() || '';
      item.style.display = name.includes(q) ? '' : 'none';
    });
  });

  // Add exercise
  drawer.querySelector('#ex-list').addEventListener('click', e => {
    const item = e.target.closest('.add-ex-item[data-ex-id]');
    if (!item) return;
    const exId = item.dataset.exId;
    if (!program.days[dayKey]) return;
    program.days[dayKey].exercises.push(exId);
    saveProg();
    overlay.remove();
    refreshDayCard(container, dayKey, program, dayNames);
    showToast(`${EXERCISES[exId].nameTr} eklendi ✓`);
  });

  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
}

function muscleEmoji(group) {
  const map = {
    'Sırt': '🔷', 'Göğüs': '💪', 'Bacak': '🦵', 'Omuz': '🔶',
    'Biceps': '💙', 'Triceps': '💜', 'Hamstring': '🟢', 'Quadriceps': '🟡',
    'Baldır': '🟤', 'Arka Omuz': '🟠'
  };
  return map[group] || '🏋️';
}
