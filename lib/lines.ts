// Geometry for the homepage stripes: a staircase route (right, down, right…)
// drawn as three parallel stripes that braid over and under each other.

export type Point = [number, number];

export type LaneChange = {
  seg: number; // segment index along the route
  f: number; // where along that segment the change starts (0–1)
  T: number; // length of the S-curve in px
  to: number; // new lane offset from the route
  over?: boolean; // redraw this stretch on top (crossing over)
};

export type Geometry = ReturnType<typeof geometry>;

export function geometry(W: number, H: number) {
  const k = Math.min(1, Math.max(0.55, W / 1440));
  const mobile = W < 760;
  const m = Math.max(24, W * 0.07);
  const anchor = mobile ? 0.84 : 0.62;
  const wThick = 14 * k;
  const wMid = 4 * k;
  const wThin = 1.25 * k;
  const gap = 10 * k;
  const dThick = wMid / 2 + gap + wThick / 2;
  const dThin = -(wMid / 2 + gap + wThin / 2);
  const R = 130 * k;
  // intro → down → projects → up to the top corner → about → down → case studies → down → contact
  // On short screens the stripes sit higher, so the content below them fits.
  const short = H < 760;
  const aY = short ? 0.2 : 0.3;
  const topGap = (short ? 0.1 : 0.14) * H;
  const Y0 = aY * H;
  const Y1 = Y0 + 0.72 * H;
  const Ya = Y0;
  const Yc = Y1;
  const Yk = Y1 + 0.7 * H;
  const X0 = (anchor + 0.1) * W;
  const X1 = X0 + 1.05 * W;
  const X2 = X1 + 1.05 * W;
  const X3 = X2 + 0.95 * W;
  const X4 = X3 + 1.4 * W;
  const pts: Point[] = [
    [-80, Y0], [X0, Y0], [X0, Y1], [X1, Y1], [X1, Ya], [X2, Ya], [X2, Yc], [X3, Yc], [X3, Yk], [X4, Yk],
  ];
  const lens: number[] = [];
  const cum = [0];
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.abs(pts[i + 1][0] - pts[i][0]) + Math.abs(pts[i + 1][1] - pts[i][1]);
    lens.push(l);
    cum.push(cum[i] + l);
  }
  const band = dThick + wThick / 2 + 48 * k;
  const camMaxX = X4 - 1.08 * W;
  return {
    k, m, anchor, aY, topGap, wThick, wMid, wThin, dThick, dThin, R,
    Y: [Y0, Y1, Ya, Yc, Yk], X: [X0, X1, X2, X3, X4],
    pts, lens, cum, L: cum[cum.length - 1], band, camMaxX,
  };
}

/** The braid: the intro stays clean, crossings start on the first turn down. */
export function braid(g: Geometry) {
  const TOP = g.dThick + g.wThick / 2 + 12 * g.k + g.wThin;
  const Th = 280 * g.k;
  const Tv = (seg: number) => Math.min(260 * g.k, 0.38 * g.lens[seg]);
  const thin: LaneChange[] = [
    { seg: 1, f: 0.24, T: Tv(1), to: TOP, over: true },
    { seg: 2, f: 0.5, T: Th, to: 0 },
    { seg: 3, f: 0.3, T: Tv(3), to: g.dThin },
    { seg: 5, f: 0.25, T: Tv(5), to: TOP, over: true },
    { seg: 6, f: 0.55, T: Th, to: g.dThin },
  ];
  const mid: LaneChange[] = [
    { seg: 2, f: 0.18, T: Th, to: g.dThin },
    { seg: 3, f: 0.3, T: Tv(3), to: 0, over: true },
    { seg: 4, f: 0.25, T: Th, to: TOP - g.wThin + g.wMid / 2, over: true },
    { seg: 4, f: 0.6, T: Th, to: 0 },
  ];
  return { thin, mid };
}

const f2 = (v: number) => v.toFixed(2);

