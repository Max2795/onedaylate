/* Ink that behaves like ink, on a plain 2D canvas. Every pixel holds two numbers: how much wet ink stands on the
   paper and how much has soaked in. Wet ink sinks into the fibres, creeps along them where it stands deep, dries,
   and catches the lamp until it does. Slow strokes are broad, quick ones thin, and a pen that waits leaves a blot. */
(() => {
  class Ink {
    constructor(canvas, { base = 3, squash = 1, res = 1 } = {}) {
      this.cv = canvas; this.ctx = canvas.getContext('2d'); this.base = base; this.squash = squash; this.res = res; this.strokes = []; this.cur = null; this.running = false;
    }
    size(w, h) {
      const W = Math.max(1, Math.round(w * this.res)), H = Math.max(1, Math.round(h * this.res));
      this.cssW = w; this.cssH = h; this.cv.style.width = w + 'px'; this.cv.style.height = h + 'px';
      if (W === this.W && H === this.H) return;
      this.W = this.cv.width = W; this.H = this.cv.height = H; const n = W * H;
      this.wet = new Float32Array(n); this.dry = new Float32Array(n); this.fib = new Float32Array(n);
      // paper: short fibres in all directions over a fine grain
      for (let i = 0; i < n; i++) this.fib[i] = 0.55 + Math.random() * 0.3;
      for (let k = 0; k < n / 260; k++) {
        let x = Math.random() * W, y = Math.random() * H, a = Math.random() * 6.28; const s = 0.35 + Math.random() * 0.4;
        for (let j = 0; j < 16; j++) { const i = (y | 0) * W + (x | 0); if (x >= 0 && y >= 0 && x < W && y < H) this.fib[i] = Math.min(1.3, this.fib[i] + s); x += Math.cos(a); y += Math.sin(a); a += (Math.random() - 0.5) * 0.4; }
      }
      this.img = this.ctx.createImageData(W, H); this.box = null; this.strokes = [];
    }
    clear() { this.wet.fill(0); this.dry.fill(0); this.img.data.fill(0); this.ctx.clearRect(0, 0, this.W, this.H); this.box = null; this.strokes = []; this.cur = null; }
    grow(x0, y0, x1, y1) {
      const b = this.box; x0 = Math.max(1, x0 | 0); y0 = Math.max(1, y0 | 0); x1 = Math.min(this.W - 2, Math.ceil(x1)); y1 = Math.min(this.H - 2, Math.ceil(y1));
      this.box = b ? [Math.min(b[0], x0), Math.min(b[1], y0), Math.max(b[2], x1), Math.max(b[3], y1)] : [x0, y0, x1, y1];
    }
    dab(x, y, r, amount) {
      const { W, H, wet, squash } = this; x *= this.res; y *= this.res; r *= this.res; const ry = r * squash;
      const x0 = Math.max(1, Math.floor(x - r - 1)), x1 = Math.min(W - 2, Math.ceil(x + r + 1)), y0 = Math.max(1, Math.floor(y - ry - 1)), y1 = Math.min(H - 2, Math.ceil(y + ry + 1));
      if (x1 < x0 || y1 < y0) return;
      for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
        const dx = (i - x) / r, dy = (j - y) / ry, d = Math.sqrt(dx * dx + dy * dy); if (d >= 1.12) continue;
        const e = d < 0.7 ? 1 : (1.12 - d) / 0.42, k = j * W + i, top = 1.05 * e + 0.05; if (wet[k] < top) wet[k] = Math.min(top, wet[k] + amount * e);
      }
      this.grow(x0 - 6, y0 - 6, x1 + 6, y1 + 6);
    }
    down(x, y, t = performance.now()) { this.cur = { pts: [[x, y, this.base]], v: 0, t, x, y, r: this.base, still: 0 }; this.strokes.push(this.cur.pts); this.dab(x, y, this.base, 0.8); this.go(); }
    move(x, y, t = performance.now()) {
      const c = this.cur; if (!c) return; const d = Math.hypot(x - c.x, y - c.y), dt = Math.max(4, t - c.t); if (d < 0.6) return;
      c.v += (d / dt - c.v) * 0.35; const want = this.base * Math.max(0.42, 1.45 - c.v * 0.62), r1 = c.r + (want - c.r) * 0.3, n = Math.ceil(d / Math.max(0.5, r1 * 0.3));
      const px = c.px ?? c.x, py = c.py ?? c.y, mx = (c.x + x) / 2, my = (c.y + y) / 2;      // smooth through the midpoints
      for (let i = 1; i <= n; i++) { const k = i / n, a = (1 - k) * (1 - k), b = 2 * k * (1 - k), e = k * k; this.dab(a * px + b * c.x + e * mx, a * py + b * c.y + e * my, c.r + (r1 - c.r) * k, 0.55); }
      c.pts.push([mx, my, r1]); c.px = mx; c.py = my; c.x = x; c.y = y; c.r = r1; c.t = t; c.still = 0; this.go();
    }
    up() { this.cur = null; }
    go() { if (this.running) return; this.running = true; const f = () => { if (!this.step()) { this.running = false; return; } requestAnimationFrame(f); }; requestAnimationFrame(f); }
    step() {
      const { W, wet, dry, fib, box, cur } = this; if (!box) return false;
      if (cur && performance.now() - cur.t > 140) { cur.still = Math.min(1, cur.still + 0.012); this.dab(cur.px ?? cur.x, cur.py ?? cur.y, this.base * (1.2 + cur.still * 1.9), 0.3); }
      let [x0, y0, x1, y1] = this.box, a = 1e9, b = 1e9, c = -1, d = -1;
      for (let j = y0; j <= y1; j++) for (let i = x0, k = j * W + x0; i <= x1; i++, k++) {
        let w = wet[k]; if (w <= 0) continue;
        if (w < 0.004) { dry[k] += w; wet[k] = 0; continue; }
        const s = Math.min(w, 0.0062 * fib[k]); dry[k] += s; w -= s + 0.0012;
        if (w > 0.42) for (const q of [k - 1, k + 1, k - W, k + W]) if (fib[q] > 0.95 && wet[q] < w * 0.5) { const m = (w - 0.4) * 0.03 * fib[q]; wet[q] += m; w -= m; }
        wet[k] = w > 0 ? w : 0; if (i < a) a = i; if (i > c) c = i; if (j < b) b = j; if (j > d) d = j;
      }
      this.paint(x0, y0, x1, y1);
      this.box = c < 0 ? null : [Math.max(1, a - 2), Math.max(1, b - 2), Math.min(W - 2, c + 2), Math.min(this.H - 2, d + 2)];
      return !!this.box || !!cur;
    }
    paint(x0, y0, x1, y1) {
      const { W, wet, dry, fib, img } = this, D = img.data;
      for (let j = y0; j <= y1; j++) for (let i = x0, k = j * W + x0; i <= x1; i++, k++) {
        const w = wet[k], t = dry[k] * (0.75 + fib[k] * 0.3) + w * 1.1, o = k * 4; if (t < 0.003) { D[o + 3] = 0; continue; }
        const al = 1 - Math.exp(-t * 4.2), dk = Math.min(1, t * 0.62); let r = 44 - 30 * dk, g = 66 - 44 * dk, bl = 205 - 84 * dk;
        if (w > 0.02) { const gx = wet[k + 1] - wet[k - 1], gy = wet[k + W] - wet[k - W]; let f = -(gx * 0.62 - gy * 0.78); f = f > 0 ? Math.min(1, f * 2.6) : 0; const hi = f * f * Math.min(1, w * 1.8) * 235; r += hi; g += hi * 0.9; bl += hi * 0.55; }
        D[o] = r; D[o + 1] = g; D[o + 2] = bl; D[o + 3] = al * 255;
      }
      this.ctx.putImageData(img, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    }
    // the same strokes again, already dry, anywhere else on the page
    static trace(ctx, strokes, map, k, colour) {
      ctx.fillStyle = ctx.strokeStyle = colour; ctx.lineCap = ctx.lineJoin = 'round';
      for (const s of strokes) { if (s.length === 1) { const [x, y] = map(s[0][0], s[0][1]); ctx.beginPath(); ctx.arc(x, y, s[0][2] * k, 0, 6.3); ctx.fill(); }
        for (let i = 1; i < s.length; i++) { const p = map(s[i - 1][0], s[i - 1][1]), q = map(s[i][0], s[i][1]); ctx.lineWidth = Math.max(0.6, (s[i - 1][2] + s[i][2]) * k); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
    }
  }
  window.Ink = Ink;
})();
