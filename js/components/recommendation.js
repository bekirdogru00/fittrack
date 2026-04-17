/**
 * FitTrack — Akıllı Öneri Motoru
 * Geçmiş performansa ve RIR/Failure bilgisine göre bir sonraki antrenman için öneri üretir.
 */

const Recommendation = (() => {
  /**
   * Bir egzersiz için öneri üretir.
   *
   * @param {Object} exercise        - data.js'den egzersiz tanımı
   * @param {Object} lastLog         - Son antrenmandaki egzersiz log'u { sets: [{weight, reps, rir, failure}] }
   * @returns {Object}               - { type: 'increase'|'maintain'|'decrease'|'none', message, nextWeight, delta }
   */
  function getRecommendation(exercise, lastLog) {
    if (!lastLog || !lastLog.sets || lastLog.sets.length === 0) {
      return {
        type: 'none',
        message: 'İlk antrenman — başlangıç ağırlığını ayarla',
        nextWeight: exercise.defaultWeight,
        delta: 0
      };
    }

    const sets = lastLog.sets;
    const avgWeight = avg(sets.map(s => Number(s.weight)));
    const avgReps = avg(sets.map(s => Number(s.reps)));
    const anyFailure = sets.some(s => s.failure);
    const avgRIR = anyFailure ? 0 : avg(sets.map(s => Number(s.rir ?? 2)));

    const { targetRepsMin, targetRepsMax } = exercise;
    const step = exercise.weightStep || 2.5;

    // Tekrar aralığının üzerinde VE kolaysa → artır
    if (!anyFailure && avgRIR >= 3 && avgReps >= targetRepsMin) {
      return {
        type: 'increase',
        icon: '🟢',
        message: `RIR ${Math.round(avgRIR)} — Artır! +${step} kg`,
        nextWeight: round(avgWeight + step),
        delta: +step
      };
    }

    // Hedef aralığın altında düştü → azalt
    if (avgReps < targetRepsMin - 1) {
      return {
        type: 'decrease',
        icon: '🔴',
        message: `${Math.round(avgReps)} tekrar az — Düşür −${step} kg`,
        nextWeight: round(Math.max(0, avgWeight - step)),
        delta: -step
      };
    }

    // Failure yaptı ama rep aralığı yerindeyse → aynı kiloda kal
    if (anyFailure && avgReps >= targetRepsMin) {
      return {
        type: 'maintain',
        icon: '🟡',
        message: `Failure'a ulaştın — Aynı kilo, form üzerine çalış`,
        nextWeight: round(avgWeight),
        delta: 0
      };
    }

    // Normal — aynı kiloda kal
    return {
      type: 'maintain',
      icon: '🟡',
      message: `RIR ${Math.round(avgRIR)} — İyi gidiş, aynı kilo`,
      nextWeight: round(avgWeight),
      delta: 0
    };
  }

  /** Oturum içinde yapılan tüm sets için PR kontrolü */
  function checkPR(exerciseId, sets) {
    let maxEstimated = 0;
    let prSet = null;
    for (const s of sets) {
      if (!s.weight || !s.reps) continue;
      const e1rm = Number(s.weight) * (1 + Number(s.reps) / 30);
      if (e1rm > maxEstimated) {
        maxEstimated = e1rm;
        prSet = s;
      }
    }
    if (!prSet) return false;
    const today = new Date().toISOString().slice(0, 10);
    return DB.updatePR(exerciseId, Number(prSet.weight), Number(prSet.reps), today);
  }

  /** Yardımcı: ortalama */
  function avg(arr) {
    if (!arr.length) return 0;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }

  /** Yardımcı: 0.5'e yuvarlama */
  function round(n) {
    return Math.round(n * 2) / 2;
  }

  /** Renk sınıfı döndür */
  function typeToClass(type) {
    return { increase: 'success', maintain: 'warning', decrease: 'danger', none: 'muted' }[type] || 'muted';
  }

  return { getRecommendation, checkPR, typeToClass };
})();