/** One stripe following the route; its lane changes with smooth S-curves. */
export function lanePath(pts: Point[], d0: number, R: number, changes: LaneChange[]) {
  const n = pts.length;
  const dir: Point[] = [];
  const nrm: Point[] = [];
  const lens: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const dx = Math.sign(pts[i + 1][0] - pts[i][0]);
    const dy = Math.sign(pts[i + 1][1] - pts[i][1]);
    dir.push([dx, dy]);
    nrm.push([dy, -dx]);
    lens.push(Math.abs(pts[i + 1][0] - pts[i][0]) + Math.abs(pts[i + 1][1] - pts[i][1]));
  }
  const P = (si: number, u: number, e: number): Point => [
    pts[si][0] + dir[si][0] * u + nrm[si][0] * e,
    pts[si][1] + dir[si][1] * u + nrm[si][1] * e,
  ];
  let e = d0;
  let s = `M ${f2(pts[0][0] + nrm[0][0] * e)} ${f2(pts[0][1] + nrm[0][1] * e)}`;
  for (let si = 0; si < n - 1; si++) {
    changes
      .filter((c) => c.seg === si)
      .sort((a, b) => a.f - b.f)
      .forEach((c) => {
        const u1 = c.f * lens[si];
        const h = c.T / 2;
        const p1 = P(si, u1, e);
        const c1 = P(si, u1 + h, e);
        const c2 = P(si, u1 + h, c.to);
        const p2 = P(si, u1 + c.T, c.to);
        s += ` L ${f2(p1[0])} ${f2(p1[1])} C ${f2(c1[0])} ${f2(c1[1])} ${f2(c2[0])} ${f2(c2[1])} ${f2(p2[0])} ${f2(p2[1])}`;
        e = c.to;
      });
    if (si < n - 2) {
      const a = dir[si];
      const b = dir[si + 1];
      const v = pts[si + 1];
      const q: Point = [v[0] + (nrm[si][0] + nrm[si + 1][0]) * e, v[1] + (nrm[si][1] + nrm[si + 1][1]) * e];
      const right = a[0] * b[1] - a[1] * b[0] > 0;
      const r = right ? R + e : R - e;
      s += ` L ${f2(q[0] - a[0] * r)} ${f2(q[1] - a[1] * r)}`;
      s += ` A ${f2(r)} ${f2(r)} 0 0 ${right ? 1 : 0} ${f2(q[0] + b[0] * r)} ${f2(q[1] + b[1] * r)}`;
    } else {
      s += ` L ${f2(pts[n - 1][0] + nrm[n - 2][0] * e)} ${f2(pts[n - 1][1] + nrm[n - 2][1] * e)}`;
    }
  }
  return s;
}

/** Rectangles around each "over" lane change, used as a clip path. */
export function overSpans(pts: Point[], changes: LaneChange[]) {
  const out: string[] = [];
  changes.forEach((c) => {
    if (!c.over) return;
    const a = pts[c.seg];
    const b = pts[c.seg + 1];
    const dx = Math.sign(b[0] - a[0]);
    const dy = Math.sign(b[1] - a[1]);
    const len = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
    const u0 = c.f * len - 6;
    const u1 = c.f * len + c.T + 6;
    const p0 = [a[0] + dx * u0, a[1] + dy * u0];
    const p1 = [a[0] + dx * u1, a[1] + dy * u1];
    const x0 = Math.min(p0[0], p1[0]) - (dy ? 140 : 0);
    const x1 = Math.max(p0[0], p1[0]) + (dy ? 140 : 0);
    const y0 = Math.min(p0[1], p1[1]) - (dx ? 140 : 0);
    const y1 = Math.max(p0[1], p1[1]) + (dx ? 140 : 0);
    out.push(`M ${x0.toFixed(1)} ${y0.toFixed(1)} H ${x1.toFixed(1)} V ${y1.toFixed(1)} H ${x0.toFixed(1)} Z`);
  });
  return out.join(" ") || "M 0 0 Z";
}
