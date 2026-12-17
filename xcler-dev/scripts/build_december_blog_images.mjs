/**
 * Generates the cover and diagram images for the December 2026 blog posts in the XCLER
 * "Signal" style (dark ink, sage + terracotta lines). Run: node scripts/build_december_blog_images.mjs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT = path.join(process.cwd(), "public", "blog");
fs.mkdirSync(OUT, { recursive: true });

const C = { ink: "#07080c", charcoal: "#10131a", panel: "#111620", cream: "#efe6d6", text: "#d9dde6", stone: "#8b93a7", sage: "#2dff9a", sageDim: "#4f8a6a", terra: "#ff4d1c" };
const HEAD = "Segoe UI, Helvetica, Arial, sans-serif";
const MONO = "Consolas, 'Courier New', monospace";

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function backdrop(seed) {
  const r = rng(seed);
  let lines = "";
  for (let i = 0; i < 7; i++) {
    const x = 500 + r() * 1300;
    const col = i % 3 === 0 ? C.terra : i % 3 === 1 ? C.sageDim : "#2a3040";
    lines += `<line x1="${x}" y1="-20" x2="${x - 700 - r() * 300}" y2="940" stroke="${col}" stroke-width="${i % 3 === 0 ? 1.4 : 1}" opacity="${0.35 + r() * 0.35}"/>`;
  }
  return `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b0d12"/><stop offset="1" stop-color="${C.ink}"/></linearGradient>
    <radialGradient id="glowS" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${C.sage}" stop-opacity="0.35"/><stop offset="1" stop-color="${C.sage}" stop-opacity="0"/></radialGradient>
    <radialGradient id="glowT" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${C.terra}" stop-opacity="0.35"/><stop offset="1" stop-color="${C.terra}" stop-opacity="0"/></radialGradient>
    <radialGradient id="orb" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#3e5a49"/><stop offset="0.7" stop-color="#1a2620"/><stop offset="1" stop-color="#0d1310"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#bg)"/>
  <polygon points="0,0 820,0 980,420 0,420" fill="#0e1117" opacity="0.9"/>
  <polygon points="0,560 720,560 1000,900 0,900" fill="#0c0f14" opacity="0.9"/>
  ${lines}
  <line x1="0" y1="430" x2="900" y2="430" stroke="${C.terra}" stroke-width="1" opacity="0.5"/>`;
}

function title(word, sub) {
  const size = word.length > 9 ? 118 : word.length > 6 ? 150 : 178;
  return `
  <text x="100" y="300" font-family="${HEAD}" font-size="${size}" font-weight="300" letter-spacing="6" fill="${C.cream}">${esc(word)}</text>
  <line x1="102" y1="350" x2="380" y2="350" stroke="${C.terra}" stroke-width="2"/>
  <text x="102" y="395" font-family="${MONO}" font-size="22" letter-spacing="6" fill="${C.stone}">${esc(sub.toUpperCase())}</text>`;
}

/* ---------- motifs (right-hand side) ---------- */
function motifNetwork(seed, cx = 1190, cy = 470) {
  const r = rng(seed);
  const pts = Array.from({ length: 16 }, () => [cx - 330 + r() * 660, cy - 330 + r() * 660]);
  let s = `<circle cx="${cx}" cy="${cy}" r="420" fill="url(#glowT)"/>`;
  pts.forEach(([x, y], i) => {
    s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${i % 2 ? C.terra : C.sageDim}" stroke-width="1" opacity="0.55"/>`;
    const [x2, y2] = pts[(i + 3) % pts.length];
    s += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${C.sageDim}" stroke-width="0.8" opacity="0.4"/>`;
  });
  pts.forEach(([x, y]) => (s += `<circle cx="${x}" cy="${y}" r="${10 + r() * 16}" fill="url(#orb)" stroke="${C.sageDim}" stroke-width="1"/>`));
  s += `<circle cx="${cx}" cy="${cy}" r="105" fill="url(#orb)" stroke="${C.sageDim}"/><circle cx="${cx}" cy="${cy}" r="150" fill="none" stroke="${C.stone}" stroke-width="0.6" opacity="0.5"/>`;
  return s;
}

