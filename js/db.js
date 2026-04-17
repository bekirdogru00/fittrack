/**
 * FitTrack — Veritabanı Katmanı
 * localStorage üzerinde çalışır; ileride Firebase/Supabase ile değiştirilebilir.
 * Tüm veri erişimi bu modül üzerinden yapılmalı.
 */
const DB = (() => {
  const PREFIX = 'fittrack_v1_';

  // --- Genel CRUD ---

  function _get(key) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error('[DB] Okuma hatası:', key, e);
      return null;
    }
  }

  function _set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('[DB] Yazma hatası:', key, e);
      return false;
    }
  }

  function _remove(key) {
    localStorage.removeItem(PREFIX + key);
  }

  // --- Program ---

  function getProgram() {
    return _get('program');
  }

  function setProgram(program) {
    return _set('program', program);
  }

  // --- Antrenman Logları ---

  function getLogs() {
    return _get('logs') || [];
  }

  /**
   * Log ekle veya aynı gün/dayKey için güncelle.
   * @param {Object} log - { id, date, dayKey, exercises: [...] }
   */
  function addLog(log) {
    const logs = getLogs();
    const idx = logs.findIndex(l => l.date === log.date && l.dayKey === log.dayKey);
    if (idx >= 0) {
      logs[idx] = log;
    } else {
      logs.unshift(log); // en yeni başa
    }
    return _set('logs', logs);
  }

  function getLogsByDay(dayKey) {
    return getLogs()
      .filter(l => l.dayKey === dayKey)
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  function getLogByDateAndDay(date, dayKey) {
    return getLogs().find(l => l.date === date && l.dayKey === dayKey) || null;
  }

  /** Son N log'u döndür (tüm günler) */
  function getRecentLogs(n = 20) {
    return getLogs().slice(0, n);
  }

  /** Belirli bir egzersiz için tüm geçmiş setleri döndür */
  function getExerciseHistory(exerciseId, limit = 10) {
    const logs = getLogs();
    const results = [];
    for (const log of logs) {
      const ex = log.exercises?.find(e => e.exerciseId === exerciseId);
      if (ex) {
        results.push({ date: log.date, dayKey: log.dayKey, sets: ex.sets });
        if (results.length >= limit) break;
      }
    }
    return results; // newest first
  }

  // --- Kişisel Rekolar (PR) ---

  function getPRs() {
    return _get('prs') || {};
  }

  /**
   * PR güncelle. Epley formülü ile tahmini 1RM hesaplar.
   * @returns {boolean} true = yeni PR!
   */
  function updatePR(exerciseId, weight, reps, date) {
    const prs = getPRs();
    const estimated1rm = weight * (1 + reps / 30);
    const current = prs[exerciseId];
    if (!current || estimated1rm > current.estimated1rm) {
      prs[exerciseId] = { weight, reps, date, estimated1rm };
      _set('prs', prs);
      return true;
    }
    return false;
  }

  function getPR(exerciseId) {
    return getPRs()[exerciseId] || null;
  }

  // --- Aktif Antrenman Oturumu ---

  function getActiveSession() {
    return _get('active_session');
  }

  function setActiveSession(session) {
    return _set('active_session', session);
  }

  function clearActiveSession() {
    _remove('active_session');
  }

  // --- Genel ---

  /** Tüm verileri sıfırla */
  function resetAll() {
    ['program', 'logs', 'prs', 'active_session'].forEach(k => _remove(k));
    console.log('[DB] Tüm veriler silindi.');
  }

  return {
    getProgram, setProgram,
    getLogs, addLog, getLogsByDay, getLogByDateAndDay, getRecentLogs, getExerciseHistory,
    getPRs, updatePR, getPR,
    getActiveSession, setActiveSession, clearActiveSession,
    resetAll
  };
})();
