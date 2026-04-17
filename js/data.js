/**
 * FitTrack — Egzersiz Veritabanı & Varsayılan Program
 * SVG animasyonları, egzersiz tanımları ve varsayılan haftalık program.
 */

// ─── SVG Animasyon Fonksiyonu ─────────────────────────────────────────────────
function getExerciseAnimation(type) {
  const anims = {

    'pull-down': `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .pd-arm{animation:pd 1.3s ease-in-out infinite alternate;transform-origin:50px 52px}
        @keyframes pd{0%{transform:translateY(-16px)}100%{transform:translateY(8px)}}
      </style></defs>
      <rect x="10" y="5" width="80" height="5" rx="2.5" fill="#6366f1" opacity="0.55"/>
      <line x1="30" y1="10" x2="36" y2="40" stroke="#6366f1" stroke-width="1.5" opacity="0.45"/>
      <line x1="70" y1="10" x2="64" y2="40" stroke="#6366f1" stroke-width="1.5" opacity="0.45"/>
      <circle cx="50" cy="28" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="37" x2="50" y2="78" stroke="#818cf8" stroke-width="2.5"/>
      <g class="pd-arm">
        <line x1="50" y1="50" x2="36" y2="36" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="50" y1="50" x2="64" y2="36" stroke="#6366f1" stroke-width="2.8"/>
        <circle cx="36" cy="36" r="3.5" fill="#6366f1"/><circle cx="64" cy="36" r="3.5" fill="#6366f1"/>
      </g>
      <line x1="50" y1="78" x2="30" y2="98" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="50" y1="78" x2="70" y2="98" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="30" y1="98" x2="18" y2="112" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <line x1="70" y1="98" x2="82" y2="112" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
    </svg>`,

    'pull-horizontal': `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .ph-arm{animation:ph 1.3s ease-in-out infinite alternate;transform-origin:62px 42px}
        @keyframes ph{0%{transform:translateX(18px)}100%{transform:none}}
      </style></defs>
      <line x1="10" y1="48" x2="115" y2="48" stroke="#6366f1" stroke-width="1.5" opacity="0.4"/>
      <circle cx="50" cy="30" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="39" x2="50" y2="72" stroke="#818cf8" stroke-width="2.5"/>
      <g class="ph-arm">
        <line x1="50" y1="45" x2="78" y2="45" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="50" y1="45" x2="58" y2="38" stroke="#818cf8" stroke-width="2"/>
        <circle cx="78" cy="45" r="3.5" fill="#6366f1"/>
      </g>
      <line x1="50" y1="72" x2="35" y2="92" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="50" y1="72" x2="65" y2="92" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
    </svg>`,

    'press-up': `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .pu-arm{animation:pu 1.3s ease-in-out infinite alternate;transform-origin:50px 50px}
        @keyframes pu{0%{transform:none}100%{transform:translateY(-20px)}}
      </style></defs>
      <circle cx="50" cy="28" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="37" x2="50" y2="78" stroke="#818cf8" stroke-width="2.5"/>
      <g class="pu-arm">
        <line x1="50" y1="47" x2="28" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
        <line x1="50" y1="47" x2="72" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
        <line x1="28" y1="56" x2="22" y2="40" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="72" y1="56" x2="78" y2="40" stroke="#6366f1" stroke-width="2.8"/>
        <rect x="12" y="36" width="76" height="5" rx="2.5" fill="#6366f1" opacity="0.55"/>
      </g>
      <line x1="50" y1="78" x2="32" y2="100" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="50" y1="78" x2="68" y2="100" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
    </svg>`,

    'squat': `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .sq-body{animation:sq 1.5s ease-in-out infinite alternate;transform-origin:50px 56px}
        @keyframes sq{0%{transform:none}100%{transform:translateY(14px) scaleY(0.78)}}
      </style></defs>
      <g class="sq-body">
        <circle cx="50" cy="20" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
        <line x1="50" y1="29" x2="50" y2="62" stroke="#818cf8" stroke-width="2.5"/>
        <rect x="28" y="35" width="44" height="5" rx="2.5" fill="#6366f1" opacity="0.5"/>
        <line x1="50" y1="45" x2="30" y2="52" stroke="#818cf8" stroke-width="2"/>
        <line x1="50" y1="45" x2="70" y2="52" stroke="#818cf8" stroke-width="2"/>
        <line x1="50" y1="62" x2="32" y2="90" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="50" y1="62" x2="68" y2="90" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="32" y1="90" x2="22" y2="108" stroke="#818cf8" stroke-width="2"/>
        <line x1="68" y1="90" x2="78" y2="108" stroke="#818cf8" stroke-width="2"/>
      </g>
    </svg>`,

    'curl': `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .cu-arm{animation:cu 1.3s ease-in-out infinite alternate;transform-origin:65px 60px}
        @keyframes cu{0%{transform:none}100%{transform:rotate(-75deg)}}
      </style></defs>
      <circle cx="50" cy="25" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="34" x2="50" y2="75" stroke="#818cf8" stroke-width="2.5"/>
      <line x1="50" y1="46" x2="32" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <g class="cu-arm">
        <line x1="50" y1="46" x2="68" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
        <line x1="68" y1="56" x2="82" y2="75" stroke="#6366f1" stroke-width="2.8"/>
        <circle cx="82" cy="75" r="5" fill="#6366f1" opacity="0.7"/>
      </g>
      <line x1="50" y1="75" x2="34" y2="100" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="50" y1="75" x2="66" y2="100" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
    </svg>`,

    'push-down': `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .psd-arm{animation:psd 1.3s ease-in-out infinite alternate;transform-origin:68px 52px}
        @keyframes psd{0%{transform:none}100%{transform:rotate(60deg)}}
      </style></defs>
      <line x1="50" y1="5" x2="90" y2="5" stroke="#6366f1" stroke-width="1.5" opacity="0.5"/>
      <line x1="90" y1="5" x2="82" y2="50" stroke="#6366f1" stroke-width="1.5" opacity="0.4"/>
      <circle cx="50" cy="24" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="33" x2="50" y2="74" stroke="#818cf8" stroke-width="2.5"/>
      <line x1="50" y1="46" x2="35" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <g class="psd-arm">
        <line x1="50" y1="46" x2="68" y2="50" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
        <line x1="68" y1="50" x2="80" y2="38" stroke="#6366f1" stroke-width="2.8"/>
        <circle cx="80" cy="38" r="4" fill="#6366f1"/>
      </g>
      <line x1="50" y1="74" x2="34" y2="98" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="50" y1="74" x2="66" y2="98" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
    </svg>`,

    'press-horizontal': `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .prh-arm{animation:prh 1.3s ease-in-out infinite alternate;transform-origin:60px 44px}
        @keyframes prh{0%{transform:none}100%{transform:translateX(16px)}}
      </style></defs>
      <rect x="5" y="28" width="110" height="12" rx="3" fill="#1e293b"/>
      <circle cx="40" cy="35" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="40" y1="44" x2="40" y2="70" stroke="#818cf8" stroke-width="2.5"/>
      <g class="prh-arm">
        <line x1="40" y1="50" x2="20" y2="42" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="40" y1="50" x2="72" y2="42" stroke="#6366f1" stroke-width="2.8"/>
        <rect x="12" y="38" width="70" height="5" rx="2.5" fill="#6366f1" opacity="0.55"/>
      </g>
      <line x1="40" y1="70" x2="28" y2="90" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="40" y1="70" x2="52" y2="90" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
    </svg>`,

    'hinge': `<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .hg-body{animation:hg 1.4s ease-in-out infinite alternate;transform-origin:50px 60px}
        @keyframes hg{0%{transform:none}100%{transform:rotate(42deg)}}
      </style></defs>
      <g class="hg-body">
        <circle cx="50" cy="22" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
        <line x1="50" y1="31" x2="50" y2="62" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="50" y1="44" x2="28" y2="54" stroke="#818cf8" stroke-width="2"/>
        <line x1="50" y1="44" x2="72" y2="54" stroke="#818cf8" stroke-width="2"/>
      </g>
      <line x1="50" y1="60" x2="38" y2="90" stroke="#818cf8" stroke-width="2.5" opacity="0.7"/>
      <line x1="50" y1="60" x2="62" y2="90" stroke="#818cf8" stroke-width="2.5" opacity="0.7"/>
      <line x1="38" y1="90" x2="30" y2="108" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <line x1="62" y1="90" x2="70" y2="108" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
    </svg>`,

    'fly': `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .fl-arm{animation:fl 1.3s ease-in-out infinite alternate;transform-origin:50px 42px}
        @keyframes fl{0%{transform:none}100%{transform:scaleX(0.55)}}
      </style></defs>
      <circle cx="50" cy="28" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="37" x2="50" y2="72" stroke="#818cf8" stroke-width="2.5"/>
      <g class="fl-arm">
        <line x1="50" y1="45" x2="15" y2="55" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="50" y1="45" x2="85" y2="55" stroke="#6366f1" stroke-width="2.8"/>
        <circle cx="15" cy="55" r="3.5" fill="#6366f1"/><circle cx="85" cy="55" r="3.5" fill="#6366f1"/>
      </g>
      <line x1="50" y1="72" x2="35" y2="94" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="50" y1="72" x2="65" y2="94" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
    </svg>`,

    'lateral': `<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .lt-arm{animation:lt 1.3s ease-in-out infinite alternate;transform-origin:50px 44px}
        @keyframes lt{0%{transform:none}100%{transform:rotate(-28deg)}}
      </style></defs>
      <circle cx="50" cy="25" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="34" x2="50" y2="74" stroke="#818cf8" stroke-width="2.5"/>
      <g class="lt-arm">
        <line x1="50" y1="44" x2="18" y2="64" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="50" y1="44" x2="82" y2="64" stroke="#6366f1" stroke-width="2.8"/>
        <circle cx="18" cy="64" r="4" fill="#6366f1"/><circle cx="82" cy="64" r="4" fill="#6366f1"/>
      </g>
      <line x1="50" y1="74" x2="36" y2="98" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
      <line x1="50" y1="74" x2="64" y2="98" stroke="#818cf8" stroke-width="2" opacity="0.7"/>
    </svg>`,

    'leg-press': `<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .lp-leg{animation:lp 1.4s ease-in-out infinite alternate;transform-origin:40px 55px}
        @keyframes lp{0%{transform:none}100%{transform:rotate(-25deg)}}
      </style></defs>
      <rect x="5" y="10" width="110" height="18" rx="4" fill="#1e293b"/>
      <circle cx="38" cy="40" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="38" y1="49" x2="38" y2="68" stroke="#818cf8" stroke-width="2.5"/>
      <g class="lp-leg">
        <line x1="38" y1="68" x2="20" y2="88" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="20" y1="88" x2="12" y2="22" stroke="#6366f1" stroke-width="2.5"/>
        <rect x="5" y="18" width="15" height="5" rx="2" fill="#6366f1" opacity="0.6"/>
      </g>
    </svg>`,

    'leg-extension': `<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .le-shin{animation:le 1.3s ease-in-out infinite alternate;transform-origin:50px 75px}
        @keyframes le{0%{transform:none}100%{transform:rotate(-50deg)}}
      </style></defs>
      <circle cx="50" cy="25" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="34" x2="50" y2="65" stroke="#818cf8" stroke-width="2.5"/>
      <line x1="50" y1="46" x2="32" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <line x1="50" y1="46" x2="68" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <line x1="50" y1="65" x2="38" y2="75" stroke="#818cf8" stroke-width="2.5"/>
      <g class="le-shin">
        <line x1="38" y1="75" x2="28" y2="100" stroke="#6366f1" stroke-width="2.8"/>
        <circle cx="28" cy="100" r="4" fill="#6366f1"/>
      </g>
      <line x1="50" y1="65" x2="62" y2="75" stroke="#818cf8" stroke-width="2.5"/>
      <line x1="62" y1="75" x2="72" y2="100" stroke="#818cf8" stroke-width="2" opacity="0.5"/>
    </svg>`,

    'leg-curl': `<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .lc-shin{animation:lc 1.3s ease-in-out infinite alternate;transform-origin:50px 70px}
        @keyframes lc{0%{transform:none}100%{transform:rotate(60deg)}}
      </style></defs>
      <circle cx="50" cy="25" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
      <line x1="50" y1="34" x2="50" y2="62" stroke="#818cf8" stroke-width="2.5"/>
      <line x1="50" y1="46" x2="32" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <line x1="50" y1="46" x2="68" y2="56" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
      <line x1="50" y1="62" x2="36" y2="78" stroke="#818cf8" stroke-width="2.5"/>
      <g class="lc-shin">
        <line x1="36" y1="78" x2="44" y2="105" stroke="#6366f1" stroke-width="2.8"/>
        <circle cx="44" cy="105" r="4" fill="#6366f1"/>
      </g>
      <line x1="50" y1="62" x2="62" y2="76" stroke="#818cf8" stroke-width="2.5"/>
      <line x1="62" y1="76" x2="56" y2="105" stroke="#818cf8" stroke-width="2" opacity="0.5"/>
    </svg>`,

    'calf-raise': `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs><style>
        .cr-body{animation:cr 1.2s ease-in-out infinite alternate;transform-origin:50px 90px}
        @keyframes cr{0%{transform:none}100%{transform:translateY(-12px)}}
      </style></defs>
      <g class="cr-body">
        <circle cx="50" cy="20" r="9" fill="none" stroke="#818cf8" stroke-width="2.2"/>
        <line x1="50" y1="29" x2="50" y2="65" stroke="#818cf8" stroke-width="2.5"/>
        <line x1="50" y1="42" x2="32" y2="52" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
        <line x1="50" y1="42" x2="68" y2="52" stroke="#818cf8" stroke-width="2" opacity="0.6"/>
        <line x1="50" y1="65" x2="36" y2="90" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="50" y1="65" x2="64" y2="90" stroke="#6366f1" stroke-width="2.8"/>
        <line x1="36" y1="90" x2="30" y2="108" stroke="#818cf8" stroke-width="2"/>
        <line x1="64" y1="90" x2="70" y2="108" stroke="#818cf8" stroke-width="2"/>
      </g>
    </svg>`
  };

  return anims[type] || anims['pull-down'];
}

