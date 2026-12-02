// Renders Tabb DexScreener assets (PNG + animated GIF) with Playwright + ffmpeg.
//   node brand/render-dexscreener.cjs
// Output: brand/dexscreener/{tabb-logo-500.png, tabb-logo-500.gif, tabb-banner-1500x500.png, tabb-banner-1500x500.gif}
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(__dirname, "dexscreener");
const FONTS = path.join(ROOT, "web/node_modules");
// fonts are embedded as data URIs (pages loaded via setContent cannot read file:// URLs)
const font = (rel) => "data:font/woff2;base64," + fs.readFileSync(path.join(FONTS, rel)).toString("base64");
const inter = font("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");
const grotesk = font("@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2");

// Tabb mark: obsidian tile + gradient t·b monogram. `.comet` is a short bright segment that travels along the stroke.
const MONO = "M15.5 26.5h13.5M29 14.5v24a9.75 9.75 0 1 0 9.75-9.75H35.5";
const MARK = (size) => `
<svg width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="s" x1="16" y1="12" x2="50" y2="50" gradientUnits="userSpaceOnUse">
      <stop stop-color="#f3e8ff"/><stop offset=".42" stop-color="#a78bfa"/><stop offset="1" stop-color="#22d3ee"/>
    </linearGradient>
    <linearGradient id="b" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop stop-color="#c4b5fd" stop-opacity=".95"/><stop offset=".5" stop-color="#7c3aed" stop-opacity=".2"/><stop offset="1" stop-color="#22d3ee" stop-opacity=".85"/>
    </linearGradient>
    <radialGradient id="g" cx="30" cy="16" r="44" gradientUnits="userSpaceOnUse">
      <stop stop-color="#7c3aed" stop-opacity=".42"/><stop offset=".6" stop-color="#7c3aed" stop-opacity=".06"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/>
    </radialGradient>
    <filter id="cg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"/></filter>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="17" fill="#0d0b1a"/>
  <rect x="2" y="2" width="60" height="60" rx="17" fill="url(#g)"/>
  <rect x="2.5" y="2.5" width="59" height="59" rx="16.5" fill="none" stroke="url(#b)"/>
  <path d="${MONO}" stroke="url(#s)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path class="comet" d="${MONO}" pathLength="100" stroke="#ffffff" stroke-opacity=".85" stroke-width="3" stroke-linecap="round" fill="none" stroke-dasharray="9 91" filter="url(#cg)"/>
</svg>`;

const BASE_CSS = `
@font-face { font-family: Inter; src: url(${inter}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: Grotesk; src: url(${grotesk}) format("woff2"); font-weight: 700; }
* { margin: 0; box-sizing: border-box; }
html, body { width: 100%; height: 100%; background: #06050c; overflow: hidden; }
.stage { position: relative; width: 100%; height: 100%; overflow: hidden; background: #06050c; }
.blob { position: absolute; border-radius: 50%; filter: blur(60px); }
.grid { position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 40px 40px; -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 100%); }
.shine { background-image: linear-gradient(90deg, #c4b5fd, #a78bfa, #67e8f9, #a78bfa, #c4b5fd); background-size: 200% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent; }
`;

const LOGO_HTML = `<!doctype html><html><head><style>${BASE_CSS}
.wrap { position:absolute; inset:0; display:grid; place-items:center; }
.halo { position:absolute; width:62%; height:62%; border-radius:50%; background: radial-gradient(circle, rgba(139,92,246,.55), rgba(34,211,238,.18) 55%, transparent 70%); filter: blur(30px); }
</style></head><body><div class="stage">
  <div class="blob b1" style="width:70%;height:70%;left:-20%;top:-20%;background:rgba(124,58,237,.55)"></div>
  <div class="blob b2" style="width:60%;height:60%;right:-18%;bottom:-18%;background:rgba(6,182,212,.35)"></div>
  <div class="wrap"><div class="halo"></div><div class="mark">${MARK(330)}</div></div>
</div><script>
window.render = (t) => {
  const a = t * Math.PI * 2;
  document.querySelector(".b1").style.transform = \`translate(\${Math.sin(a)*6}%, \${Math.cos(a)*5}%)\`;
  document.querySelector(".b2").style.transform = \`translate(\${Math.cos(a)*-6}%, \${Math.sin(a)*-5}%)\`;
  document.querySelector(".halo").style.opacity = (0.75 + 0.25*Math.sin(a)).toFixed(3);
  document.querySelector(".halo").style.transform = \`scale(\${1 + 0.05*Math.sin(a)})\`;
  document.querySelector(".comet").style.strokeDashoffset = (100 - t * 100).toFixed(2);
  document.querySelector(".mark").style.transform = \`translateY(\${Math.sin(a)*-4}px)\`;
};
</script></body></html>`;

