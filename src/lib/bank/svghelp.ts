// Perangkat gambar SVG untuk soal Figural (gaya konsisten dengan tampilan lama).
// Semua inner-SVG digambar dalam kotak 100x100.

export const C = "#1e293b";

export function boxAt(inner: string, x: number): string {
  return `<g transform="translate(${x},0)"><rect x="1.5" y="1.5" width="97" height="97" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>${inner}</g>`;
}

export function rowSvg(cells: string[], width: number): string {
  return `<svg viewBox="0 0 ${width} 100" xmlns="http://www.w3.org/2000/svg">${cells.join("")}</svg>`;
}

export function single(inner: string): string {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${boxAt(inner, 1.5)}</svg>`;
}

export function colonSep(x: number, dbl = false): string {
  return `<text x="${x}" y="62" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#64748b">${dbl ? "::" : ":"}</text>`;
}

export function arrowSep(x: number): string {
  return `<text x="${x}" y="62" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#64748b">&#8594;</text>`;
}

export function qmark(x: number): string {
  return boxAt(
    `<text x="50" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="bold" fill="#94a3b8">?</text>`,
    x
  );
}

export function arrowInner(deg: number, dot = false): string {
  const dotEl = dot
    ? `<circle cx="24" cy="50" r="7" fill="#e11d48"/>`
    : "";
  return `<g transform="rotate(${deg} 50 50)"><line x1="26" y1="50" x2="68" y2="50" stroke="${C}" stroke-width="6" stroke-linecap="round"/><polygon points="66,37 88,50 66,63" fill="${C}"/>${dotEl}</g>`;
}

// Titik pada grid 3x4 (maksimum 12 titik)
export const DOT_GRID: [number, number][] = [
  [30, 26], [50, 26], [70, 26],
  [30, 50], [50, 50], [70, 50],
  [30, 74], [50, 74], [70, 74],
  [42, 86], [58, 86], [50, 14],
];

export function dotsInner(n: number): string {
  let s = "";
  for (let i = 0; i < Math.min(n, DOT_GRID.length); i++) {
    s += `<circle cx="${DOT_GRID[i][0]}" cy="${DOT_GRID[i][1]}" r="6.5" fill="${C}"/>`;
  }
  return s;
}

export function diagInner(mirrored: boolean): string {
  return `<rect x="18" y="18" width="64" height="64" fill="none" stroke="${C}" stroke-width="3"/><line x1="${mirrored ? 82 : 18}" y1="18" x2="${mirrored ? 18 : 82}" y2="82" stroke="${C}" stroke-width="3"/>`;
}

export function triInner(): string {
  return `<polygon points="50,18 84,80 16,80" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/>`;
}

export function quadInner(): string {
  return `<rect x="20" y="20" width="60" height="60" fill="none" stroke="${C}" stroke-width="3"/>`;
}

export function circleInner(): string {
  return `<circle cx="50" cy="50" r="32" fill="none" stroke="${C}" stroke-width="3"/>`;
}

export function halfCircleInner(side: "left" | "right"): string {
  const d = side === "left" ? `M50,10 A40,40 0 0 0 50,90 Z` : `M50,10 A40,40 0 0 1 50,90 Z`;
  return `<circle cx="50" cy="50" r="40" fill="none" stroke="${C}" stroke-width="3"/><path d="${d}" fill="${C}"/>`;
}

export function halfSquareInner(side: "left" | "right" | "top" | "bottom" | "full"): string {
  const map: Record<string, string> = {
    left: `x="15" y="15" width="35" height="70"`,
    right: `x="50" y="15" width="35" height="70"`,
    top: `x="15" y="15" width="70" height="35"`,
    bottom: `x="15" y="50" width="70" height="35"`,
    full: `x="15" y="15" width="70" height="70"`,
  };
  return `<rect x="15" y="15" width="70" height="70" fill="none" stroke="${C}" stroke-width="3"/><rect ${map[side]} fill="${C}"/>`;
}