// ─── Egzersiz Veritabanı ──────────────────────────────────────────────────────
const EXERCISES = {
  'lat-pulldown': {
    name: 'Lat Pulldown', nameTr: 'Lat Pulldown',
    muscleGroup: 'Sırt', muscleColor: '#6366f1',
    animationType: 'pull-down',
    description: 'Geniş tutuşla barı çene altına kadar çek, kürek kemiklerini sıkıştır.',
    defaultWeight: 50, weightStep: 2.5,
    targetRepsMin: 8, targetRepsMax: 12, defaultSets: 3
  },
  'cable-row': {
    name: 'Cable Row', nameTr: 'Kablo Rowing',
    muscleGroup: 'Sırt', muscleColor: '#6366f1',
    animationType: 'pull-horizontal',
    description: 'Oturarak göbeğe doğru çek, dirsekleri vücuda yakın tut.',
    defaultWeight: 45, weightStep: 2.5,
    targetRepsMin: 8, targetRepsMax: 12, defaultSets: 3
  },
  'smith-squat': {
    name: 'Smith Machine Squat', nameTr: 'Smith Squat',
    muscleGroup: 'Bacak', muscleColor: '#22c55e',
    animationType: 'squat',
    description: 'Diz 90° açıya kadar in, topuklar yerde, sırt dik.',
    defaultWeight: 70, weightStep: 5,
    targetRepsMin: 6, targetRepsMax: 8, defaultSets: 2
  },
  'shoulder-press': {
    name: 'Shoulder Press Machine', nameTr: 'Makine Omuz Press',
    muscleGroup: 'Omuz', muscleColor: '#f59e0b',
    animationType: 'press-up',
    description: 'Dirsekleri 90°da başlat, yukarı it; tam uzatma yapma.',
    defaultWeight: 35, weightStep: 2.5,
    targetRepsMin: 6, targetRepsMax: 8, defaultSets: 2
  },
  'triceps-pushdown': {
    name: 'Triceps Pushdown', nameTr: 'Triceps Pushdown',
    muscleGroup: 'Triceps', muscleColor: '#a78bfa',
    animationType: 'push-down',
    description: 'Dirsekleri vücuda sabit tut, aşağı it ve tam uzat.',
    defaultWeight: 25, weightStep: 2.5,
    targetRepsMin: 10, targetRepsMax: 15, defaultSets: 3
  },
  'bench-press': {
    name: 'Bench Press', nameTr: 'Bench Press',
    muscleGroup: 'Göğüs', muscleColor: '#ef4444',
    animationType: 'press-horizontal',
    description: 'Barı göğüs hizasına kontrollü indir, göğüsten it.',
    defaultWeight: 60, weightStep: 2.5,
    targetRepsMin: 6, targetRepsMax: 10, defaultSets: 4
  },
  'incline-db-press': {
    name: 'Incline Dumbbell Press', nameTr: 'Eğik Dumbbell Press',
    muscleGroup: 'Göğüs', muscleColor: '#ef4444',
    animationType: 'press-up',
    description: '30–45° eğimde yukarı it, üst göğsü hedefle.',
    defaultWeight: 20, weightStep: 2,
    targetRepsMin: 8, targetRepsMax: 12, defaultSets: 3
  },
  'bicep-curl': {
    name: 'Bicep Curl', nameTr: 'Bicep Curl',
    muscleGroup: 'Biceps', muscleColor: '#a78bfa',
    animationType: 'curl',
    description: 'Dirsekleri sabit tut, ağırlığı yavaş ve kontrollü kaldır.',
    defaultWeight: 12, weightStep: 1,
    targetRepsMin: 10, targetRepsMax: 15, defaultSets: 3
  },
  'leg-press': {
    name: 'Leg Press', nameTr: 'Leg Press',
    muscleGroup: 'Bacak', muscleColor: '#22c55e',
    animationType: 'leg-press',
    description: 'Topukları platformda, 90° açıya kadar in, diz içe kapanmasın.',
    defaultWeight: 120, weightStep: 5,
    targetRepsMin: 6, targetRepsMax: 8, defaultSets: 2
  },
  'romanian-deadlift': {
    name: 'Romanian Deadlift', nameTr: 'Romanian Deadlift',
    muscleGroup: 'Hamstring', muscleColor: '#22c55e',
    animationType: 'hinge',
    description: 'Sırtı düz tut, kalçayla öne eğil, hamstring gerginliği hissedince geri dön.',
    defaultWeight: 50, weightStep: 5,
    targetRepsMin: 8, targetRepsMax: 12, defaultSets: 3
  },
  'lateral-raise': {
    name: 'Lateral Raise', nameTr: 'Lateral Raise',
    muscleGroup: 'Omuz', muscleColor: '#f59e0b',
    animationType: 'lateral',
    description: 'Kolları yanlara 90° kadar kaldır, ufak açıyla öne eğik tut.',
    defaultWeight: 8, weightStep: 1,
    targetRepsMin: 12, targetRepsMax: 20, defaultSets: 3
  },
  'face-pull': {
    name: 'Face Pull', nameTr: 'Face Pull',
    muscleGroup: 'Arka Omuz', muscleColor: '#f59e0b',
    animationType: 'pull-horizontal',
    description: 'İp ucunu yüz/kulak seviyesine çek, dış rotasyonu hissederek aç.',
    defaultWeight: 20, weightStep: 2.5,
    targetRepsMin: 12, targetRepsMax: 20, defaultSets: 3
  },
  'chest-fly': {
    name: 'Chest Fly Machine', nameTr: 'Makine Göğüs Fly',
    muscleGroup: 'Göğüs', muscleColor: '#ef4444',
    animationType: 'fly',
    description: 'Kollar geniş açıda başlar, göğüs merkezi hissederek sıkıştır.',
    defaultWeight: 40, weightStep: 2.5,
    targetRepsMin: 10, targetRepsMax: 15, defaultSets: 3
  },
  'leg-extension': {
    name: 'Leg Extension', nameTr: 'Leg Extension',
    muscleGroup: 'Quadriceps', muscleColor: '#22c55e',
    animationType: 'leg-extension',
    description: 'Bacakları tam uzat, tepe noktada 1 sn tut, yavaş indir.',
    defaultWeight: 40, weightStep: 2.5,
    targetRepsMin: 12, targetRepsMax: 15, defaultSets: 3
  },
  'leg-curl': {
    name: 'Leg Curl', nameTr: 'Leg Curl (Yatay)',
    muscleGroup: 'Hamstring', muscleColor: '#22c55e',
    animationType: 'leg-curl',
    description: 'Topukları kalçaya doğru çek, ilerlerken hız azalt.',
    defaultWeight: 35, weightStep: 2.5,
    targetRepsMin: 10, targetRepsMax: 15, defaultSets: 3
  },
  'calf-raise': {
    name: 'Calf Raise', nameTr: 'Calf Raise',
    muscleGroup: 'Baldır', muscleColor: '#22c55e',
    animationType: 'calf-raise',
    description: 'Parmak uçlarında tam yüksel, tepe noktada sık, yavaş indir.',
    defaultWeight: 60, weightStep: 5,
    targetRepsMin: 10, targetRepsMax: 10, defaultSets: 3
  },

  // ─── Senin Programın — Ek Egzersizler ───────────────────────────────────────
  'plate-chest-press': {
    name: 'Plate Loaded Chest Press', nameTr: 'Plate Loaded Chest Press',
    muscleGroup: 'Göğüs', muscleColor: '#ef4444',
    animationType: 'press-horizontal',
    description: 'Plaka yüklü makine; göğüse kontrollü indir, tam it.',
    defaultWeight: 80, weightStep: 2.5,
    targetRepsMin: 5, targetRepsMax: 6, defaultSets: 2
  },
  'smith-incline-press': {
    name: 'Smith Machine Low Incline Press', nameTr: 'Smith Eğik Press',
    muscleGroup: 'Göğüs', muscleColor: '#ef4444',
    animationType: 'press-up',
    description: '15–30° hafif eğimde üst göğsü hedefle, skapulayı sıkıştır.',
    defaultWeight: 60, weightStep: 2.5,
    targetRepsMin: 5, targetRepsMax: 6, defaultSets: 2
  },
  'overhead-rope-ext': {
    name: 'Overhead Rope Extension', nameTr: 'Overhead Rope Extension',
    muscleGroup: 'Triceps', muscleColor: '#a78bfa',
    animationType: 'press-up',
    description: 'Halatı başın üstünde gere, dirsekler sabit; tam uzat, yavaş dön.',
    defaultWeight: 20, weightStep: 2.5,
    targetRepsMin: 8, targetRepsMax: 10, defaultSets: 2
  },
  'wide-grip-row': {
    name: 'Plate Loaded Wide Grip Row', nameTr: 'Wide Grip Row',
    muscleGroup: 'Sırt', muscleColor: '#6366f1',
    animationType: 'pull-horizontal',
    description: 'Geniş tutuşla barı göbeğe çek, kürek kemiklerini sıkıştır.',
    defaultWeight: 80, weightStep: 5,
    targetRepsMin: 6, targetRepsMax: 8, defaultSets: 3
  },
  'cable-curl': {
    name: 'Cable Curl', nameTr: 'Cable Curl',
    muscleGroup: 'Biceps', muscleColor: '#a78bfa',
    animationType: 'curl',
    description: 'Kablo gerginliğini hissederek kaldır, tepe noktada sık.',
    defaultWeight: 14, weightStep: 1,
    targetRepsMin: 6, targetRepsMax: 8, defaultSets: 2
  },
  'incline-db-curl': {
    name: 'Incline Dumbbell Curl', nameTr: 'Eğik Dumbbell Curl',
    muscleGroup: 'Biceps', muscleColor: '#a78bfa',
    animationType: 'curl',
    description: 'Eğik bankta uzun başı hedefle; tam gerilimle kaldır.',
    defaultWeight: 10, weightStep: 1,
    targetRepsMin: 6, targetRepsMax: 8, defaultSets: 2
  },
  'hammer-reverse-curl': {
    name: 'Hammer + Reverse Barbell Curl', nameTr: 'Hammer + Reverse Curl (Süperset)',
    muscleGroup: 'Biceps', muscleColor: '#a78bfa',
    animationType: 'curl',
    description: 'Süperset: Hammer curl → Reverse curl. Dinlenmeden geç, brachialis + brachioradialis.',
    defaultWeight: 10, weightStep: 1,
    targetRepsMin: 8, targetRepsMax: 10, defaultSets: 2
  },
  'seated-leg-curl': {
    name: 'Seated Leg Curl', nameTr: 'Seated Leg Curl',
    muscleGroup: 'Hamstring', muscleColor: '#22c55e',
    animationType: 'leg-curl',
    description: 'Oturarak topukları çek, hamstring kasılmasını hissettir; yavaş uzan.',
    defaultWeight: 50, weightStep: 2.5,
    targetRepsMin: 8, targetRepsMax: 10, defaultSets: 3
  },
  'cable-rear-delt-fly': {
    name: 'Cable Rear Delt Fly', nameTr: 'Cable Rear Delt Fly',
    muscleGroup: 'Arka Omuz', muscleColor: '#f59e0b',
    animationType: 'fly',
    description: 'Çapraz kabloyla arka deltoya izole et; dirsek hafif kırık, geniş arc.',
    defaultWeight: 8, weightStep: 1,
    targetRepsMin: 8, targetRepsMax: 10, defaultSets: 2
  },
  'cable-crunch': {
    name: 'Cable Crunch', nameTr: 'Cable Crunch',
    muscleGroup: 'Karın', muscleColor: '#38bdf8',
    animationType: 'hinge',
    description: 'Dizi yere koy, kabloya tutun; karnı bükerek eğil, bel değil karın çalışsın.',
    defaultWeight: 30, weightStep: 2.5,
    targetRepsMin: 10, targetRepsMax: 10, defaultSets: 3
  },
  'standing-calf-raise': {
    name: 'Standing Calf Raise', nameTr: 'Standing Calf Raise',
    muscleGroup: 'Baldır', muscleColor: '#22c55e',
    animationType: 'calf-raise',
    description: 'Parmak uçlarında tam yüksel, tepe noktada sık, yavaş indir.',
    defaultWeight: 80, weightStep: 5,
    targetRepsMin: 10, targetRepsMax: 10, defaultSets: 3
  }
};