const BANNER_HTML = `<!doctype html><html><head><style>${BASE_CSS}
.content { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:56px; padding: 0 80px; }
.brand { display:flex; align-items:center; gap:26px; }
.word { font-family: Grotesk; font-weight:700; font-size: 132px; letter-spacing:-4px; color:#fff; line-height:1; }
.divider { width:2px; height:230px; background: linear-gradient(transparent, rgba(167,139,250,.6), rgba(34,211,238,.5), transparent); }
.copy { display:flex; flex-direction:column; gap:18px; }
.l1 { white-space:nowrap; font-family: Grotesk; font-weight:700; font-size: 58px; color:#fff; letter-spacing:-1.5px; line-height:1.02; }
.l2 { white-space:nowrap; font-family: Grotesk; font-weight:700; font-size: 58px; letter-spacing:-1.5px; line-height:1.02; }
.sub { font-family: Inter; font-weight:500; font-size: 25px; color:#a1a1aa; letter-spacing:.2px; }
.edge { position:absolute; inset:0; box-shadow: inset 0 0 0 1px rgba(255,255,255,.06); }
</style></head><body><div class="stage">
  <div class="grid"></div>
  <div class="blob b1" style="width:620px;height:620px;left:-180px;top:-300px;background:rgba(124,58,237,.6)"></div>
  <div class="blob b2" style="width:560px;height:560px;right:-140px;top:-160px;background:rgba(6,182,212,.32)"></div>
  <div class="blob b3" style="width:640px;height:420px;left:520px;bottom:-330px;background:rgba(192,38,211,.28)"></div>
  <div class="content">
    <div class="brand"><div class="mark">${MARK(170)}</div><div class="word">tabb</div></div>
    <div class="divider"></div>
    <div class="copy">
      <div class="l1">Put it on the tab.</div>
      <div class="l2 shine sl">Your yield pays it back.</div>
      <div class="sub">Revenue-backed credit for AI agents</div>
    </div>
  </div>
  <div class="edge"></div>
</div><script>
window.render = (t) => {
  const a = t * Math.PI * 2;
  document.querySelector(".b1").style.transform = \`translate(\${Math.sin(a)*40}px, \${Math.cos(a)*25}px)\`;
  document.querySelector(".b2").style.transform = \`translate(\${Math.cos(a)*-35}px, \${Math.sin(a)*30}px)\`;
  document.querySelector(".b3").style.transform = \`translate(\${Math.sin(a)*-50}px, \${Math.cos(a)*-20}px)\`;
  const pos = (t * 200).toFixed(2) + "% 50%";
  document.querySelector(".sl").style.backgroundPosition = pos;
  document.querySelector(".comet").style.strokeDashoffset = (100 - t * 100).toFixed(2);
};
</script></body></html>`;

async function capture(browser, html, w, h, frames, dir) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < frames; i++) {
    await page.evaluate((t) => window.render(t), i / frames);
    await page.screenshot({ path: path.join(dir, `f${String(i).padStart(3, "0")}.png`) });
  }
  // still image: a calm, readable frame
  await page.evaluate(() => window.render(0.08));
  const still = path.join(dir, "still.png");
  await page.screenshot({ path: still });
  await page.close();
  return still;
}

const MAX_BYTES = 4.5 * 1024 * 1024 * 0.95; // DexScreener limit 4.5 MB, keep a 5% margin

function gif(dir, fps, out, dither = "sierra2_4a") {
  const pal = path.join(dir, "palette.png");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(fps), "-i", path.join(dir, "f%03d.png"),
    "-vf", "palettegen=max_colors=256:stats_mode=diff", pal]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(fps), "-i", path.join(dir, "f%03d.png"), "-i", pal,
    "-lavfi", `paletteuse=dither=${dither}:diff_mode=rectangle`, "-loop", "0", out]);
  return fs.statSync(out).size;
}

/** Encode, falling back to an ordered dither (compresses far better) if the file is over the limit. */
function gifUnderLimit(dir, fps, out) {
  for (const d of ["sierra2_4a", "bayer:bayer_scale=4", "bayer:bayer_scale=2", "none"]) {
    if (gif(dir, fps, out, d) <= MAX_BYTES) return;
  }
  throw new Error(`${out} is over 4.5 MB`);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tabb-brand-"));
  const browser = await chromium.launch();

  const logoStill = await capture(browser, LOGO_HTML, 500, 500, 48, path.join(tmp, "logo"));
  fs.copyFileSync(logoStill, path.join(OUT, "tabb-logo-500.png"));
  gifUnderLimit(path.join(tmp, "logo"), 20, path.join(OUT, "tabb-logo-500.gif"));

  const bannerStill = await capture(browser, BANNER_HTML, 1500, 500, 40, path.join(tmp, "banner"));
  fs.copyFileSync(bannerStill, path.join(OUT, "tabb-banner-1500x500.png"));
  gifUnderLimit(path.join(tmp, "banner"), 16, path.join(OUT, "tabb-banner-1500x500.gif"));

  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  for (const f of fs.readdirSync(OUT)) console.log(f, (fs.statSync(path.join(OUT, f)).size / 1024 / 1024).toFixed(2) + " MB");
})();