export function nestedInner(n: number): string {
  const sizes = [80, 62, 44, 26, 10];
  let s = "";
  for (let i = 0; i < Math.min(n, sizes.length); i++) {
    const half = sizes[i] / 2;
    s += `<rect x="${50 - half}" y="${50 - half}" width="${sizes[i]}" height="${sizes[i]}" fill="none" stroke="${C}" stroke-width="3"/>`;
  }
  return s;
}

export const STAR =
  "50,18 57.6,39.5 80.4,40.1 62.4,54 68.8,75.9 50,63 31.2,75.9 37.6,54 19.6,40.1 42.4,39.5";

export function starInCircleInner(): string {
  return `<circle cx="50" cy="50" r="42" fill="none" stroke="${C}" stroke-width="3"/><polygon points="${STAR}" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/>`;
}

export function circleInStarInner(): string {
  return `<polygon points="${STAR}" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="50" r="9" fill="none" stroke="${C}" stroke-width="3"/>`;
}

export function triInSquareInner(): string {
  return `<rect x="15" y="15" width="70" height="70" fill="none" stroke="${C}" stroke-width="3"/><polygon points="50,32 70,70 30,70" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/>`;
}

export function squareInTriInner(): string {
  return `<polygon points="50,12 88,85 12,85" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/><rect x="38" y="56" width="24" height="24" fill="none" stroke="${C}" stroke-width="3"/>`;
}

export function triInCircleInner(): string {
  return `<circle cx="50" cy="50" r="42" fill="none" stroke="${C}" stroke-width="3"/><polygon points="50,28 68,68 32,68" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/>`;
}

export function starInSquareInner(): string {
  return `<rect x="15" y="15" width="70" height="70" fill="none" stroke="${C}" stroke-width="3"/><g transform="translate(20,20) scale(0.6)"><polygon points="${STAR}" fill="none" stroke="${C}" stroke-width="4" stroke-linejoin="round"/></g>`;
}

export function letterFInner(mirrored: boolean): string {
  const text = `<text x="50" y="76" text-anchor="middle" font-family="Arial, sans-serif" font-size="66" font-weight="bold" fill="${C}">F</text>`;
  return mirrored ? `<g transform="translate(100,0) scale(-1,1)">${text}</g>` : text;
}

export function cornerDotInner(pos: "TL" | "TR" | "BR" | "BL" | "C"): string {
  const map: Record<string, [number, number]> = {
    TL: [30, 30],
    TR: [70, 30],
    BR: [70, 70],
    BL: [30, 70],
    C: [50, 50],
  };
  const [cx, cy] = map[pos];
  return `<rect x="18" y="18" width="64" height="64" fill="none" stroke="${C}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="9" fill="${C}"/>`;
}

/** Segitiga dengan satu titik di salah satu sudut (0 = atas, searah jarum jam). */
export function triDotInner(corner: 0 | 1 | 2): string {
  const pts: [number, number][] = [
    [50, 18],
    [84, 80],
    [16, 80],
  ];
  const [cx, cy] = pts[corner];
  return `<polygon points="50,18 84,80 16,80" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="8" fill="${C}"/>`;
}

/** Bendera kecil dengan tiang; dir = arah kibaran (0=kanan 1=bawah 2=kiri 3=atas). */
export function flagInner(dir: 0 | 1 | 2 | 3): string {
  const path = `M30,20 L72,32 L30,44 Z`;
  const base = `<line x1="30" y1="14" x2="30" y2="86" stroke="${C}" stroke-width="5" stroke-linecap="round"/>`;
  if (dir === 0) return base + path;
  if (dir === 1) return `<g transform="rotate(90 30 20)">${base + path}</g>`;
  if (dir === 2) return base + `<g transform="translate(100,0) scale(-1,1)">${path}</g>`;
  return base + `<g transform="rotate(-90 30 20)">${path}</g>`;
}
