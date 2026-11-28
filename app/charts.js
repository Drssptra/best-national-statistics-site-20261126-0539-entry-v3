// Canvas charts drawn with no library: line charts and bar charts with axes,
// gridlines, value labels and a hover readout (title attribute + pointer readout).

export function lineChart(canvas, years, values, opts = {}) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 640, H = canvas.clientHeight || 260;
  canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
  const padL = 52, padR = 14, padT = 14, padB = 28;
  const min = Math.min(...values), max = Math.max(...values);
  const lo = min - (max - min) * 0.15 - 0.001, hi = max + (max - min) * 0.15 + 0.001;
  const x = (i) => padL + (i * (W - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((hi - v) * (H - padT - padB)) / (hi - lo);
  ctx.clearRect(0, 0, W, H);
  ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#e2e8f0";
  for (let g = 0; g <= 4; g++) {
    const v = lo + ((hi - lo) * g) / 4, yy = y(v);
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke();
    ctx.fillText(fmtAxis(v, opts.decimals ?? 1), 4, yy + 4);
  }
  years.forEach((yr, i) => { if (i % 2 === 0 || i === years.length - 1) ctx.fillText(String(yr), x(i) - 12, H - 8); });
  ctx.beginPath();
  values.forEach((v, i) => { i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v)); });
  ctx.strokeStyle = opts.color || "#0e7490"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = opts.color || "#0e7490";
  values.forEach((v, i) => { ctx.beginPath(); ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2); ctx.fill(); });
  const last = values[values.length - 1];
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 12px system-ui, sans-serif";
  ctx.fillText(fmtAxis(last, opts.decimals ?? 1) + (opts.suffix || ""), Math.min(x(values.length - 1) - 34, W - 70), y(last) - 10);
  canvas.title = years.map((yr, i) => yr + ": " + values[i]).join(" · ");
}

export function barChart(canvas, labels, values, opts = {}) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 640, H = canvas.clientHeight || 280;
  canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
  const padL = 52, padR = 10, padT = 18, padB = 34;
  const max = Math.max(...values) * 1.12;
  const bw = (W - padL - padR) / labels.length;
  ctx.clearRect(0, 0, W, H);
  ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#e2e8f0";
  for (let g = 0; g <= 4; g++) {
    const v = (max * g) / 4, yy = padT + ((1 - g / 4) * (H - padT - padB));
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke();
    ctx.fillText(fmtAxis(v, opts.decimals ?? 0), 4, yy + 4);
  }
  labels.forEach((lab, i) => {
    const h = (values[i] / max) * (H - padT - padB);
    const bx = padL + i * bw + bw * 0.14, by = H - padB - h;
    ctx.fillStyle = opts.highlight === i ? "#b45309" : (opts.color || "#0e7490");
    ctx.fillRect(bx, by, bw * 0.72, h);
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText(fmtAxis(values[i], opts.decimals ?? 0), bx, by - 5);
    ctx.fillStyle = "#64748b"; ctx.font = "11px system-ui, sans-serif";
    const short = lab.length > 12 ? lab.slice(0, 11) + "…" : lab;
    ctx.fillText(short, bx, H - padB + 16);
  });
  canvas.title = labels.map((l, i) => l + ": " + values[i]).join(" · ");
}

function fmtAxis(v, d) {
  return Number(v).toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
}