function motifWave() {
  let s = `<circle cx="1190" cy="470" r="380" fill="url(#glowS)"/>`;
  for (let i = 0; i < 46; i++) {
    const x = 860 + i * 15;
    const h = 30 + Math.abs(Math.sin(i * 0.45) * Math.cos(i * 0.13)) * 300;
    s += `<rect x="${x}" y="${470 - h / 2}" width="7" height="${h}" rx="3.5" fill="${i % 7 === 0 ? C.terra : C.sage}" opacity="${0.35 + (h / 330) * 0.6}"/>`;
  }
  s += `<circle cx="1190" cy="470" r="64" fill="${C.charcoal}" stroke="${C.sage}" stroke-width="2"/>
  <path d="M1172 446 q0 -14 18 -14 q18 0 18 14 v26 q0 14 -18 14 q-18 0 -18 -14z" fill="none" stroke="${C.cream}" stroke-width="4"/>
  <path d="M1160 470 q0 30 30 30 q30 0 30 -30 M1190 500 v14" fill="none" stroke="${C.cream}" stroke-width="4"/>`;
  return s;
}

function motifShield(label) {
  let s = `<circle cx="1190" cy="460" r="400" fill="url(#glowS)"/>`;
  for (let i = 0; i < 5; i++) s += `<circle cx="1190" cy="460" r="${170 + i * 55}" fill="none" stroke="${i % 2 ? C.terra : C.sageDim}" stroke-width="0.8" stroke-dasharray="${4 + i * 3} ${10 + i * 4}" opacity="0.6"/>`;
  s += `<path d="M1190 290 l150 55 v110 c0 105 -70 165 -150 200 c-80 -35 -150 -95 -150 -200 v-110z" fill="${C.charcoal}" stroke="${C.sage}" stroke-width="3"/>
  <path d="M1130 465 l40 40 l85 -95" fill="none" stroke="${C.sage}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="1190" y="740" text-anchor="middle" font-family="${MONO}" font-size="22" letter-spacing="8" fill="${C.stone}">${esc(label)}</text>`;
  return s;
}

function motifFlow(labels) {
  let s = `<circle cx="1200" cy="470" r="400" fill="url(#glowT)"/>`;
  const pos = [[900, 300], [1150, 300], [1400, 300], [1025, 560], [1275, 560]];
  const links = [[0, 1], [1, 2], [1, 3], [3, 4], [2, 4]];
  for (const [a, b] of links) {
    const [x1, y1] = pos[a]; const [x2, y2] = pos[b];
    s += `<path d="M${x1 + 90} ${y1 + 45} C ${(x1 + x2) / 2 + 90} ${y1 + 45}, ${(x1 + x2) / 2 + 90} ${y2 + 45}, ${x2 + 90} ${y2 + 45}" fill="none" stroke="${C.terra}" stroke-width="1.6" opacity="0.75"/>`;
  }
  pos.forEach(([x, y], i) => {
    s += `<rect x="${x}" y="${y}" width="180" height="90" rx="14" fill="${C.panel}" stroke="${i === 1 ? C.sage : "#2b3444"}" stroke-width="${i === 1 ? 2 : 1.2}"/>
    <circle cx="${x + 28}" cy="${y + 45}" r="12" fill="${i === 1 ? C.sage : C.sageDim}"/>
    <text x="${x + 52}" y="${y + 52}" font-family="${MONO}" font-size="19" fill="${C.text}">${esc(labels[i] ?? "")}</text>`;
  });
  return s;
}

function motifBlocks(arg) {
  let s = `<circle cx="1190" cy="460" r="400" fill="url(#glowS)"/>`;
  const r = rng(7);
  for (let row = 0; row < 6; row++) for (let col = 0; col < 7; col++) {
    const x = 900 + col * 84, y = 200 + row * 84, v = r();
    const fill = v > 0.82 ? C.terra : v > 0.45 ? C.sageDim : "#1a202b";
    s += `<rect x="${x}" y="${y}" width="66" height="66" rx="8" fill="${fill}" opacity="${v > 0.45 ? 0.85 : 0.9}" stroke="#2b3444"/>`;
  }
  s += `<path d="M880 760 h600" stroke="${C.sage}" stroke-width="2"/><text x="880" y="800" font-family="${MONO}" font-size="20" letter-spacing="5" fill="${C.stone}">${esc(typeof arg === "string" ? arg : "STATIC SHELL · STREAMED DATA")}</text>`;
  return s;
}

