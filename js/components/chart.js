/**
 * FitTrack — Canvas Çizgi Grafiği
 * Hafif ve temiz, dış bağımlılık yok.
 */
const Chart = (() => {
  /**
   * Egzersiz ilerleme grafiği çizer.
   * @param {HTMLCanvasElement} canvas
   * @param {Array} dataPoints - [{ date, weight, reps }] (newest first → reverse for chart)
   * @param {Object} opts
   */
  function drawProgressChart(canvas, dataPoints, opts = {}) {
    if (!canvas || !dataPoints || dataPoints.length < 2) {
      drawEmpty(canvas, opts.emptyText || 'Yeterli veri yok');
      return;
    }

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // theme
    const clr = {
      bg: opts.bg || 'transparent',
      line: opts.lineColor || '#6366f1',
      lineShadow: opts.lineShadow || 'rgba(99,102,241,0.35)',
      dot: opts.dotColor || '#818cf8',
      dotFill: opts.dotFill || '#060a14',
      grid: 'rgba(255,255,255,0.06)',
      text: 'rgba(255,255,255,0.45)',
      area1: 'rgba(99,102,241,0.18)',
      area2: 'rgba(99,102,241,0.00)'
    };

    const pad = { top: 20, right: 16, bottom: 40, left: 44 };
    const cW = W - pad.left - pad.right;
    const cH = H - pad.top - pad.bottom;

    // data (oldest → newest for chart)
    const points = [...dataPoints].reverse();
    const weights = points.map(p => p.weight);
    const minW = Math.min(...weights) * 0.92;
    const maxW = Math.max(...weights) * 1.05;
    const range = maxW - minW || 1;

    function xPos(i) { return pad.left + (i / (points.length - 1)) * cW; }
    function yPos(v) { return pad.top + cH - ((v - minW) / range) * cH; }

    ctx.clearRect(0, 0, W, H);

    // grid lines
    ctx.strokeStyle = clr.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (cH / 4) * i;
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
      // y-axis labels
      const val = maxW - (range / 4) * i;
      ctx.fillStyle = clr.text;
      ctx.font = `500 10px Inter, sans-serif`;
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(1), pad.left - 6, y + 4);
    }

    // area fill
    const gradient = ctx.createLinearGradient(0, pad.top, 0, H - pad.bottom);
    gradient.addColorStop(0, clr.area1);
    gradient.addColorStop(1, clr.area2);
    ctx.beginPath();
    ctx.moveTo(xPos(0), yPos(weights[0]));
    for (let i = 1; i < points.length; i++) {
      const x0 = xPos(i - 1); const y0 = yPos(points[i - 1].weight);
      const x1 = xPos(i);     const y1 = yPos(points[i].weight);
      const cpX = (x0 + x1) / 2;
      ctx.bezierCurveTo(cpX, y0, cpX, y1, x1, y1);
    }
    ctx.lineTo(xPos(points.length - 1), H - pad.bottom);
    ctx.lineTo(xPos(0), H - pad.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // main line
    ctx.shadowColor = clr.lineShadow;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(xPos(0), yPos(points[0].weight));
    for (let i = 1; i < points.length; i++) {
      const x0 = xPos(i - 1); const y0 = yPos(points[i - 1].weight);
      const x1 = xPos(i);     const y1 = yPos(points[i].weight);
      const cpX = (x0 + x1) / 2;
      ctx.bezierCurveTo(cpX, y0, cpX, y1, x1, y1);
    }
    ctx.strokeStyle = clr.line;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.shadowBlur = 0;

    // dots + x-axis labels
    points.forEach((p, i) => {
      const x = xPos(i);
      const y = yPos(p.weight);

      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = clr.dotFill;
      ctx.fill();
      ctx.strokeStyle = clr.dot;
      ctx.lineWidth = 2;
      ctx.stroke();

      // date label (short)
      const label = shortDate(p.date);
      ctx.fillStyle = clr.text;
      ctx.font = `400 9px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(label, x, H - pad.bottom + 14);
    });

    // x-axis weight labels on dots (optional)
    points.forEach((p, i) => {
      const x = xPos(i);
      const y = yPos(p.weight);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = `600 10px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(p.weight + 'kg', x, y - 9);
    });
  }

  function drawEmpty(canvas, text) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.offsetWidth || 300;
    const H = canvas.offsetHeight || 150;
    canvas.width = W;
    canvas.height = H;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.font = '14px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(text, W / 2, H / 2);
  }

  function shortDate(dateStr) {
    if (!dateStr) return '';
    const [, m, d] = dateStr.split('-');
    return `${d}/${m}`;
  }

  return { drawProgressChart };
})();