// ─── Varsayılan Haftalık Program ──────────────────────────────────────────────
// JS Date().getDay() → 0=Pazar, 1=Pazartesi, ... 6=Cumartesi
// Perşembe (4) ve Pazar (0) dinlenme günü.
const DEFAULT_PROGRAM = {
  name: 'Bekir — Haftalık Split',
  days: {
    '1': { // Pazartesi — Push (Göğüs + Omuz + Triceps)
      name: 'Pazartesi',
      label: 'Push — Göğüs + Omuz + Triceps',
      emoji: '💪',
      exercises: [
        'plate-chest-press',
        'smith-incline-press',
        'chest-fly',
        'shoulder-press',
        'lateral-raise',
        'triceps-pushdown',
        'overhead-rope-ext'
      ]
    },
    '2': { // Salı — Pull (Sırt + Biceps)
      name: 'Salı',
      label: 'Pull — Sırt + Biceps',
      emoji: '🔷',
      exercises: [
        'lat-pulldown',
        'wide-grip-row',
        'cable-row',
        'incline-db-curl',
        'cable-curl',
        'hammer-reverse-curl'
      ]
    },
    '3': { // Çarşamba — Bacak
      name: 'Çarşamba',
      label: 'Bacak',
      emoji: '🦵',
      exercises: [
        'leg-press',
        'smith-squat',
        'leg-extension',
        'seated-leg-curl'
      ]
    },
    // Perşembe (4) → OFF
    '5': { // Cuma — Push (Omuz + Göğüs + Triceps)
      name: 'Cuma',
      label: 'Push — Omuz + Göğüs + Triceps',
      emoji: '🌟',
      exercises: [
        'shoulder-press',
        'lateral-raise',
        'smith-incline-press',
        'chest-fly',
        'cable-rear-delt-fly',
        'triceps-pushdown',
        'overhead-rope-ext'
      ]
    },
    '6': { // Cumartesi — Pull + Bacak
      name: 'Cumartesi',
      label: 'Pull + Bacak',
      emoji: '🔷',
      exercises: [
        'wide-grip-row',
        'lat-pulldown',
        'romanian-deadlift',
        'cable-curl',
        'hammer-reverse-curl',
        'leg-extension',
        'seated-leg-curl'
      ]
    }
    // Pazar (0) → OFF
  },
  // Not: Her 2 antrenmandan sonra finisher olarak Cable Crunch + Standing Calf Raise
  finisher: ['cable-crunch', 'standing-calf-raise']
};