function motifSearch(arg) {
  const o = arg && typeof arg === "object" ? arg : {};
  let s = `<circle cx="1200" cy="460" r="400" fill="url(#glowT)"/>`;
  s += `<rect x="880" y="190" width="640" height="70" rx="35" fill="${C.panel}" stroke="${C.sage}" stroke-width="2"/>
  <circle cx="925" cy="225" r="14" fill="none" stroke="${C.cream}" stroke-width="3"/><line x1="935" y1="235" x2="947" y2="247" stroke="${C.cream}" stroke-width="3"/>
  <text x="965" y="233" font-family="${MONO}" font-size="21" fill="${C.text}">${esc(o.query ?? "best ai automation agency…")}</text>
  <rect x="880" y="290" width="640" height="210" rx="18" fill="#0f1a15" stroke="${C.sageDim}"/>
  <text x="910" y="330" font-family="${MONO}" font-size="17" letter-spacing="4" fill="${C.sage}">${esc(o.panel ?? "AI OVERVIEW")}</text>`;
  for (let i = 0; i < 4; i++) s += `<rect x="910" y="${352 + i * 32}" width="${560 - i * 70}" height="12" rx="6" fill="${C.stone}" opacity="0.45"/>`;
  s += `<rect x="1330" y="450" width="160" height="34" rx="17" fill="${C.terra}"/><text x="1352" y="473" font-family="${MONO}" font-size="16" fill="${C.ink}">${esc(o.badge ?? "SOURCE · YOU")}</text>`;
  for (let i = 0; i < 3; i++) s += `<rect x="880" y="${530 + i * 80}" width="640" height="62" rx="12" fill="${C.panel}" stroke="#2b3444" opacity="${0.9 - i * 0.25}"/><rect x="905" y="${552 + i * 80}" width="${300 - i * 40}" height="12" rx="6" fill="${C.stone}" opacity="${0.4 - i * 0.1}"/>`;
  return s;
}

function motifPlugs(arg) {
  const center = arg && arg.center ? arg.center : "MCP";
  const names = arg && Array.isArray(arg.ends) ? arg.ends : ["CRM", "ERP", "Docs", "Mail", "Shop", "DB"];
  let s = `<circle cx="1190" cy="470" r="410" fill="url(#glowS)"/>
  <rect x="1110" y="390" width="160" height="160" rx="26" fill="${C.charcoal}" stroke="${C.sage}" stroke-width="2.5"/>
  <text x="1190" y="482" text-anchor="middle" font-family="${MONO}" font-size="34" fill="${C.sage}">${esc(center)}</text>`;
  const pos = [[880, 220], [1500, 220], [860, 700], [1520, 700], [1190, 160], [1190, 800]];
  const ends = pos.map(([x, y], i) => [esc(names[i] ?? ""), x, y]);
  for (const [label, x, y] of ends) {
    s += `<path d="M1190 470 L${x} ${y}" stroke="${C.terra}" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.8"/>
    <rect x="${x - 60}" y="${y - 28}" width="120" height="56" rx="12" fill="${C.panel}" stroke="#2f3a4a"/>
    <text x="${x}" y="${y + 7}" text-anchor="middle" font-family="${MONO}" font-size="19" fill="${C.text}">${label}</text>`;
  }
  return s;
}