// ─── Yardımcı Fonksiyonlar ───────────────────────────────────────────────────
function getTodayKey() {
  return String(new Date().getDay()); // '0'-'6'
}

function getExerciseById(id) {
  return EXERCISES[id] || null;
}

function getTodayProgram() {
  const program = DB.getProgram() || DEFAULT_PROGRAM;
  const dayKey = getTodayKey();
  return program.days[dayKey] || null;
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

/** Tarih stringini Türkçe güzel formatla */
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' });
}

function dayName(dayKey) {
  const names = { '0': 'Pazar', '1': 'Pazartesi', '2': 'Salı', '3': 'Çarşamba', '4': 'Perşembe', '5': 'Cuma', '6': 'Cumartesi' };
  return names[dayKey] || '—';
}

/** Egzersiz log'undan özet metrikleri hesapla */
function calcExerciseMetrics(sets) {
  if (!sets || sets.length === 0) return { totalVolume: 0, avgWeight: 0, maxWeight: 0, avgReps: 0 };
  const weights = sets.map(s => Number(s.weight));
  const reps    = sets.map(s => Number(s.reps));
  const totalVolume = sets.reduce((sum, s) => sum + Number(s.weight) * Number(s.reps), 0);
  return {
    totalVolume,
    avgWeight: weights.reduce((a, b) => a + b, 0) / weights.length,
    maxWeight: Math.max(...weights),
    avgReps: reps.reduce((a, b) => a + b, 0) / reps.length
  };
}