function motifStore(arg) {
  let s = `<circle cx="1190" cy="470" r="410" fill="url(#glowT)"/>`;
  const names = Array.isArray(arg) ? arg : ["ChatGPT", "Copilot", "Perplexity"];
  const chats = [[880, 210, names[0]], [1230, 260, names[1]], [940, 560, names[2]]];
  for (const [x, y, label] of chats) {
    s += `<rect x="${x}" y="${y}" width="300" height="230" rx="20" fill="${C.panel}" stroke="#2f3a4a"/>
    <text x="${x + 24}" y="${y + 40}" font-family="${MONO}" font-size="17" letter-spacing="3" fill="${C.stone}">${label.toUpperCase()}</text>
    <rect x="${x + 24}" y="${y + 62}" width="120" height="120" rx="12" fill="#1c2a22" stroke="${C.sageDim}"/>
    <rect x="${x + 160}" y="${y + 70}" width="110" height="12" rx="6" fill="${C.stone}" opacity="0.5"/>
    <rect x="${x + 160}" y="${y + 96}" width="80" height="12" rx="6" fill="${C.stone}" opacity="0.35"/>
    <rect x="${x + 160}" y="${y + 140}" width="110" height="38" rx="19" fill="${C.sage}"/>
    <text x="${x + 215}" y="${y + 165}" text-anchor="middle" font-family="${MONO}" font-size="15" fill="${C.ink}">BUY</text>`;
  }
  return s;
}

function motifTimeline(arg) {
  let s = `<circle cx="1190" cy="470" r="410" fill="url(#glowS)"/><line x1="880" y1="470" x2="1520" y2="470" stroke="${C.stone}" stroke-width="2"/>`;
  const q = arg && Array.isArray(arg.points) ? arg.points : ["Q1", "Q2", "Q3", "Q4"];
  const tag = arg && arg.tag ? arg.tag : "2027";
  q.forEach((label, i) => {
    const x = 930 + i * 180;
    const up = i % 2 === 0;
    s += `<circle cx="${x}" cy="470" r="16" fill="${i === 0 ? C.terra : C.sage}"/>
    <line x1="${x}" y1="470" x2="${x}" y2="${up ? 330 : 610}" stroke="${C.sageDim}" stroke-width="1.5"/>
    <rect x="${x - 70}" y="${up ? 250 : 610}" width="140" height="80" rx="14" fill="${C.panel}" stroke="#2f3a4a"/>
    <text x="${x}" y="${up ? 300 : 660}" text-anchor="middle" font-family="${MONO}" font-size="26" fill="${C.cream}">${esc(label)}</text>`;
  });
  s += `<text x="1520" y="790" text-anchor="end" font-family="${MONO}" font-size="22" letter-spacing="8" fill="${C.stone}">${esc(tag)}</text>`;
  return s;
}

function motifLayers(arg) {
  let s = `<circle cx="1190" cy="470" r="410" fill="url(#glowT)"/>`;
  const labels = Array.isArray(arg) ? arg : ["AGENTS · MCP", "ABILITIES API", "AI CLIENT", "WORDPRESS CORE"];
  labels.forEach((label, i) => {
    const y = 230 + i * 130;
    s += `<polygon points="${980 - i * 30},${y} ${1400 + i * 30},${y} ${1460 + i * 30},${y + 90} ${920 - i * 30},${y + 90}" fill="${i === 0 ? "#1c2a22" : C.panel}" stroke="${i === 0 ? C.sage : "#2f3a4a"}" stroke-width="${i === 0 ? 2 : 1.2}"/>
    <text x="1190" y="${y + 55}" text-anchor="middle" font-family="${MONO}" font-size="22" letter-spacing="4" fill="${i === 0 ? C.sage : C.text}">${esc(label)}</text>`;
  });
  return s;
}

function motifIdentity() {
  let s = `<circle cx="1190" cy="470" r="410" fill="url(#glowS)"/>`;
  const cards = [[900, 230], [1210, 300], [960, 540]];
  cards.forEach(([x, y], i) => {
    s += `<rect x="${x}" y="${y}" width="290" height="180" rx="18" fill="${C.panel}" stroke="${i === 1 ? C.sage : "#2f3a4a"}" stroke-width="${i === 1 ? 2 : 1.2}"/>
    <circle cx="${x + 60}" cy="${y + 70}" r="30" fill="url(#orb)" stroke="${C.sageDim}"/>
    <text x="${x + 110}" y="${y + 62}" font-family="${MONO}" font-size="18" fill="${C.cream}">agent-0${i + 1}</text>
    <text x="${x + 110}" y="${y + 90}" font-family="${MONO}" font-size="14" fill="${C.stone}">owner · budget · scope</text>
    <rect x="${x + 30}" y="${y + 125}" width="${170 - i * 30}" height="10" rx="5" fill="${i === 2 ? C.terra : C.sage}" opacity="0.8"/>`;
  });
  return s;
}

const MOTIFS = { network: motifNetwork, wave: motifWave, shield: motifShield, flow: motifFlow, blocks: motifBlocks, search: motifSearch, plugs: motifPlugs, store: motifStore, timeline: motifTimeline, layers: motifLayers, identity: motifIdentity };

function coverSvg({ word, sub, motif, motifArg, seed }) {
  const m = MOTIFS[motif];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">${backdrop(seed)}${m(motifArg ?? seed)}${title(word, sub)}</svg>`;
}

/* ---------- diagrams ---------- */
function wrap(text, max) {
  const words = text.split(" "); const lines = []; let line = "";
  for (const w of words) { if ((line + " " + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += " " + w; }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function diagramSvg({ label, cards, footer }) {
  const n = cards.length;
  const W = 1600, gap = 32, left = 80;
  const cw = (W - left * 2 - gap * (n - 1)) / n;
  const maxChars = Math.floor(cw / 13.2);
  const colors = [C.stone, C.terra, C.sage, C.cream];
  let body = "";
  let maxH = 0;
  const rendered = cards.map((card, i) => {
    let y = 92; let inner = "";
    for (const item of card.items) {
      for (const [j, l] of wrap(item, maxChars).entries()) {
        inner += `<text x="28" y="${y}" font-family="${MONO}" font-size="19" fill="${C.text}">${j === 0 ? "· " : "  "}${esc(l)}</text>`;
        y += 30;
      }
      y += 10;
    }
    maxH = Math.max(maxH, y + 20);
    return { card, inner, i };
  });
  const h = Math.max(maxH, 330);
  for (const { card, inner, i } of rendered) {
    const x = left + i * (cw + gap);
    const col = card.color ? C[card.color] : colors[i % colors.length];
    body += `<g transform="translate(${x},150)">
      <rect width="${cw}" height="${h}" fill="${C.panel}" stroke="${card.highlight ? C.sage : "#222a36"}" stroke-width="${card.highlight ? 2 : 1}"/>
      <rect width="7" height="${h}" fill="${col}"/>
      ${card.step ? `<text x="${cw - 28}" y="48" text-anchor="end" font-family="${MONO}" font-size="18" fill="${C.stone}">${esc(card.step)}</text>` : ""}
      <text x="28" y="52" font-family="${HEAD}" font-size="27" font-weight="700" fill="${col === C.stone ? C.cream : col}">${esc(card.title)}</text>
      ${inner}
    </g>`;
  }
  const H = 150 + h + (footer ? 110 : 70);
  const foot = footer ? `<text x="${left}" y="${150 + h + 62}" font-family="${MONO}" font-size="19" fill="${C.stone}">${esc(footer)}</text>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.ink}"/>
  <text x="${left}" y="74" font-family="${MONO}" font-size="17" letter-spacing="7" fill="${C.stone}">XCLER  ·  ${esc(label.toUpperCase())}</text>
  <rect x="${left}" y="88" width="64" height="2.5" fill="${C.sage}"/>
  ${body}${foot}</svg>`;
}

async function render(svg, file, width) {
  const dest = path.join(OUT, file);
  await sharp(Buffer.from(svg), { density: 96 }).resize({ width }).webp({ quality: 88 }).toFile(dest);
  console.log("wrote", path.relative(process.cwd(), dest));
}

// Usage: node scripts/build_december_blog_images.mjs [spec.json]  (defaults to december_blog_images.json)
const specPath = process.argv[2]
  ? path.resolve(process.argv[2])
  : new URL("./december_blog_images.json", import.meta.url);
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
for (const item of spec) {
  await render(coverSvg(item.cover), `${item.name}-cover.webp`, 1600);
  for (const [i, d] of item.diagrams.entries()) {
    await render(diagramSvg(d), `${item.name}-${d.suffix ?? `diagram${i ? i + 1 : ""}`}.webp`, 1600);
  }
}
